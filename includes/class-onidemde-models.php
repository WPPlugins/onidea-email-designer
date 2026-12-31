<?php
defined('ABSPATH') || exit;

final class ONIDEMDE_Models {
    const OPTION = 'onidemde_models_v1';
    const THEME_OPTION = 'onidemde_theme_v1';
    const MAX_BLOCKS = 40;

    public static function emails() {
        $result = array();
        if (!function_exists('WC') || !WC()) {
            return $result;
        }
        try {
            foreach (WC()->mailer()->get_emails() as $email) {
                if (!is_object($email) || empty($email->id) || !is_callable(array($email, 'get_title'))) {
                    continue;
                }
                $id = sanitize_key((string) $email->id);
                if (!$id) {
                    continue;
                }
                $format = 'unknown';
                // Additional discovery for supported core notifications only.
                // A third-party format accessor must not break the editor list.
                if (in_array($id, ONIDEMDE_Live::ELIGIBLE, true) && is_callable(array($email, 'get_email_type'))) {
                    try {
                        $type = $email->get_email_type();
                        $format = in_array($type, array('html','plain','multipart'), true) ? $type : 'unknown';
                    } catch (Throwable $ignored) {}
                }
                $result[$id] = array(
                    'id' => $id,
                    'title' => wp_strip_all_tags($email->get_title()),
                    'description' => is_callable(array($email, 'get_description')) ? wp_strip_all_tags($email->get_description()) : '',
                    'customer' => is_callable(array($email, 'is_customer_email')) && $email->is_customer_email(),
                    'enabled' => is_callable(array($email, 'is_enabled')) && $email->is_enabled(),
                    'format' => $format,
                );
            }
        } catch (Throwable $e) {
            // A third-party email handler must not prevent access to WordPress.
        }
        return $result;
    }

    public static function all() {
        $value = ONIDEMDE_Storage::get(self::OPTION, array());
        return is_array($value) ? $value : array();
    }

    /**
     * Read only bundled, human-readable JSON. Guard missing or unreadable files
     * and ignore records that do not have the expected structure.
     */
    private static function read_presets($filename) {
        $path = ONIDEMDE_PATH . 'assets/' . $filename;
        if (!is_file($path) || !is_readable($path)) {
            return array();
        }
        $data = wp_json_file_decode($path, array('associative' => true));
        if (!is_array($data)) {
            return array();
        }
        return array_values(array_filter($data, static function ($preset) {
            return is_array($preset) && isset($preset['key'], $preset['settings'], $preset['blocks'])
                && is_string($preset['key']) && is_array($preset['settings']) && is_array($preset['blocks'])
                && count(array_filter($preset['blocks'], 'is_array')) === count($preset['blocks']);
        }));
    }

    public static function presets() {
        // Per-request cache only: read-only plugin assets, not merchant settings.
        static $presets = null;
        if ($presets !== null) {
            return $presets;
        }
        $data = self::read_presets('presets.json');
        $premium = self::read_presets('presets-premium.json');
        if (is_array($premium)) {
            foreach ($premium as &$preset) {
                foreach ($preset['blocks'] as &$block) {
                    $asset = $block['image_asset'] ?? '';
                    if (in_array($asset, array('delivery-banner.jpg', 'editorial-banner.jpg'), true)) {
                        $block['image'] = ONIDEMDE_URL . 'assets/banners/' . $asset;
                        unset($block['image_asset']);
                    }
                }
                unset($block);
            }
            unset($preset);
        }
        $atelier = self::read_presets('presets-atelier.json');
        if (is_array($atelier)) {
            foreach ($atelier as &$preset) {
                foreach ($preset['blocks'] as &$block) {
                    if (($block['image_asset'] ?? '') === 'maison-parcel.jpg') {
                        $block['image'] = ONIDEMDE_URL . 'assets/banners/maison-parcel.jpg';
                        unset($block['image_asset']);
                    }
                }
                unset($block);
            }
            unset($preset);
        }
        $presets = array_merge($data, $premium, $atelier);
        return $presets;
    }

    public static function defaults() {
        return array(
            'name' => 'Meu modelo',
            'theme_key' => '',
            'brand' => get_bloginfo('name'),
            'logo' => '',
            'logo_width' => 0,
            'native_palette' => 'original',
            'accent' => '#17475b',
            'background' => '#eef2f5',
            'surface' => '#ffffff',
            'text' => '#273649',
            'font' => 'Arial',
            'width' => 600,
            'subject' => '',
            'preheader' => '',
            'background_mode' => 'solid', 'background_end' => '#d9e7ef', 'background_angle' => 135,
            'surface_mode' => 'solid', 'surface_end' => '#edf4f7', 'surface_angle' => 135,
            'radius' => 0, 'border_width' => 0, 'border_color' => '#dce3e9',
            'min_height' => 0,
        );
    }

    public static function block_defaults($type) {
        $base = array('text' => '', 'url' => '', 'image' => '', 'alt' => '', 'align' => 'left', 'color' => '', 'bg' => '', 'size' => 16, 'pad' => 16, 'weight' => 'normal', 'height' => 20,
            'bg_mode' => 'solid', 'bg_end' => '#e5f0f5', 'bg_angle' => 135,
            'radius' => 0, 'border_width' => 0, 'border_color' => '#dce3e9',
            'min_height' => 0, 'content_width' => 100, 'button_radius' => 4, 'html' => '', 'image_width' => 0, 'native_style' => 'standard',
            'step_1' => 'Pedido recebido', 'step_2' => 'Em preparação', 'step_3' => 'Em trânsito', 'step_4' => 'Entregue', 'active_step' => 2,
            'social_instagram' => '', 'social_facebook' => '', 'social_youtube' => '', 'social_linkedin' => '', 'social_whatsapp' => '',
            'footer_address' => '', 'footer_email' => '', 'footer_phone' => '', 'button_text' => 'Consultar rastreio');
        $types = array(
            'logo' => array('align' => 'center', 'size' => 28, 'pad' => 24, 'weight' => 'bold'),
            'heading' => array('text' => 'Temos novidades para você!', 'align' => 'center', 'size' => 26, 'pad' => 24, 'weight' => 'bold'),
            'text' => array('text' => 'Olá, {{customer_first_name}}! Obrigado por escolher {{site_name}}.', 'size' => 15),
            'native' => array('pad' => 20),
            'image' => array('align' => 'center', 'alt' => 'Imagem', 'pad' => 14),
            'button' => array('text' => 'Acessar minha conta', 'align' => 'center', 'size' => 15, 'weight' => 'bold'),
            'divider' => array('pad' => 12, 'color' => '#d9e2e8'),
            'space' => array('height' => 24, 'pad' => 0),
            'footer' => array('text' => '{{site_name}} · Obrigado pela preferência.', 'align' => 'center', 'size' => 12, 'pad' => 24, 'color' => '#65758a', 'bg' => '#f5f7fa'),
            'timeline' => array('text' => 'Jornada da entrega', 'align' => 'center', 'size' => 15, 'pad' => 20),
            'tracking' => array('text' => 'Acompanhe sua entrega', 'align' => 'left', 'size' => 15, 'pad' => 20, 'bg' => '#edf6f7', 'radius' => 10, 'url' => '{{tracking_url}}'),
            'social' => array('text' => 'Siga nossas redes', 'align' => 'center', 'size' => 12, 'pad' => 17),
            'store_footer' => array('text' => 'Obrigado pela preferência.', 'align' => 'center', 'size' => 12, 'pad' => 24, 'color' => '#536779', 'bg' => '#f4f7f9'),
            'html' => array('html' => '<p style="margin:0;">Olá, {{customer_first_name}}!</p><p>Acompanhe seu pedido: <a href="{{tracking_url}}">{{tracking_code}}</a>.</p>', 'height' => 150),
            'support' => array('text' => 'Precisa de ajuda? Entre em contato com nossa equipe.', 'align' => 'center', 'size' => 13),
        );
        return isset($types[$type]) ? array_merge($base, $types[$type]) : null;
    }

    private static function trim_text($value, $max, $multiline = false) {
        $value = is_scalar($value) ? (string) $value : '';
        $clean = $multiline ? sanitize_textarea_field($value) : sanitize_text_field($value);
        return function_exists('mb_substr') ? mb_substr($clean, 0, $max) : wp_check_invalid_utf8(substr($clean, 0, $max));
    }

    private static function color($value, $fallback) {
        $clean = is_string($value) ? sanitize_hex_color($value) : '';
        return $clean ? $clean : $fallback;
    }

    private static function url($value) {
        if (!is_string($value)) {
            return '';
        }
        $url = esc_url_raw(trim($value), array('http', 'https'));
        $parts = wp_parse_url($url);
        return is_array($parts) && !empty($parts['host']) && !isset($parts['user']) && !isset($parts['pass']) && in_array(strtolower($parts['scheme'] ?? ''), array('http', 'https'), true) ? $url : '';
    }

    // Restricted HTML fragment for the custom block. No active content or PHP.
    public static function sanitize_html($value) {
        if (!is_string($value)) {
            return '';
        }
        $value = function_exists('mb_substr') ? mb_substr($value, 0, 12000) : wp_check_invalid_utf8(substr($value, 0, 12000), true);
        $attrs = array('style' => true, 'align' => true, 'title' => true, 'dir' => true);
        $allowed = array();
        foreach (array('div','p','span','strong','b','em','i','u','s','small','h1','h2','h3','h4','ul','ol','li','blockquote','br','hr') as $tag) {
            $allowed[$tag] = $attrs;
        }
        $allowed['a'] = array_merge($attrs, array('href' => true, 'target' => true, 'rel' => true));
        $allowed['img'] = array_merge($attrs, array('src' => true, 'alt' => true, 'width' => true, 'height' => true));
        foreach (array('table','tbody','thead','tfoot','tr','td','th') as $tag) {
            $allowed[$tag] = array_merge($attrs, array('role' => true, 'width' => true, 'height' => true, 'cellpadding' => true, 'cellspacing' => true, 'border' => true, 'colspan' => true, 'rowspan' => true, 'bgcolor' => true, 'valign' => true));
        }
        return wp_kses($value, $allowed, array('http', 'https', 'mailto', 'tel'));
    }

    private static function link($value) {
        if (is_string($value) && in_array(trim($value), array('{{tracking_url}}','{{order_url}}','{{website_url}}','{{payment_url}}'), true)) {
            return trim($value);
        }
        return self::url($value);
    }

    private static function range($value, $min, $max, $default) {
        return is_numeric($value) ? max($min, min($max, (int) $value)) : $default;
    }

    public static function variables() {
        return array(
            array('key'=>'customer_first_name','label'=>'Primeiro nome','group'=>'Cliente'),
            array('key'=>'customer_name','label'=>'Nome completo','group'=>'Cliente'),
            array('key'=>'customer_email','label'=>'E-mail do cliente','group'=>'Cliente'),
            array('key'=>'order_number','label'=>'Número do pedido','group'=>'Pedido'),
            array('key'=>'order_total','label'=>'Total do pedido','group'=>'Pedido'),
            array('key'=>'order_status','label'=>'Status do pedido','group'=>'Pedido'),
            array('key'=>'date','label'=>'Data','group'=>'Pedido'),
            array('key'=>'payment_method','label'=>'Forma de pagamento','group'=>'Pedido'),
            array('key'=>'payment_due_days','label'=>'Dias para vencimento do pagamento','group'=>'Pagamento','integration'=>true),
            array('key'=>'payment_due_date','label'=>'Data de vencimento','group'=>'Pagamento','integration'=>true),
            array('key'=>'payment_url','label'=>'Link de pagamento (se disponível)','group'=>'Pagamento','integration'=>true),
            array('key'=>'order_url','label'=>'Link do pedido','group'=>'Pedido'),
            array('key'=>'shipping_carrier','label'=>'Transportadora','group'=>'Logística','integration'=>true),
            array('key'=>'shipping_method','label'=>'Método de envio','group'=>'Logística','integration'=>true),
            array('key'=>'tracking_code','label'=>'Código de rastreio','group'=>'Logística','integration'=>true),
            array('key'=>'tracking_url','label'=>'Link de rastreio','group'=>'Logística','integration'=>true),
            array('key'=>'delivery_estimate','label'=>'Previsão de entrega (texto)','group'=>'Logística','integration'=>true),
            array('key'=>'delivery_business_days','label'=>'Quantidade de dias úteis de entrega','group'=>'Logística','integration'=>true),
            array('key'=>'delivery_estimated_date','label'=>'Data estimada de entrega','group'=>'Logística','integration'=>true),
            array('key'=>'dispatch_business_days','label'=>'Quantidade de dias úteis para expedição','group'=>'Logística','integration'=>true),
            array('key'=>'delivery_installment','label'=>'Número da remessa','group'=>'Logística','integration'=>true),
            array('key'=>'delivery_total','label'=>'Total de remessas','group'=>'Logística','integration'=>true),
            array('key'=>'shipping_city','label'=>'Cidade de entrega','group'=>'Logística','integration'=>true),
            array('key'=>'shipping_state','label'=>'UF de entrega','group'=>'Logística','integration'=>true),
            array('key'=>'site_name','label'=>'Nome da loja','group'=>'Loja'),
            array('key'=>'website_url','label'=>'Endereço da loja','group'=>'Loja')
        );
    }

    public static function sanitize($raw) {
        if (!is_array($raw) || !isset($raw['blocks']) || !is_array($raw['blocks']) || !isset($raw['settings']) || !is_array($raw['settings'])) {
            return new WP_Error('onidemde_invalid', __('Invalid template.', 'onidea-email-designer'));
        }
        $s = $raw['settings'];
        $defaults = self::defaults();
        $settings = array(
            'name' => self::trim_text($s['name'] ?? $defaults['name'], 100),
            'theme_key' => is_string($s['theme_key'] ?? '') ? sanitize_key($s['theme_key'] ?? '') : '',
            'brand' => self::trim_text($s['brand'] ?? $defaults['brand'], 100),
            'logo' => self::url($s['logo'] ?? ''),
            'logo_width' => self::range($s['logo_width'] ?? 0, 0, 720, 0),
            'native_palette' => ($s['native_palette'] ?? '') === 'theme' ? 'theme' : 'original',
            'accent' => self::color($s['accent'] ?? '', $defaults['accent']),
            'background' => self::color($s['background'] ?? '', $defaults['background']),
            'surface' => self::color($s['surface'] ?? '', $defaults['surface']),
            'text' => self::color($s['text'] ?? '', $defaults['text']),
            'font' => in_array($s['font'] ?? '', array('Arial', 'Verdana', 'Georgia', 'Tahoma', 'Trebuchet MS'), true) ? $s['font'] : 'Arial',
            'width' => self::range($s['width'] ?? 600, 440, 720, 600),
            'subject' => self::trim_text($s['subject'] ?? '', 200),
            'preheader' => self::trim_text($s['preheader'] ?? '', 200),
            'background_mode' => ($s['background_mode'] ?? '') === 'gradient' ? 'gradient' : 'solid',
            'background_end' => self::color($s['background_end'] ?? '', $defaults['background_end']),
            'background_angle' => self::range($s['background_angle'] ?? 135, 0, 360, 135),
            'surface_mode' => ($s['surface_mode'] ?? '') === 'gradient' ? 'gradient' : 'solid',
            'surface_end' => self::color($s['surface_end'] ?? '', $defaults['surface_end']),
            'surface_angle' => self::range($s['surface_angle'] ?? 135, 0, 360, 135),
            'radius' => self::range($s['radius'] ?? 0, 0, 48, 0),
            'border_width' => self::range($s['border_width'] ?? 0, 0, 8, 0),
            'border_color' => self::color($s['border_color'] ?? '', $defaults['border_color']),
            'min_height' => self::range($s['min_height'] ?? 0, 0, 1200, 0),
        );
        $blocks = array();
        $native = 0;
        $ids = array();
        foreach (array_slice($raw['blocks'], 0, self::MAX_BLOCKS) as $block) {
            if (!is_array($block) || !isset($block['type']) || !is_string($block['type'])) {
                continue;
            }
            $type = sanitize_key($block['type']);
            $d = self::block_defaults($type);
            if ($d === null) {
                continue;
            }
            if ($type === 'native' && ++$native > 1) {
                continue;
            }
            $id = isset($block['id']) && is_string($block['id']) ? substr(sanitize_key($block['id']), 0, 50) : '';
            if (!$id || isset($ids[$id])) {
                $id = wp_generate_uuid4();
            }
            $ids[$id] = true;
            $blocks[] = array(
                'id' => $id, 'type' => $type,
                'text' => self::trim_text($block['text'] ?? $d['text'], 3000, true),
                'url' => self::link($block['url'] ?? ''),
                'image' => self::url($block['image'] ?? ''),
                'alt' => self::trim_text($block['alt'] ?? '', 150),
                'align' => in_array($block['align'] ?? '', array('left', 'center', 'right'), true) ? $block['align'] : $d['align'],
                'color' => self::color($block['color'] ?? '', ''),
                'bg' => self::color($block['bg'] ?? '', ''),
                'size' => self::range($block['size'] ?? $d['size'], 10, 48, $d['size']),
                'pad' => self::range($block['pad'] ?? $d['pad'], 0, 60, $d['pad']),
                'weight' => ($block['weight'] ?? $d['weight']) === 'bold' ? 'bold' : 'normal',
                'height' => self::range($block['height'] ?? $d['height'], 4, $type === 'html' ? 600 : 100, $d['height']),
                'bg_mode' => ($block['bg_mode'] ?? '') === 'gradient' ? 'gradient' : 'solid',
                'bg_end' => self::color($block['bg_end'] ?? '', $d['bg_end']),
                'bg_angle' => self::range($block['bg_angle'] ?? 135, 0, 360, 135),
                'radius' => self::range($block['radius'] ?? 0, 0, 48, 0),
                'border_width' => self::range($block['border_width'] ?? 0, 0, 8, 0),
                'border_color' => self::color($block['border_color'] ?? '', $d['border_color']),
                'min_height' => self::range($block['min_height'] ?? 0, 0, 600, 0),
                'content_width' => self::range($block['content_width'] ?? 100, 20, 100, 100),
                'button_radius' => self::range($block['button_radius'] ?? 4, 0, 40, 4),
                'html' => $type === 'html' ? self::sanitize_html($block['html'] ?? $d['html']) : '',
                'image_width' => self::range($block['image_width'] ?? 0, 0, 720, 0),
                'native_style' => in_array($block['native_style'] ?? '', array('standard','minimal','ledger','receipt','card','neutral'), true) ? $block['native_style'] : 'standard',
                'step_1' => self::trim_text($block['step_1'] ?? $d['step_1'], 60),
                'step_2' => self::trim_text($block['step_2'] ?? $d['step_2'], 60),
                'step_3' => self::trim_text($block['step_3'] ?? $d['step_3'], 60),
                'step_4' => self::trim_text($block['step_4'] ?? $d['step_4'], 60),
                'active_step' => self::range($block['active_step'] ?? $d['active_step'], 1, 4, 2),
                'social_instagram' => self::url($block['social_instagram'] ?? ''),
                'social_facebook' => self::url($block['social_facebook'] ?? ''),
                'social_youtube' => self::url($block['social_youtube'] ?? ''),
                'social_linkedin' => self::url($block['social_linkedin'] ?? ''),
                'social_whatsapp' => self::url($block['social_whatsapp'] ?? ''),
                'footer_address' => self::trim_text($block['footer_address'] ?? '', 300, true),
                'footer_email' => is_string($block['footer_email'] ?? '') ? sanitize_email($block['footer_email'] ?? '') : '',
                'footer_phone' => self::trim_text($block['footer_phone'] ?? '', 60),
                'button_text' => self::trim_text($block['button_text'] ?? $d['button_text'], 100),
            );
        }
        if (!$native) {
            return new WP_Error('onidemde_native_required', __('The WooCommerce content block is required.', 'onidea-email-designer'));
        }
        return array('settings' => $settings, 'blocks' => $blocks);
    }

    public static function save($id, $model) {
        $models = self::all();
        $models[$id] = array('settings' => $model['settings'], 'blocks' => $model['blocks'], 'updated' => current_time('mysql'), 'use_global' => false);
        update_option(self::OPTION, $models, false);
        // update_option() can return false when content is unchanged.
        $verify = self::all();
        return isset($verify[$id]) && $verify[$id] === $models[$id] ? $verify[$id] : new WP_Error('onidemde_save', __('Unable to save the template.', 'onidea-email-designer'));
    }

    private static function preset_by_key($key) {
        foreach (self::presets() as $preset) {
            if (($preset['key'] ?? '') === $key) {
                return $preset;
            }
        }
        return null;
    }

    private static function theme_fields() {
        $fields = self::defaults();
        unset($fields['subject'], $fields['preheader'], $fields['name'], $fields['theme_key']);
        return $fields;
    }

    public static function theme() {
        $saved = ONIDEMDE_Storage::get(self::THEME_OPTION, array());
        $saved = is_array($saved) ? $saved : array();
        $key = is_string($saved['key'] ?? null) ? $saved['key'] : 'essential';
        $preset = self::preset_by_key($key);
        if (!$preset) {
            $key = 'essential';
            $preset = self::preset_by_key($key);
            $saved = array();
        }
        $fields = self::theme_fields();
        $settings = array_intersect_key(array_merge($fields, $preset['settings'] ?? array(), is_array($saved['settings'] ?? null) ? $saved['settings'] : array()), $fields);
        return array('key' => $key, 'settings' => $settings, 'configured' => !empty($saved['key']));
    }

    public static function save_theme($key, $raw) {
        $preset = self::preset_by_key($key);
        if (!$preset || !is_array($raw)) {
            return new WP_Error('onidemde_theme', __('Invalid theme.', 'onidea-email-designer'));
        }
        $fields = self::theme_fields();
        $candidate = array_merge(self::defaults(), $preset['settings'] ?? array(), array_intersect_key($raw, $fields));
        $clean = self::sanitize(array('settings'=>$candidate,'blocks'=>array(array('id'=>'theme-native','type'=>'native'))));
        if (is_wp_error($clean)) {
            return $clean;
        }
        $value = array('key'=>$key, 'settings'=>array_intersect_key($clean['settings'],$fields));
        update_option(self::THEME_OPTION, $value, false);
        $check = self::theme();
        return $check['key'] === $key && $check['settings'] == $value['settings'] ? $check : new WP_Error('onidemde_theme_save', __('Unable to save the store theme.', 'onidea-email-designer'));
    }

    public static function set_inheritance($id, $inherit) {
        $models = self::all();
        if (!isset($models[$id]) || !is_array($models[$id])) {
            return $inherit ? array('model'=>null) : new WP_Error('onidemde_draft', __('This email has no individual draft.', 'onidea-email-designer'));
        }
        $models[$id]['use_global'] = (bool) $inherit;
        update_option(self::OPTION, $models, false);
        $fresh = self::all();
        return isset($fresh[$id]) && $fresh[$id] === $models[$id] ? array('model'=>$fresh[$id]) : new WP_Error('onidemde_inherit_save', __('Unable to save the template source.', 'onidea-email-designer'));
    }

    public static function sample($id, $email = array(), $context = null) {
        $context = is_array($context) ? $context : ONIDEMDE_Contexts::for_email($id, $email);
        $kind = $context['order'] ? 'order' : ($context['family']==='account' ? 'account' : 'generic');
        // The renderer substitutes illustrative data only when its semantic profile allows the variable.
        $allowed = $context['variables'];
        $values = array(
            'customer_email' => 'maria@example.invalid', 'order_status' => ($context['status'] ?: 'A consultar') . ' · exemplo',
            'payment_method' => 'Pix (exemplo)', 'order_url' => 'https://example.invalid/pedido/1024',
            'payment_due_days' => '1', 'payment_due_date' => wp_date('d/m/Y', time()+86400),
            'payment_url' => 'https://example.invalid/pagamento/1024',
            'shipping_carrier' => 'Transportadora Exemplo', 'shipping_method' => 'Entrega padrão',
            'tracking_code' => 'EXEMPLO-1024', 'tracking_url' => 'https://example.invalid/rastreio/EXEMPLO-1024',
            'delivery_estimate' => 'Até 5 dias úteis (exemplo)', 'delivery_business_days' => '5',
            'delivery_estimated_date' => wp_date('d/m/Y', time()+7*86400), 'dispatch_business_days' => '2',
            'delivery_installment' => '2', 'delivery_total' => '6', 'shipping_city' => 'Cidade Exemplo', 'shipping_state' => 'UF', 'website_url' => home_url('/')
        );
        $message = $kind === 'order' ? 'Conteúdo original do WooCommerce · dados do pedido de exemplo.' : ($kind === 'account' ? ($id==='customer_reset_password' ? 'Foi solicitada uma redefinição de senha. As instruções e o link seguro originais são preservados nos envios compatíveis.' : 'Informações originais da conta de exemplo. O conteúdo original é preservado nos envios compatíveis.') : 'Conteúdo ilustrativo da notificação registrada. O conteúdo original da extensão será preservado em uma futura integração.');
        return array('kind'=>$kind,'message'=>$message,'customer'=>'Maria Oliveira','first'=>'Maria','order'=>'1024','total'=>'R$ 164,90','date'=>wp_date('d/m/Y'),
            'vars'=>array_intersect_key($values,array_flip($allowed)), 'allowed'=>$allowed, 'context'=>$context);
    }
}
