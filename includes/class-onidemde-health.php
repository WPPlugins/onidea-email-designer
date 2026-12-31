<?php
defined('ABSPATH') || exit;

/**
 * On-demand local diagnostics. Results do not use customers, order IDs,
 * recipient addresses, actual messages, URLs or license/SMTP credentials.
 */
final class ONIDEMDE_Health {
    /**
     * Local package checks only. This is not the official WordPress Plugin Check.
     * No outbound requests, personal data, order access or writes.
     */
    private static function package_checks() {
        $readme = ONIDEMDE_PATH . 'readme.txt';
        $meta = is_readable($readme) ? get_file_data($readme, array('stable' => 'Stable tag')) : array();
        $headers = get_file_data(ONIDEMDE_FILE, array('domain' => 'Text Domain'));
        $presets = ONIDEMDE_Models::presets();
        $keys = array_column($presets, 'key');
        return array(
            'readme_version' => isset($meta['stable']) && $meta['stable'] === ONIDEMDE_VERSION,
            'license' => is_readable(ONIDEMDE_PATH . 'LICENSE.txt') && is_readable(ONIDEMDE_PATH . 'CREDITS.txt'),
            'templates' => count($keys) === 19 && count(array_unique($keys)) === 19,
            'translations' => isset($headers['domain']) && $headers['domain'] === 'onidea-email-designer'
                && function_exists('wp_set_script_translations'),
            'assets' => is_readable(ONIDEMDE_PATH . 'assets/onidea-icon.png')
                && is_readable(ONIDEMDE_PATH . 'assets/admin.js') && is_readable(ONIDEMDE_PATH . 'assets/admin.css')
                && is_readable(ONIDEMDE_PATH . 'assets/banners/delivery-banner.jpg')
                && is_readable(ONIDEMDE_PATH . 'assets/banners/editorial-banner.jpg')
                && is_readable(ONIDEMDE_PATH . 'assets/banners/maison-parcel.jpg'),
        );
    }

    public static function report() {
        $wp = (string) get_bloginfo('version');
        $woo = defined('WC_VERSION') ? (string) WC_VERSION : '';
        $requirements = ONIDEMDE_Security::requirements();
        $dom = $requirements['dom'];
        $status = ONIDEMDE_Live::status();
        $formats = array();
        $hpos = 'unknown';

        try {
            if (class_exists('Automattic\WooCommerce\Utilities\OrderUtil') && is_callable(array('Automattic\WooCommerce\Utilities\OrderUtil','custom_orders_table_usage_is_enabled'))) {
                $hpos = \Automattic\WooCommerce\Utilities\OrderUtil::custom_orders_table_usage_is_enabled() ? 'enabled' : 'disabled';
            }
        } catch (Throwable $e) {
            // An unknown storage mode is not a compatibility claim.
        }

        try {
            if (function_exists('WC') && WC()) {
                foreach (WC()->mailer()->get_emails() as $email) {
                    if (!is_object($email) || empty($email->id) || !in_array($email->id, ONIDEMDE_Live::ELIGIBLE, true)) {
                        continue;
                    }
                    $type = is_callable(array($email,'get_email_type')) ? $email->get_email_type() : '';
                    $formats[$email->id] = array(
                        'format' => in_array($type, array('html','plain','multipart'), true) ? $type : 'unknown',
                        'enabled' => is_callable(array($email,'is_enabled')) && $email->is_enabled(),
                    );
                }
            }
        } catch (Throwable $e) {
            // Do not disclose exception messages or configuration secrets.
        }

        $environment = function_exists('wp_get_environment_type') ? wp_get_environment_type() : 'unknown';
        if (!in_array($environment, array('local','development','staging','production'), true)) {
            $environment = 'unknown';
        }

        return array(
            'version'=>ONIDEMDE_VERSION, 'at'=>time(),
            'environment'=>array(
                'wordpress'=>$wp, 'wordpress_ok'=>version_compare($wp,'6.2','>='),
                'woocommerce'=>$woo, 'woocommerce_ok'=>$woo !== '' && version_compare($woo,'8.0','>='),
                'php'=>PHP_VERSION, 'php_ok'=>version_compare(PHP_VERSION,'7.4','>='),
                'dom'=>$dom, 'hook'=>has_filter('woocommerce_mail_callback_params',array('ONIDEMDE_Live','filter_params')) !== false,
                'hpos'=>$hpos, 'type'=>$environment,
            ),
            'self_tests'=>ONIDEMDE_Live::self_tests(),
            'security'=>ONIDEMDE_Security::self_tests(),
            'package'=>self::package_checks(),
            'requirements'=>$requirements,
            'published'=>ONIDEMDE_Live::published_preflights(),
            'formats'=>(object) $formats,
            'live'=>$status,
        );
    }
}
