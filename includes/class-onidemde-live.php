<?php
defined('ABSPATH') || exit;

/**
 * Opt-in integration. Never triggers mail or changes the order, recipients or transport.
 * Published models are immutable snapshots, independent from editor drafts.
 */
final class ONIDEMDE_Live {
    const OPTION = 'onidemde_live_v1';
    const LIVE_VARIABLES = array('customer_name','customer_first_name','customer_email','order_number','order_total','date','order_status','payment_method','shipping_method','shipping_city','shipping_state','website_url','site_name','order_url');
    const ACCOUNT = array('customer_reset_password', 'customer_new_account');
    const ORIGINAL = array('new_order', 'customer_on_hold_order', 'customer_processing_order', 'customer_completed_order');
    const ELIGIBLE = array(
        'new_order', 'cancelled_order', 'customer_cancelled_order', 'failed_order', 'customer_failed_order',
        'customer_on_hold_order', 'customer_processing_order', 'customer_completed_order',
        'customer_refunded_order', 'customer_invoice', 'customer_note', 'customer_reset_password', 'customer_new_account'
    );

    private static function is_customer($id) {
        return strpos($id, 'customer_') === 0;
    }

    private static function supports_guest($id) {
        return self::is_customer($id) && !in_array($id, self::ACCOUNT, true);
    }

    public static function init() {
        add_filter('woocommerce_mail_callback_params', array(__CLASS__, 'filter_params'), 99, 2);
    }

    private static function state() {
        $state = ONIDEMDE_Storage::get(self::OPTION, array());
        return array(
            'enabled' => is_array($state) && !empty($state['enabled']),
            'published' => is_array($state) && isset($state['published']) && is_array($state['published']) ? array_intersect_key($state['published'], array_flip(self::ELIGIBLE)) : array(),
        );
    }

    private static function persist($state) {
        update_option(self::OPTION, $state, false);
        return self::state() === $state ? true : new WP_Error('onidemde_live_write', __('Unable to save publication.', 'onidea-email-designer'));
    }

    public static function status() {
        $state = self::state();
        $published = array();
        $last = array();
        foreach (self::ELIGIBLE as $id) {
            if (isset($state['published'][$id]['at']) && is_numeric($state['published'][$id]['at'])) {
                $published[$id] = array('at' => (int) $state['published'][$id]['at'], 'native_palette' => ($state['published'][$id]['model']['settings']['native_palette'] ?? '') === 'theme' ? 'theme' : 'original');
            }
            $result = get_transient('onidemde_live_last_' . $id);
            if (false === $result) {
                // Read-only compatibility for the existing seven-day diagnostic history.
                $result = get_transient('oed_live_last_' . $id);
            }
            if (is_array($result) && isset($result['code'], $result['at']) && is_numeric($result['at']) && in_array($result['code'], array('applied','format','structure','model','variable','content','links','error','environment'), true)) {
                $last[$id] = array('code'=>$result['code'],'at'=>(int) $result['at']);
                if ($result['code'] === 'links' && isset($result['link_details'])) {
                    $last[$id]['link_details'] = self::safe_link_details($result['link_details']);
                }
            }
        }
        return array('enabled' => $state['enabled'], 'published' => (object) $published, 'eligible' => self::ELIGIBLE, 'last' => (object) $last, 'ready' => ONIDEMDE_Security::ready(), 'requirements' => ONIDEMDE_Security::requirements());
    }

    public static function publish($id, $model) {
        if (!in_array($id, self::ELIGIBLE, true)) {
            return new WP_Error('onidemde_live_unsupported', __('This notification uses native delivery.', 'onidea-email-designer'));
        }
        $model = ONIDEMDE_Models::sanitize($model);
        if (is_wp_error($model)) {
            return $model;
        }
        if (!in_array($id, self::ORIGINAL, true)) {
            $emails = ONIDEMDE_Models::emails();
            if (!ONIDEMDE_Security::ready() || empty($emails[$id]['enabled']) || ($emails[$id]['format'] ?? '') !== 'html') {
                return new WP_Error('onidemde_live_not_ready', __('Publish an eligible template and check the WordPress, WooCommerce, PHP and DOM requirements in diagnostics.', 'onidea-email-designer'));
            }
            $probe = self::preflight($id, $model);
            if ($probe['normal'] !== 'applied' || !in_array($probe['guest'], array('applied','not_applicable'), true)) {
                /* translators: %s: email notification title. */
                return new WP_Error('onidemde_batch_probe', sprintf(__('Review the draft validation for %s. Nothing was published.', 'onidea-email-designer'), $emails[$id]['title']));
            }
        }
        $state = self::state();
        $state['published'][$id] = array('model' => $model, 'at' => time());
        return self::persist($state);
    }

    private static function batch_candidate($batch, $emails, $original) {
        if (!is_array($batch) || !$batch || count($batch) > count(self::ELIGIBLE)) {
            return new WP_Error('onidemde_batch_invalid', __('Invalid publication batch.', 'onidea-email-designer'));
        }
        $next = $original;
        foreach ($batch as $id => $entry) {
            if (!in_array($id, self::ELIGIBLE, true) || !isset($emails[$id], $entry['model'], $entry['expected_at']) || !is_int($entry['expected_at'])) {
                return new WP_Error('onidemde_batch_invalid', __('Invalid publication batch.', 'onidea-email-designer'));
            }
            if (empty($emails[$id]['enabled']) || $emails[$id]['format'] !== 'html') {
                /* translators: %s: email notification title. */
                return new WP_Error('onidemde_batch_format', sprintf(__('Notification unavailable or not configured as HTML: %s. Nothing was published.', 'onidea-email-designer'), $emails[$id]['title']));
            }
            if ((int) ($original['published'][$id]['at'] ?? 0) !== $entry['expected_at']) {
                return new WP_Error('onidemde_batch_conflict', __('Publications changed. Reload the page before publishing in bulk. Nothing was published.', 'onidea-email-designer'));
            }
            $model = ONIDEMDE_Models::sanitize($entry['model']);
            if (is_wp_error($model)) {
                return $model;
            }
            $probe = self::preflight($id, $model);
            if ($probe['normal'] !== 'applied' || !in_array($probe['guest'], array('applied','not_applicable'), true)) {
                /* translators: %s: email notification title. */
                return new WP_Error('onidemde_batch_probe', sprintf(__('Review the draft validation for %s. Nothing was published.', 'onidea-email-designer'), $emails[$id]['title']));
            }
            $next['published'][$id] = array('model'=>$model, 'at'=>time());
        }
        return $next;
    }

    public static function publish_batch($batch) {
        if (!ONIDEMDE_Security::ready()) {
            return new WP_Error('onidemde_batch_environment', __('Check the technical requirements in diagnostics before publishing in bulk.', 'onidea-email-designer'));
        }
        $original = self::state();
        $next = self::batch_candidate($batch, ONIDEMDE_Models::emails(), $original);
        if (is_wp_error($next)) {
            return $next;
        }
        // Reject intervening changes to the publication state; one option write,
        // without changing the authorization flag, drafts, triggers or mail.
        if (self::state() !== $original) {
            return new WP_Error('onidemde_batch_conflict', __('Publications changed. Reload the page before publishing in bulk. Nothing was published.', 'onidea-email-designer'));
        }
        return self::persist($next);
    }

    public static function unpublish($id) {
        $state = self::state();
        unset($state['published'][$id]);
        if (!$state['published']) {
            $state['enabled'] = false;
        }
        return self::persist($state);
    }

    public static function set_enabled($enabled) {
        $state = self::state();
        if ($enabled && (!ONIDEMDE_Security::ready() || !$state['published'])) {
            return new WP_Error('onidemde_live_not_ready', __('Publish an eligible template and check the WordPress, WooCommerce, PHP and DOM requirements in diagnostics.', 'onidea-email-designer'));
        }
        $state['enabled'] = (bool) $enabled;
        return self::persist($state);
    }

    private static function safe_link_details($details) {
        $safe = array();
        if (is_array($details)) {
            foreach (array('total','brand','heading','header','body','footer','other','mixed') as $key) {
                if (!empty($details[$key]) && is_numeric($details[$key])) {
                    $safe[$key] = max(0, min(100000, (int) $details[$key]));
                }
            }
        }
        return $safe;
    }

    private static function record($id, $code, $details = array()) {
        // Only result, date and aggregate counts; never URLs, recipient or order data.
        $result = array('code' => $code, 'at' => time());
        if ($code === 'links') {
            $result['link_details'] = self::safe_link_details($details);
        }
        set_transient('onidemde_live_last_' . $id, $result, 7 * DAY_IN_SECONDS);
    }

    private static function parse($html) {
        if (!is_string($html) || strlen($html) > 4000000 || !class_exists('DOMDocument') || !class_exists('DOMXPath')) {
            return null;
        }
        $previous = libxml_use_internal_errors(true);
        try {
            $doc = new DOMDocument();
            return $doc->loadHTML('<?xml encoding="UTF-8">' . $html, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING) ? $doc : null;
        } finally {
            libxml_clear_errors();
            libxml_use_internal_errors($previous);
        }
    }

    private static function links($doc) {
        $links = array();
        foreach ($doc->getElementsByTagName('a') as $a) {
            if ($a->hasAttribute('href')) {
                $links[] = $a->getAttribute('href');
            }
        }
        return array_count_values($links);
    }

    private static function link_zones($doc) {
        $zones = array();
        foreach ($doc->getElementsByTagName('a') as $a) {
            if (!$a->hasAttribute('href')) {
                continue;
            }
            $zone = 'other';
            $in_heading = false;
            for ($node = $a; $node instanceof DOMElement; $node = $node->parentNode) {
                if (strtolower($node->nodeName) === 'h1') {
                    $in_heading = true;
                }
                $regions = array('template_header_image'=>'brand','template_header'=>'header','body_content_inner'=>'body','template_footer'=>'footer');
                $id = $node->getAttribute('id');
                if (isset($regions[$id])) {
                    $zone = $id === 'template_header' && $in_heading ? 'heading' : $regions[$id];
                    break;
                }
            }
            $href = $a->getAttribute('href');
            $zones[$href][$zone] = ($zones[$href][$zone] ?? 0) + 1;
        }
        return $zones;
    }

    private static function missing_links($parts, $rendered_links) {
        $details = array('total'=>0);
        foreach ($parts['links'] as $href => $count) {
            $missing = $count - ($rendered_links[$href] ?? 0);
            if ($missing > 0) {
                $zones = $parts['link_zones'][$href] ?? array();
                $zone = count($zones) === 1 ? key($zones) : 'mixed';
                $details['total'] += $missing;
                $details[$zone] = ($details[$zone] ?? 0) + $missing;
            }
        }
        return $details;
    }

    // Recognize an image-only native header link, not an arbitrary action.
    // Retain the native anchor when the recognizable logo has no model block.
    private static function brand_link($doc, $xpath) {
        $regions = $xpath->query('//*[@id="template_header_image"]');
        if (!$regions || $regions->length !== 1) {
            return null;
        }
        $region = $regions->item(0);
        $protected = $xpath->query('ancestor::*[@id="template_header" or @id="body_content_inner" or @id="template_footer"]', $region);
        if (!$protected || $protected->length) {
            return null;
        }
        $anchors = $xpath->query('.//a[@href]', $region);
        $images = $xpath->query('.//img', $region);
        $other = $xpath->query('.//*[self::svg or self::iframe or self::object or self::form or self::video or self::audio or self::script or self::input or self::button]', $region);
        if (!$anchors || $anchors->length !== 1 || !$images || $images->length !== 1 || !$other || $other->length || trim($region->textContent) !== '') {
            return null;
        }
        $anchor = $anchors->item(0);
        $inside = $xpath->query('.//img', $anchor);
        $href = $anchor->getAttribute('href');
        $url = wp_parse_url($href);
        if (!$inside || $inside->length !== 1 || !is_array($url) || empty($url['host']) || !in_array(strtolower($url['scheme'] ?? ''), array('http','https'), true) || isset($url['user']) || isset($url['pass']) || !esc_url($href, array('http','https'))) {
            return null;
        }
        return array('href'=>$href, 'fragment'=>$doc->saveHTML($anchor), 'title'=>$anchor->getAttribute('title'), 'label'=>$anchor->getAttribute('aria-label'));
    }

    private static function native_parts($html) {
        $doc = self::parse($html);
        if (!$doc) {
            return null;
        }
        $xpath = new DOMXPath($doc);
        $nodes = array();
        foreach (array('template_header','template_body','body_content_inner','template_footer') as $id) {
            $found = $xpath->query('//*[@id="' . $id . '"]');
            if (!$found || $found->length !== 1) {
                return null;
            }
            $nodes[$id] = $found->item(0);
        }
        $heading = $xpath->query('.//h1', $nodes['template_header']);
        $inner = $xpath->query('.//*[@id="body_content_inner"]', $nodes['template_body']);
        if (!$heading || $heading->length !== 1 || !$inner || $inner->length !== 1 || strtolower($nodes['body_content_inner']->nodeName) !== 'div' || strtolower($nodes['template_footer']->nodeName) !== 'table') {
            return null;
        }
        // Reject unrecognized content outside the protected regions rather
        // than silently removing extension notices, preheaders or extra media.
        $outside = '//body//text()[normalize-space(.) != "" and not(ancestor::*[@id="template_header" or @id="body_content_inner" or @id="template_footer" or @id="template_header_image"])]';
        $extra = $xpath->query($outside);
        if (!$extra || $extra->length) {
            return null;
        }
        $outside_media = '//body//*[self::img or self::svg or self::object or self::iframe or self::form or self::video or self::audio][not(ancestor::*[@id="template_header" or @id="body_content_inner" or @id="template_footer" or @id="template_header_image"])]';
        $media = $xpath->query($outside_media);
        if (!$media || $media->length) {
            return null;
        }
        // Preserve WooCommerce's body and footer as complete DOM fragments.
        $header_extra = $xpath->query('.//text()[normalize-space(.) != "" and not(ancestor::h1)]', $nodes['template_header']);
        if (!$header_extra || $header_extra->length) {
            return null;
        }
        $body = $doc->saveHTML($nodes['body_content_inner']);
        $footer = $doc->saveHTML($nodes['template_footer']);
        $title = trim($heading->item(0)->textContent);
        if (!$body || !$footer || $title === '' || trim($nodes['body_content_inner']->textContent) === '') {
            return null;
        }
        $styles = '';
        foreach ($xpath->query('//head/style') as $style) {
            $styles .= $doc->saveHTML($style);
        }
        // A linked h1 is a protected native fragment, not plain text.
        $heading_html = '';
        if ($xpath->query('.//a[@href]', $heading->item(0))->length) {
            foreach ($heading->item(0)->childNodes as $child) {
                $heading_html .= $doc->saveHTML($child);
            }
        }
        return array('native_html' => $body, 'native_footer' => $footer, 'native_heading' => $title,
            'native_heading_html' => $heading_html, 'native_brand_link' => self::brand_link($doc, $xpath),
            'head_styles' => $styles, 'links' => self::links($doc), 'link_zones' => self::link_zones($doc));
    }

    private static function plain($value) {
        return trim(html_entity_decode(wp_strip_all_tags((string) $value), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
    }

    private static function data($id, $email, $order, $subject, $parts, $settings) {
        $customer = self::is_customer($id);
        $context = ONIDEMDE_Contexts::for_email($id, array('customer' => $customer));
        $date = $order->get_date_created();
        $values = array(
            'customer_name' => self::plain($order->get_formatted_billing_full_name()),
            'customer_first_name' => self::plain($order->get_billing_first_name()),
            'customer_email' => $order->get_billing_email(),
            'order_number' => (string) $order->get_order_number(),
            'order_total' => self::plain($order->get_formatted_order_total()),
            'date' => $date ? wc_format_datetime($date) : '',
            'order_status' => wc_get_order_status_name($order->get_status()),
            'payment_method' => self::plain($order->get_payment_method_title()),
            'shipping_method' => self::plain($order->get_shipping_method()),
            'shipping_city' => self::plain($order->get_shipping_city()),
            'shipping_state' => self::plain($order->get_shipping_state()),
            'website_url' => home_url('/'),
            'site_name' => $settings['brand'] ?: get_bloginfo('name'),
            'order_url' => $customer && $order->get_customer_id() ? $order->get_view_order_url() : '',
        );
        $allowed = array_keys(array_filter(array_intersect_key($values, array_flip(array_intersect($context['variables'], self::LIVE_VARIABLES))), static function ($value) { return $value !== ''; }));
        return array_merge($parts, array(
            'live' => true, 'subject' => $subject, 'kind' => 'order', 'context' => $context,
            'vars' => $values, 'allowed' => $allowed,
            'customer' => $values['customer_name'], 'first' => $values['customer_first_name'],
            'order' => $values['order_number'], 'total' => $values['order_total'], 'date' => $values['date'],
        ));
    }

    private static function account_data($id, $user, $subject, $parts, $settings) {
        $context = ONIDEMDE_Contexts::for_email($id, array('customer'=>true));
        $display = self::plain($user->display_name);
        $first = self::plain($user->first_name);
        $name = trim($first . ' ' . self::plain($user->last_name));
        $values = array(
            'customer_name'=>$name !== '' ? $name : $display,
            'customer_first_name'=>$first !== '' ? $first : $display,
            'customer_email'=>(string) $user->user_email,
            'date'=>wp_date(get_option('date_format')),
            'website_url'=>home_url('/'),
            'site_name'=>$settings['brand'] ?: get_bloginfo('name'),
        );
        $allowed = array_keys(array_filter(array_intersect_key($values, array_flip($context['variables'])), static function ($v) { return $v !== ''; }));
        // The password/reset key, username action links and any credentials stay
        // exclusively in WooCommerce's original HTML; do not derive or log them.
        return array_merge($parts, array('live'=>true,'kind'=>'account','subject'=>$subject,'context'=>$context,
            'vars'=>$values,'allowed'=>$allowed,'customer'=>$values['customer_name'],'first'=>$values['customer_first_name'],
            'order'=>'','total'=>'','date'=>$values['date']));
    }

    private static function valid_text($value, $allowed) {
        if (stripos($value, 'example.invalid') !== false) {
            return false;
        }
        preg_match_all('/\{\{([^{}]+)\}\}/', $value, $tokens);
        foreach ($tokens[1] as $key) {
            if (!in_array($key, $allowed, true)) {
                return false;
            }
        }
        $remaining = preg_replace('/\{\{[^{}]+\}\}/', '', $value);
        return strpos($remaining, '{{') === false && strpos($remaining, '}}') === false;
    }

    private static function prepare($model, $data) {
        $allowed = $data['allowed'];
        if (!self::valid_text($model['settings']['preheader'], $allowed) || !self::valid_text($model['settings']['logo'], $allowed)) {
            return null;
        }
        $blocks = array();
        $heading_used = false;
        foreach ($model['blocks'] as $block) {
            $type = $block['type'];
            if (in_array($type, array('timeline','tracking'), true)) {
                continue; // Never publish simulated shipping information.
            }
            if ($type === 'button' && $block['url'] === '{{order_url}}' && !in_array('order_url', $allowed, true)) {
                continue; // Guest checkout: never create an invented order URL.
            }
            if ($type === 'heading' && !$heading_used && $block['text'] !== '{{site_name}}') {
                $block['text'] = $data['native_heading'];
                $heading_used = true;
                $block['onidemde_native_heading'] = true;
            }
            $fields = array();
            if (in_array($type, array('heading','text','button','footer','support','social','store_footer'), true) && empty($block['onidemde_native_heading'])) {
                $fields[] = $block['text'];
            }
            if (in_array($type, array('button','store_footer'), true)) {
                $fields[] = $block['url'];
            }
            if ($type === 'html') {
                $fields[] = $block['html'];
            }
            if ($type === 'image') {
                $fields[] = $block['image'];
            }
            if ($type === 'social') {
                foreach (array('instagram','facebook','youtube','linkedin','whatsapp') as $platform) {
                    $fields[] = $block['social_' . $platform];
                }
            }
            foreach ($fields as $field) {
                if (!self::valid_text($field, $allowed)) {
                    return null;
                }
            }
            $blocks[] = $block;
        }
        if (!$heading_used) {
            $heading = array_merge(ONIDEMDE_Models::block_defaults('heading'), array('type'=>'heading','text'=>$data['native_heading'],'onidemde_native_heading'=>true));
            array_unshift($blocks, $heading);
        }
        $model['blocks'] = $blocks;
        return $model;
    }

    /**
     * Optional, conservative styling only. Preserve all text, tags, URLs,
     * attributes other than targeted style values, and third-party content.
     * Restoring every touched style must reproduce the original fragment byte
     * for byte. Otherwise return the original fragment, not a partial rewrite.
     */
    private static function harmonize_body($body, $settings, $block = array()) {
        if ($body === '' || ($settings['native_palette'] ?? '') !== 'theme') {
            return $body;
        }
        $surface = sanitize_hex_color($block['bg'] ?? '') ?: (sanitize_hex_color($settings['surface'] ?? '') ?: '#ffffff');
        if (($block['bg_mode'] ?? '') === 'gradient' || (empty($block['bg']) && ($settings['surface_mode'] ?? '') === 'gradient') || !ONIDEMDE_Renderer::light_surface($surface)) {
            return $body;
        }
        $doc = self::parse($body);
        if (!$doc) {
            return $body;
        }
        $xpath = new DOMXPath($doc);
        $roots = $xpath->query('//*[@id="body_content_inner"]');
        if (!$roots || $roots->length !== 1 || $doc->saveHTML($roots->item(0)) !== $body) {
            return $body;
        }
        $root = $roots->item(0);
        $palette = ONIDEMDE_Renderer::native_palette($settings);
        $table = './/table[contains(concat(" ",normalize-space(@class)," ")," td ") or contains(concat(" ",normalize-space(@class)," ")," woocommerce-email-order-details ")]';
        $cells = static function ($tag) use ($table) {
            return $table . '/tr/' . $tag . '|' . $table . '/*[self::thead or self::tbody or self::tfoot]/tr/' . $tag;
        };
        $groups = array(
            array('.//h2|.//h3|.//h2//a[@href]|.//h3//a[@href]', 'color:' . $palette['ink'] . ' !important;'),
            array($table . '|' . $cells('td'), 'border-color:' . $palette['border'] . ' !important;'),
            array($cells('th'), 'color:' . $palette['ink'] . ' !important;background-color:' . $palette['tint'] . ' !important;border-color:' . $palette['border'] . ' !important;'),
        );
        $changed = array();
        foreach ($groups as $group) {
            $nodes = $xpath->query($group[0], $root);
            if (!$nodes) {
                return $body;
            }
            foreach ($nodes as $node) {
                $path = $node->getNodePath();
                if (!isset($changed[$path])) {
                    $changed[$path] = array($node, $node->hasAttribute('style'), $node->getAttribute('style'));
                }
                $node->setAttribute('style', rtrim($node->getAttribute('style'), " ;\t\r\n") . ';' . $group[1]);
            }
        }
        if (!$changed) {
            return $body;
        }
        $styled = $doc->saveHTML($root);
        foreach ($changed as $change) {
            if ($change[1]) {
                $change[0]->setAttribute('style', $change[2]);
            } else {
                $change[0]->removeAttribute('style');
            }
        }
        return is_string($styled) && $styled !== '' && $doc->saveHTML($root) === $body ? $styled : $body;
    }

    /**
     * Same transformation for the live callback and isolated synthetic checks.
     * Does not send mail, write settings, or store the input/output.
     */
    private static function evaluate($original, $raw_model, $make_data) {
        $failed = static function ($code) use ($original) {
            return array('code' => $code, 'message' => $original);
        };
        try {
            $parts = self::native_parts($original);
            if (!$parts) {
                return $failed('structure');
            }
            $model = ONIDEMDE_Models::sanitize($raw_model);
            if (is_wp_error($model)) {
                return $failed('model');
            }
            $data = call_user_func($make_data, $parts, $model['settings']);
            $model = self::prepare($model, $data);
            if (!$model) {
                return $failed('variable');
            }
            foreach ($model['blocks'] as $block) {
                if ($block['type'] === 'native') {
                    $data['native_html'] = self::harmonize_body($parts['native_html'], $model['settings'], $block);
                    break;
                }
            }
            $rendered = ONIDEMDE_Renderer::render($model, $data);
            $doc = self::parse($rendered);
            if (!$doc || strpos($rendered, $data['native_html']) === false || strpos($rendered, $parts['native_footer']) === false) {
                return $failed('content');
            }
            if ($parts['native_heading_html'] !== '' && strpos($rendered, $parts['native_heading_html']) === false) {
                return $failed('content');
            }
            $details = self::missing_links($parts, self::links($doc));
            if ($details['total'] > 0) {
                return array_merge($failed('links'), array('link_details'=>self::safe_link_details($details)));
            }
            return array('code' => 'applied', 'message' => $rendered);
        } catch (Throwable $e) {
            return $failed('error');
        }
    }

    private static function fixture() {
        // Local synthetic HTML, never a real order or a delivered e-mail.
        return '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>p{line-height:1.5}</style></head><body><table id="template_header"><tr><td><h1>Notificação de homologação</h1></td></tr></table><table id="template_body"><tr><td><div id="body_content_inner"><h2 style="color:#991155"><a href="https://example.invalid/detalhes">Pedido de exemplo</a></h2><table class="td" style="border:1px solid #dddddd"><tr><th class="td">Produto</th><th class="td">Total</th></tr><tr><td class="td">Item de exemplo</td><td class="td">R$ 20,00</td></tr></table><p><a href="https://example.invalid/instrucao">Instrução protegida</a></p><table id="onidemde-fixture-gateway"><tr><td><a href="https://example.invalid/pagamento?ref=1&amp;check=2">Detalhes originais do pagamento</a></td></tr></table></div></td></tr></table><table id="template_footer"><tr><td>Rodapé original · teste <a href="https://example.invalid/ajuda">Ajuda</a></td></tr></table></body></html>';
    }

    private static function fixture_data($id, $guest = false) {
        return static function ($parts, $settings) use ($id, $guest) {
            $context = ONIDEMDE_Contexts::for_email($id, array('customer' => self::is_customer($id)));
            $account = in_array($id, self::ACCOUNT, true);
            $values = array(
                'customer_name'=>'Cliente de teste','customer_first_name'=>'Cliente','customer_email'=>'cliente@example.invalid',
                'order_number'=>'1024','order_total'=>'R$ 20,00','date'=>'01/01/2026',
                'order_status'=>'Processando','payment_method'=>'Pagamento de teste','shipping_method'=>'Envio de teste',
                'shipping_city'=>'Cidade de teste','shipping_state'=>'RJ','website_url'=>home_url('/'),
                'site_name'=>$settings['brand'] ?: get_bloginfo('name'),
                'order_url'=>$guest || !self::supports_guest($id) ? '' : 'https://example.invalid/pedido/1024',
            );
            $allowed = array_keys(array_filter(array_intersect_key($values, array_flip(array_intersect($context['variables'], self::LIVE_VARIABLES))), static function ($v) { return $v !== ''; }));
            if ($account) {
                $values = array_intersect_key($values, array_flip($context['variables']));
            }
            return array_merge($parts, array('live'=>true,'kind'=>$account?'account':'order','subject'=>'Assunto de homologação','context'=>$context,'vars'=>$values,'allowed'=>$allowed,
                'customer'=>$values['customer_name'],'first'=>$values['customer_first_name'],'order'=>$values['order_number'] ?? '','total'=>$values['order_total'] ?? '','date'=>$values['date']));
        };
    }

    private static function event_fixture($id, $partial = false) {
        $fixture = self::fixture();
        if ($id === 'customer_refunded_order') {
            $body = $partial
                ? '<p>Reembolso parcial de exemplo</p><table><tr><td>Valor original</td><td>R$ 100,00</td></tr><tr><td>Reembolso</td><td>-R$ 30,00</td></tr><tr><td>Total restante</td><td>R$ 70,00</td></tr></table>'
                : '<p>Reembolso total de exemplo</p><table><tr><td>Valor original</td><td>R$ 100,00</td></tr><tr><td>Reembolso</td><td>-R$ 100,00</td></tr><tr><td>Total restante</td><td>R$ 0,00</td></tr></table>';
        } elseif ($id === 'customer_invoice') {
            $body = '<p>Instruções de pagamento de exemplo</p><a href="https://example.invalid/pagar?key=example&amp;id=1024">Pagar pedido</a>';
        } elseif ($id === 'customer_note') {
            $body = '<blockquote>Nota original de exemplo · conteúdo da loja.</blockquote>';
        } elseif ($id === 'customer_reset_password') {
            $body = '<p>Instruções nativas de redefinição de senha.</p><a href="https://example.invalid/conta/?key=example&amp;login=example">Redefinir senha</a>';
        } elseif ($id === 'customer_new_account') {
            $body = '<p>Informações nativas da conta de exemplo</p><a href="https://example.invalid/conta/?key=example&amp;action=set-password">Definir senha</a>';
        } else {
            return $fixture;
        }
        if (in_array($id, self::ACCOUNT, true)) {
            // Account messages contain no order table.
            $start = strpos($fixture, '<div id="body_content_inner">') + strlen('<div id="body_content_inner">');
            $end = strpos($fixture, '</div>', $start);
            return substr_replace($fixture, $body, $start, $end - $start);
        }
        return str_replace('</div></td></tr></table><table id="template_footer">', $body . '</div></td></tr></table><table id="template_footer">', $fixture);
    }

    private static function probe($id, $model, $guest = false) {
        if (!class_exists('DOMDocument') || !class_exists('DOMXPath')) {
            return 'dom';
        }
        // Include protected brand and heading links in the per-model preflight.
        $variants = $id === 'customer_refunded_order' ? array(false,true) : array(false);
        foreach ($variants as $partial) {
            $fixture = str_replace('<body>', '<body><div id="template_header_image"><a href="https://example.invalid/loja"><img src="https://example.invalid/logo.png" alt="Loja"></a></div>', self::event_fixture($id, $partial));
            $fixture = str_replace('<h1>Notificação de homologação</h1>', '<h1><a href="https://example.invalid/notificacao">Notificação de homologação</a></h1>', $fixture);
            $result = self::evaluate($fixture, $model, self::fixture_data($id, $guest));
            if ($result['code'] !== 'applied') {
                return $result['code'];
            }
        }
        return 'applied';
    }

    public static function preflight($id, $model) {
        if (!in_array($id, self::ELIGIBLE, true)) {
            return array('normal'=>'unsupported','guest'=>'unsupported','omitted'=>0);
        }
        $model = ONIDEMDE_Models::sanitize($model);
        if (is_wp_error($model)) {
            return array('normal'=>'model','guest'=>'model','omitted'=>0);
        }
        $omitted = 0;
        foreach ($model['blocks'] as $block) {
            if (in_array($block['type'], array('timeline','tracking'), true)) {
                $omitted++;
            }
        }
        return array('normal'=>self::probe($id, $model), 'guest'=>self::supports_guest($id) ? self::probe($id, $model, true) : 'not_applicable', 'omitted'=>$omitted);
    }

    public static function published_preflights() {
        $result = array();
        foreach (self::state()['published'] as $id => $entry) {
            if (isset($entry['model'])) {
                $result[$id] = self::preflight($id, $entry['model']);
            }
        }
        return (object) $result;
    }

    public static function self_tests() {
        if (!class_exists('DOMDocument') || !class_exists('DOMXPath')) {
            return array('available'=>false,'results'=>array());
        }
        $id = 'customer_processing_order';
        $model = array('settings'=>ONIDEMDE_Models::defaults(), 'blocks'=>array(
            array('id'=>'onidemde-check-title','type'=>'heading','text'=>'Título personalizado'),
            array('id'=>'onidemde-check-text','type'=>'text','text'=>'Olá, {{customer_first_name}}!'),
            array('id'=>'onidemde-check-body','type'=>'native'),
            array('id'=>'onidemde-check-button','type'=>'button','text'=>'Meu pedido','url'=>'{{order_url}}'),
            array('id'=>'onidemde-check-tracking','type'=>'tracking'),
            array('id'=>'onidemde-check-timeline','type'=>'timeline'),
        ));
        $original = self::fixture();
        $positive = self::evaluate($original, $model, self::fixture_data($id));
        $guest = self::evaluate($original, $model, self::fixture_data($id, true));
        $unknown = $model;
        $unknown['blocks'][1]['text'] = '{{tracking_code}}';
        $missing = self::evaluate($original, $unknown, self::fixture_data($id));
        $unsupported = '<html><body><p>Formato não reconhecido</p></body></html>';
        $structure = self::evaluate($unsupported, $model, self::fixture_data($id));
        // Unknown links outside recognized regions must still force exact fallback.
        $linked = str_replace('</body>', '<a href="https://example.invalid/link-extra"></a></body>', $original);
        $link_result = self::evaluate($linked, $model, self::fixture_data($id));
        $brand = str_replace('<body>', '<body><div id="template_header_image"><a href="https://example.invalid/loja?a=1&amp;b=2"><img src="https://example.invalid/logo.png" alt="Loja"></a></div>', $original);
        $brand_model = $model;
        array_unshift($brand_model['blocks'], array('id'=>'onidemde-check-logo','type'=>'logo'));
        $brand_result = self::evaluate($brand, $brand_model, self::fixture_data($id));
        $brand_without_logo = self::evaluate($brand, $model, self::fixture_data($id));
        $linked_heading = str_replace('<h1>Notificação de homologação</h1>', '<h1><a href="https://example.invalid/notificacao">Notificação de homologação</a></h1>', $original);
        $heading_result = self::evaluate($linked_heading, $model, self::fixture_data($id));
        $palette_model = $model;
        $palette_model['settings']['native_palette'] = 'theme';
        $palette_model['settings']['accent'] = '#17475b';
        $palette_test = self::evaluate($original, $palette_model, self::fixture_data($id));
        $native_parts = self::native_parts($original);
        $original_body = $native_parts['native_html'] ?? '';
        $palette_html = self::harmonize_body($original_body, $palette_model['settings']);
        $palette_doc = $palette_html !== '' ? self::parse($palette_html) : null;
        $gateway_original = $original_body !== '' ? self::parse($original_body) : null;
        $original_xpath = $gateway_original ? new DOMXPath($gateway_original) : null;
        $palette_xpath = $palette_doc ? new DOMXPath($palette_doc) : null;
        $original_gateway = $original_xpath ? $original_xpath->query('//*[@id="onidemde-fixture-gateway"]')->item(0) : null;
        $styled_gateway = $palette_xpath ? $palette_xpath->query('//*[@id="onidemde-fixture-gateway"]')->item(0) : null;
        $palette_unknown = $model;
        $palette_unknown['settings']['native_palette'] = 'invalid-css';
        $palette_clean = ONIDEMDE_Models::sanitize($palette_unknown);
        $complete_id = 'customer_completed_order';
        $synthetic_state = array('enabled'=>false, 'published'=>array('new_order'=>array('at'=>1,'model'=>$model), $id=>array('at'=>2,'model'=>$model)));
        $synthetic_emails = array($id=>array('title'=>'Processando','enabled'=>true,'format'=>'html'), $complete_id=>array('title'=>'Concluído','enabled'=>true,'format'=>'html'));
        $synthetic_batch = array($id=>array('model'=>$palette_model,'expected_at'=>2), $complete_id=>array('model'=>$model,'expected_at'=>0));
        $batch_success = self::batch_candidate($synthetic_batch, $synthetic_emails, $synthetic_state);
        $conflict_batch = $synthetic_batch;
        $conflict_batch[$id]['expected_at'] = 0;
        $conflict = self::batch_candidate($conflict_batch, $synthetic_emails, $synthetic_state);
        $invalid_batch = $synthetic_batch;
        $invalid_batch[$complete_id]['model'] = $unknown;
        $invalid = self::batch_candidate($invalid_batch, $synthetic_emails, $synthetic_state);
        $refund_results = array();
        foreach (array(false,true) as $partial) {
            $refund_original = self::event_fixture('customer_refunded_order', $partial);
            $refund_parts = self::native_parts($refund_original);
            $refund = self::evaluate($refund_original, $model, self::fixture_data('customer_refunded_order'));
            $refund_guest = self::evaluate($refund_original, $model, self::fixture_data('customer_refunded_order', true));
            $marker = $partial ? '-R$ 30,00' : '-R$ 100,00';
            $refund_results[] = $refund_parts && $refund['code'] === 'applied' && $refund_guest['code'] === 'applied'
                && strpos($refund['message'], $refund_parts['native_html']) !== false
                && strpos($refund_guest['message'], $refund_parts['native_html']) !== false
                && strpos($refund['message'], $marker) !== false;
        }
        $account_model = $model;
        $account_model['blocks'] = array_values(array_filter($account_model['blocks'], static function ($block) {
            return !in_array($block['type'],array('button','tracking','timeline'),true);
        }));
        $account_results = array();
        foreach (self::ACCOUNT as $account_id) {
            $account_original = self::event_fixture($account_id);
            $account_parts = self::native_parts($account_original);
            $account_result = self::evaluate($account_original, $account_model, self::fixture_data($account_id));
            $invalid_account_model = $account_model;
            $invalid_account_model['blocks'][1]['text'] = '{{order_number}}';
            $invalid_account = self::evaluate($account_original, $invalid_account_model, self::fixture_data($account_id));
            $account_results[] = $account_parts && $account_result['code'] === 'applied'
                && strpos($account_result['message'], $account_parts['native_html']) !== false
                && $invalid_account['code'] === 'variable' && $invalid_account['message'] === $account_original;
        }
        $invoice = self::probe('customer_invoice', $model);
        $note = self::probe('customer_note', $model);
        $all_events = array();
        foreach (self::ELIGIBLE as $event_id) {
            $check_model = $event_id === 'new_order' || !self::supports_guest($event_id) ? $account_model : $model;
            $check = self::preflight($event_id, $check_model);
            $all_events[] = $check['normal'] === 'applied' && in_array($check['guest'],array('applied','not_applicable'),true);
        }
        $dark = $palette_model['settings'];
        $dark['surface'] = '#111111';
        return array('available'=>true,'results'=>array(
            'render'=>$positive['code'] === 'applied' && $positive['message'] !== $original,
            'native'=>$positive['code'] === 'applied' && strpos($positive['message'], 'Instrução protegida') !== false && strpos($positive['message'], 'Rodapé original') !== false && strpos($positive['message'], 'Notificação de homologação') !== false && strpos($positive['message'], 'https://example.invalid/instrucao') !== false,
            'no_demo'=>$positive['code'] === 'applied' && strpos($positive['message'], 'PRÉVIA · Dados de exemplo') === false && strpos($positive['message'], 'PRÉVIA DE HOMOLOGAÇÃO') === false && strpos($positive['message'], 'Dados de rastreio fictícios') === false && strpos($positive['message'], 'Etapas ilustrativas') === false,
            'guest'=>$guest['code'] === 'applied' && strpos($guest['message'], 'https://example.invalid/pedido/1024') === false,
            'variable'=>$missing['code'] === 'variable' && $missing['message'] === $original,
            'structure'=>$structure['code'] === 'structure' && $structure['message'] === $unsupported,
            'links'=>$link_result['code'] === 'links' && $link_result['message'] === $linked && ($link_result['link_details']['other'] ?? 0) === 1 && ($link_result['link_details']['total'] ?? 0) === 1,
            'linked_brand'=>$brand_result['code'] === 'applied' && strpos($brand_result['message'], 'https://example.invalid/loja?a=1') !== false,
            'linked_brand_without_logo'=>$brand_without_logo['code'] === 'applied' && strpos($brand_without_logo['message'], 'https://example.invalid/logo.png') !== false,
            'linked_heading'=>$heading_result['code'] === 'applied' && strpos($heading_result['message'], '<a href="https://example.invalid/notificacao">Notificação de homologação</a>') !== false,
            'palette'=>$palette_test['code'] === 'applied' && $original_body !== '' && $palette_html !== $original_body && strpos($palette_html, 'color:#17475b !important;') !== false && strpos($palette_html, 'background-color:') !== false && strpos($palette_test['message'], $palette_html) !== false && $original_gateway && $styled_gateway && $palette_doc->saveHTML($styled_gateway) === $gateway_original->saveHTML($original_gateway) && self::links($palette_doc) === self::links($gateway_original),
            'palette_original'=>$positive['code'] === 'applied' && $original_body !== '' && strpos($positive['message'], $original_body) !== false && !is_wp_error($palette_clean) && $palette_clean['settings']['native_palette'] === 'original' && self::harmonize_body($original_body, $dark) === $original_body,
            'batch'=>!is_wp_error($batch_success) && $batch_success['enabled'] === false && $batch_success['published']['new_order'] === $synthetic_state['published']['new_order'] && $batch_success['published'][$id]['model']['settings']['native_palette'] === 'theme' && isset($batch_success['published'][$complete_id]),
            'batch_reject'=>is_wp_error($conflict) && $conflict->get_error_code() === 'onidemde_batch_conflict' && is_wp_error($invalid) && $invalid->get_error_code() === 'onidemde_batch_probe' && count($synthetic_state['published']) === 2,
            'refund'=>!in_array(false,$refund_results,true),
            'account'=>!in_array(false,$account_results,true),
            'invoice_note'=>$invoice === 'applied' && $note === 'applied',
            'events'=>!in_array(false,$all_events,true),
        ));
    }

    public static function filter_params($params, $email) {
        if (!is_array($params) || !is_object($email) || !is_a($email, 'WC_Email') || empty($email->id) || !in_array($email->id, self::ELIGIBLE, true)) {
            return $params;
        }
        $id = $email->id;
        try {
            $state = self::state();
            if (!$state['enabled'] || !isset($state['published'][$id]['model'])) {
                return $params;
            }
            if (!ONIDEMDE_Security::ready()) {
                self::record($id, 'environment');
                return $params;
            }
            $account = in_array($id, self::ACCOUNT, true);
            $object = $email->object ?? null;
            if (!isset($params[1], $params[2]) || !is_string($params[1]) || !is_string($params[2]) || $email->get_email_type() !== 'html' || $email->get_content_type() !== 'text/html'
                || ($account ? !($object instanceof WP_User) || empty($object->ID) : !($object instanceof WC_Order))) {
                self::record($id, 'format');
                return $params;
            }
            $result = self::evaluate($params[2], $state['published'][$id]['model'], static function ($parts, $settings) use ($id, $email, $params, $account, $object) {
                return $account ? self::account_data($id, $object, $params[1], $parts, $settings) : self::data($id, $email, $object, $params[1], $parts, $settings);
            });
            self::record($id, $result['code'], $result['link_details'] ?? array());
            if ($result['code'] === 'applied') {
                $params[2] = $result['message'];
            }
        } catch (Throwable $e) {
            // Never interrupt WooCommerce transactional delivery.
            try { self::record($id, 'error'); } catch (Throwable $ignored) {}
        }
        return $params;
    }
}
