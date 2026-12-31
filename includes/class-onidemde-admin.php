<?php
defined('ABSPATH') || exit;

final class ONIDEMDE_Admin {
    private static $hook = '';

    public static function init() {
        add_action('admin_init', array(__CLASS__, 'privacy_policy'));
        add_action('admin_menu', array(__CLASS__, 'menu'), 58);
        add_filter('admin_body_class', array(__CLASS__, 'body_class'));
        add_action('admin_enqueue_scripts', array(__CLASS__, 'assets'));
        add_action('wp_ajax_onidemde_health', array(__CLASS__, 'health'));
        add_action('wp_ajax_onidemde_preflight', array(__CLASS__, 'preflight'));
        add_action('wp_ajax_onidemde_publish', array(__CLASS__, 'publish'));
        add_action('wp_ajax_onidemde_publish_batch', array(__CLASS__, 'publish_batch'));
        add_action('wp_ajax_onidemde_unpublish', array(__CLASS__, 'unpublish'));
        add_action('wp_ajax_onidemde_set_live', array(__CLASS__, 'set_live'));
        add_action('wp_ajax_onidemde_save', array(__CLASS__, 'save'));
        add_action('wp_ajax_onidemde_save_theme', array(__CLASS__, 'save_theme'));
        add_action('wp_ajax_onidemde_set_inheritance', array(__CLASS__, 'inheritance'));
        add_action('wp_ajax_onidemde_set_context', array(__CLASS__, 'set_context'));
        add_action('wp_ajax_onidemde_preview', array(__CLASS__, 'preview'));
        add_action('wp_ajax_onidemde_send_test', array(__CLASS__, 'send_test'));
        add_filter('plugin_action_links_' . plugin_basename(ONIDEMDE_FILE), array(__CLASS__, 'links'));
    }

    public static function privacy_policy() {
        if (function_exists('wp_add_privacy_policy_content')) {
            wp_add_privacy_policy_content('Onidea Email Designer', wpautop(esc_html__('Onidea Email Designer stores branding settings, email templates, drafts, editorial profiles and published snapshots locally. When optional integration is enabled, order data is used to assemble the notification without storing an extra copy of the order. Temporary diagnostics record only the last layout outcome by notification type, its date and aggregate counts of links not preserved, for up to seven days. Tests use an administrator-provided address and sample content. Email transport and third-party services may apply their own retention policies. Images and links configured by the store owner may point to external services and be requested by email clients. This edition does not send telemetry or validate licenses.', 'onidea-email-designer')));
        }
    }

    public static function menu() {
        self::$hook = add_menu_page(
            __('Onidea Email Designer', 'onidea-email-designer'),
            __('Email Designer', 'onidea-email-designer'),
            'manage_woocommerce', 'onidea-email-designer', array(__CLASS__, 'page'),
            'dashicons-email-alt2', 57
        );
        add_submenu_page('woocommerce', __('Email Designer', 'onidea-email-designer'), __('Email Designer', 'onidea-email-designer'), 'manage_woocommerce', 'onidea-email-designer', array(__CLASS__, 'page'));
    }

    public static function body_class($classes) {
        // WordPress supplies the resolved screen; do not inspect untrusted URL fields.
        $screen = get_current_screen();
        if ($screen && ($screen->id === self::$hook || $screen->id === 'woocommerce_page_onidea-email-designer')) {
            return $classes . ' onidemde-admin-page';
        }
        return $classes;
    }

    public static function links($links) {
        if (current_user_can('manage_woocommerce')) {
            array_unshift($links, '<a href="' . esc_url(admin_url('admin.php?page=onidea-email-designer')) . '">' . esc_html__('Open editor', 'onidea-email-designer') . '</a>');
        }
        return $links;
    }

    public static function assets($hook) {
        if (!current_user_can('manage_woocommerce') || ($hook !== self::$hook && $hook !== 'woocommerce_page_onidea-email-designer')) {
            return;
        }
        $emails = ONIDEMDE_Models::emails();
        $samples = array();
        $contexts = array();
        foreach ($emails as $id => $email) {
            $contexts[$id] = ONIDEMDE_Contexts::for_email($id, $email);
            $samples[$id] = ONIDEMDE_Models::sample($id, $email, $contexts[$id]);
        }
        $types = array('logo', 'heading', 'text', 'native', 'image', 'button', 'divider', 'space', 'footer', 'support', 'html', 'timeline', 'tracking', 'social', 'store_footer');
        $defaults = array();
        foreach ($types as $type) {
            $defaults[$type] = ONIDEMDE_Models::block_defaults($type);
        }
        wp_enqueue_style('onidemde-admin', ONIDEMDE_URL . 'assets/admin.css', array('dashicons'), ONIDEMDE_VERSION);
        // This guard is emitted in the current admin response, not an old cached stylesheet.
        // Third-party TGMPA notices remain accessible, but cannot obscure this editor.
        wp_add_inline_style('onidemde-admin', '
body.onidemde-admin-page #setting-error-tgmpa {
    position:relative!important; float:none!important; box-sizing:border-box;
    height:auto!important; min-height:0!important; max-height:12rem!important;
    max-width:100%!important; overflow:auto!important;
}
body.onidemde-admin-page #onidemde-theme-update-notices:not([open]) #setting-error-tgmpa {
    display:none!important;
}
body.onidemde-admin-page #onidemde-theme-update-notices {
    display:block!important; position:static!important; float:none!important;
    box-sizing:border-box; height:auto!important; min-height:0!important;
    max-width:100%; margin:8px 0 12px; padding:0; background:transparent;
}
body.onidemde-admin-page #onidemde-theme-update-notices > summary {
    display:list-item!important; position:static!important; cursor:pointer;
    width:fit-content; max-width:100%; padding:6px 10px;
    color:#2271b1; font-size:13px; line-height:1.5;
}
body.onidemde-admin-page #onidemde-theme-update-notices[open] #setting-error-tgmpa {
    display:block!important; position:relative!important; float:none!important;
    box-sizing:border-box; height:auto!important; min-height:0!important;
    max-height:12rem!important; max-width:100%; overflow:auto!important;
    margin:4px 0 8px!important; padding:8px 34px 8px 12px!important;
}
body.onidemde-admin-page #onidemde-theme-update-notices[open] #setting-error-tgmpa > p,
body.onidemde-admin-page #onidemde-theme-update-notices[open] #setting-error-tgmpa > p > strong {
    display:block!important; position:static!important; height:auto!important;
    min-height:0!important; white-space:normal!important; overflow-wrap:anywhere;
}
body.onidemde-admin-page #onidemde-theme-update-notices[open] #setting-error-tgmpa > p a {
    display:inline!important; height:auto!important; min-height:0!important;
    white-space:normal!important; overflow-wrap:anywhere;
}
body.onidemde-admin-page #onidemde-theme-update-notices[open] #setting-error-tgmpa img,
body.onidemde-admin-page #onidemde-theme-update-notices[open] #setting-error-tgmpa svg {
    max-width:100%!important; max-height:2em!important; object-fit:contain;
}');
        wp_enqueue_script('onidemde-admin-notices', ONIDEMDE_URL . 'assets/admin-notices.js', array(), ONIDEMDE_VERSION, true);
        wp_localize_script('onidemde-admin-notices', 'ONIDEMDEAdminNotices', array('label' => __('Updates', 'onidea-email-designer')));
        wp_enqueue_media();
        wp_enqueue_script('onidemde-admin', ONIDEMDE_URL . 'assets/admin.js', array('jquery', 'wp-i18n'), ONIDEMDE_VERSION, true);
        wp_set_script_translations('onidemde-admin', 'onidea-email-designer');
        $user = wp_get_current_user();
        $config = array(
            'ajax' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('onidemde_admin'),
            'emails' => (object) $emails,
            'samples' => (object) $samples,
            'contexts' => (object) $contexts,
            'profiles' => ONIDEMDE_Contexts::profile_choices(),
            'theme' => ONIDEMDE_Models::theme(),
            'models' => (object) array_intersect_key(ONIDEMDE_Models::all(), $emails),
            'presets' => ONIDEMDE_Models::presets(),
            'defaults' => ONIDEMDE_Models::defaults(),
            'blockDefaults' => $defaults,
            'variables' => ONIDEMDE_Models::variables(),
            'testRecipient' => $user->user_email,
            'website' => home_url('/'),
            'wooSettings' => admin_url('admin.php?page=wc-settings&tab=email'),
            'languageSettings' => current_user_can('manage_options') ? admin_url('options-general.php') : '',
            'version' => ONIDEMDE_VERSION,
            'releaseLabel' => ONIDEMDE_RELEASE_LABEL,
            'brandIcon' => ONIDEMDE_URL . 'assets/onidea-icon.png',
            'authorWebsite' => 'https://www.onidea.com.br/',
            'locale' => determine_locale(),
            'live' => ONIDEMDE_Live::status(),
            'available' => !empty($emails),
            'maxBlocks' => ONIDEMDE_Models::MAX_BLOCKS,
        );
        wp_add_inline_script('onidemde-admin', 'window.ONIDEMDEConfig = ' . wp_json_encode($config, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) . ';', 'before');
    }

    public static function page() {
        if (!current_user_can('manage_woocommerce')) {
            wp_die(esc_html__('Access denied.', 'onidea-email-designer'));
        }
        echo '<div class="wrap onidemde-wrap"><h1 class="screen-reader-text">Onidea Email Designer</h1><hr class="wp-header-end"><div id="onidemde-app"><div class="onidemde-loading"><span class="spinner is-active"></span> ' . esc_html__('Loading Onidea Email Designer…', 'onidea-email-designer') . '</div></div><noscript><p>' . esc_html__('Enable JavaScript to use the visual editor.', 'onidea-email-designer') . '</p></noscript></div>';
    }

    /**
     * Single entry point for all authenticated administrative POST fields.
     * Nonce and capability validation happen in this scope before other input.
     * Only the fields required by the selected endpoint are accepted.
     */
    private static function read_fields($fields = array()) {
        if (!current_user_can('manage_woocommerce')) {
            wp_send_json_error(array('message' => __('Access denied.', 'onidea-email-designer')), 403);
        }
        if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
            wp_send_json_error(array('message' => __('Request method not allowed.', 'onidea-email-designer')), 405);
        }
        $nonce = isset($_POST['nonce']) && is_string($_POST['nonce']) ? sanitize_text_field(wp_unslash($_POST['nonce'])) : '';
        if (!$nonce || !wp_verify_nonce($nonce, 'onidemde_admin')) {
            wp_send_json_error(array('message' => __('Session expired. Reload the page.', 'onidea-email-designer')), 403);
        }

        $input = array();
        foreach ($fields as $key) {
            if (in_array($key, array('email_id', 'theme_key', 'profile'), true)) {
                $input[$key] = isset($_POST[$key]) && is_string($_POST[$key]) ? sanitize_key(wp_unslash($_POST[$key])) : '';
                continue;
            }
            if ($key === 'recipient') {
                $input[$key] = isset($_POST['recipient']) && is_string($_POST['recipient']) ? sanitize_email(wp_unslash($_POST['recipient'])) : '';
                continue;
            }
            if ($key === 'enabled' || $key === 'inherit') {
                // Validate the exact wire value before converting to a boolean.
                $value = isset($_POST[$key]) && is_string($_POST[$key]) ? filter_var(wp_unslash($_POST[$key]), FILTER_VALIDATE_REGEXP, array('options' => array('regexp' => '/\A[01]\z/'))) : false;
                if ($value === false) {
                    wp_send_json_error(array('message' => __('Invalid state. Reload the page and try again.', 'onidea-email-designer')), 400);
                }
                $input[$key] = $value === '1';
                continue;
            }
            if ($key === 'batch_models') {
                // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- Bounded JSON transport; each decoded model and expected publication timestamp is validated before use.
                $json = isset($_POST['batch_models']) && is_string($_POST['batch_models']) ? wp_unslash($_POST['batch_models']) : '';
                if (strlen($json) > 252000 * count(ONIDEMDE_Live::ELIGIBLE)) {
                    wp_send_json_error(array('message' => __('Batch exceeds the allowed size.', 'onidea-email-designer')), 413);
                }
                $decoded = json_decode($json, true, 64);
                if (json_last_error() !== JSON_ERROR_NONE || !is_array($decoded) || !$decoded || count($decoded) > count(ONIDEMDE_Live::ELIGIBLE)) {
                    wp_send_json_error(array('message' => __('Invalid publication batch.', 'onidea-email-designer')), 400);
                }
                $batch = array();
                foreach ($decoded as $id => $entry) {
                    if (!is_string($id) || !in_array($id, ONIDEMDE_Live::ELIGIBLE, true) || !is_array($entry) || !isset($entry['expected_at'], $entry['model']) || !is_int($entry['expected_at']) || $entry['expected_at'] < 0) {
                        wp_send_json_error(array('message' => __('Invalid publication batch.', 'onidea-email-designer')), 400);
                    }
                    if (strlen(wp_json_encode($entry['model'])) > 250000) {
                        wp_send_json_error(array('message' => __('Template exceeds the allowed size.', 'onidea-email-designer')), 413);
                    }
                    $clean = ONIDEMDE_Models::sanitize($entry['model']);
                    if (is_wp_error($clean)) {
                        wp_send_json_error(array('message' => $clean->get_error_message()), 400);
                    }
                    $batch[$id] = array('model'=>$clean, 'expected_at'=>$entry['expected_at']);
                }
                $input[$key] = $batch;
                continue;
            }
            if ($key === 'model' || $key === 'theme_settings') {
                // Raw JSON must retain quotes, inline HTML and percent-encoded URLs.
                // It is size/depth bounded and decoded here; only individual typed,
                // sanitized fields are passed to persistence/rendering below.
                // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- JSON transport is decoded before ONIDEMDE_Models sanitizes its schema; stripping HTML from the serialized JSON corrupts legitimate blocks.
                $json = isset($_POST[$key]) && is_string($_POST[$key]) ? wp_unslash($_POST[$key]) : '';
                $is_model = $key === 'model';
                if (strlen($json) > ($is_model ? 250000 : 20000)) {
                    $message = $is_model ? __('Template exceeds the allowed size.', 'onidea-email-designer') : __('Theme configuration is too large.', 'onidea-email-designer');
                    wp_send_json_error(array('message' => $message), 413);
                }
                $decoded = json_decode($json, true, 64);
                if (json_last_error() !== JSON_ERROR_NONE || !is_array($decoded)) {
                    $message = $is_model ? __('Invalid template.', 'onidea-email-designer') : __('Invalid theme.', 'onidea-email-designer');
                    wp_send_json_error(array('message' => $message), 400);
                }
                if ($is_model) {
                    $decoded = ONIDEMDE_Models::sanitize($decoded);
                    if (is_wp_error($decoded)) {
                        wp_send_json_error(array('message' => $decoded->get_error_message()), 400);
                    }
                }
                // save_theme() allowlists and sanitizes theme fields via the
                // same model sanitizer before any storage or output.
                $input[$key] = $decoded;
            }
        }
        return $input;
    }

    private static function request($with_model = true, $extra_fields = array()) {
        $fields = array_merge(array('email_id'), $with_model ? array('model') : array(), $extra_fields);
        $input = self::read_fields($fields);
        $id = $input['email_id'];
        $emails = ONIDEMDE_Models::emails();
        if (!isset($emails[$id])) {
            wp_send_json_error(array('message' => __('Email type unavailable.', 'onidea-email-designer')), 400);
        }
        return array($id, $input['model'] ?? null, $emails[$id], $input);
    }

    private static function live_response($result, $message) {
        if (is_wp_error($result)) {
            wp_send_json_error(array('message' => $result->get_error_message()), 400);
        }
        wp_send_json_success(array('live' => ONIDEMDE_Live::status(), 'message' => $message));
    }

    public static function health() {
        self::read_fields();
        wp_send_json_success(array('report' => ONIDEMDE_Health::report(), 'message' => __('Local checks completed. No email was sent.', 'onidea-email-designer')));
    }

    public static function preflight() {
        list($id, $model) = self::request();
        wp_send_json_success(array('preflight' => ONIDEMDE_Live::preflight($id, $model)));
    }

    public static function publish() {
        list($id, $model) = self::request();
        self::live_response(ONIDEMDE_Live::publish($id, $model), __('Template published. No message was sent.', 'onidea-email-designer'));
    }

    public static function publish_batch() {
        $input = self::read_fields(array('batch_models'));
        self::live_response(ONIDEMDE_Live::publish_batch($input['batch_models']), __('Selected templates published. No email was sent. Drafts and integration status were preserved.', 'onidea-email-designer'));
    }

    public static function unpublish() {
        list($id) = self::request(false);
        self::live_response(ONIDEMDE_Live::unpublish($id), __('Publication withdrawn. Draft preserved.', 'onidea-email-designer'));
    }

    public static function set_live() {
        $input = self::read_fields(array('enabled'));
        $enabled = $input['enabled'];
        self::live_response(ONIDEMDE_Live::set_enabled($enabled), $enabled ? __('Email integration enabled.', 'onidea-email-designer') : __('Integration disabled. Native emails restored.', 'onidea-email-designer'));
    }

    public static function save() {
        list($id, $model) = self::request();
        $result = ONIDEMDE_Models::save($id, $model);
        if (is_wp_error($result)) {
            wp_send_json_error(array('message' => $result->get_error_message()), 500);
        }
        wp_send_json_success(array('model' => $result, 'message' => __('Template saved as a draft.', 'onidea-email-designer')));
    }

    public static function save_theme() {
        $input = self::read_fields(array('theme_key', 'theme_settings'));
        $saved = ONIDEMDE_Models::save_theme($input['theme_key'], $input['theme_settings']);
        if (is_wp_error($saved)) {
            wp_send_json_error(array('message'=>$saved->get_error_message()), 400);
        }
        wp_send_json_success(array('theme'=>$saved,'message'=>__('Default theme updated. Individual drafts were preserved.', 'onidea-email-designer')));
    }

    public static function inheritance() {
        list($id, , , $input) = self::request(false, array('inherit'));
        $inherit = $input['inherit'];
        $result = ONIDEMDE_Models::set_inheritance($id, $inherit);
        if (is_wp_error($result)) {
            wp_send_json_error(array('message'=>$result->get_error_message()), 400);
        }
        wp_send_json_success(array_merge($result, array('message'=>$inherit ? __('Store theme applied. The previous draft was preserved.', 'onidea-email-designer') : __('Individual draft restored.', 'onidea-email-designer'))));
    }

    public static function set_context() {
        list($id, , $email, $input) = self::request(false, array('profile'));
        $profile = $input['profile'];
        $result = ONIDEMDE_Contexts::set_profile($id, $profile);
        if (is_wp_error($result)) {
            wp_send_json_error(array('message'=>$result->get_error_message()), 400);
        }
        $context = ONIDEMDE_Contexts::for_email($id, $email);
        wp_send_json_success(array('context'=>$context,'sample'=>ONIDEMDE_Models::sample($id,$email,$context),'message'=>__('Editorial profile updated. No trigger was changed.', 'onidea-email-designer')));
    }

    public static function preview() {
        list($id, $model, $email) = self::request();
        wp_send_json_success(array('html' => ONIDEMDE_Renderer::render($model, ONIDEMDE_Models::sample($id, $email))));
    }

    public static function send_test() {
        list($id, $model, $email, $input) = self::request(true, array('recipient'));
        $recipient = $input['recipient'];
        if (!is_email($recipient)) {
            wp_send_json_error(array('message' => __('Enter a valid email address.', 'onidea-email-designer')), 400);
        }
        // Prevent using the preview endpoint as a bulk mailer.
        $key = 'onidemde_test_' . get_current_user_id();
        if (get_transient($key) || get_transient('oed_test_' . get_current_user_id())) {
            wp_send_json_error(array('message' => __('Wait 30 seconds before sending another test.', 'onidea-email-designer')), 429);
        }
        set_transient($key, 1, 30);
        $sample = ONIDEMDE_Models::sample($id, $email);
        $subject = $model['settings']['subject'] ?: $email['title'];
        $subject = '[TESTE Onidea] ' . sanitize_text_field(ONIDEMDE_Renderer::tokens($subject, $sample, $model['settings']));
        $html = ONIDEMDE_Renderer::render($model, $sample);
        $sent = wp_mail($recipient, $subject, $html, array('Content-Type: text/html; charset=UTF-8'));
        if (!$sent) {
            wp_send_json_error(array('message' => __('WordPress did not accept the email. Check SMTP and email configuration.', 'onidea-email-designer')), 502);
        }
        wp_send_json_success(array('message' => __('Test submitted to the WordPress mail system. Check the inbox and spam folder; delivery is not guaranteed.', 'onidea-email-designer')));
    }
}
