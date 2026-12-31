<?php
defined('ABSPATH') || exit;

/**
 * Compatibility gate for the optional live integration and local synthetic input checks.
 * No network, credentials, order access, mail sending or persistent writes.
 */
final class ONIDEMDE_Security {
    public static function requirements() {
        $wp = (string) get_bloginfo('version');
        $woo = defined('WC_VERSION') ? (string) WC_VERSION : '';
        return array(
            'wordpress' => version_compare($wp, '6.2', '>='),
            'woocommerce' => $woo !== '' && version_compare($woo, '8.0', '>='),
            'php' => version_compare(PHP_VERSION, '7.4', '>='),
            'dom' => class_exists('DOMDocument') && class_exists('DOMXPath') && function_exists('libxml_use_internal_errors'),
        );
    }

    public static function ready() {
        return !in_array(false, self::requirements(), true);
    }

    private static function check($callback) {
        try {
            return (bool) call_user_func($callback);
        } catch (Throwable $e) {
            // Do not expose exception details or configuration.
            return false;
        }
    }

    public static function self_tests() {
        $native = array('id'=>'check-native', 'type'=>'native');
        return array(
            'required_native' => self::check(static function () {
                return is_wp_error(ONIDEMDE_Models::sanitize(array('settings'=>array(), 'blocks'=>array())));
            }),
            'unique_native' => self::check(static function () use ($native) {
                $clean = ONIDEMDE_Models::sanitize(array('settings'=>array(), 'blocks'=>array($native, $native)));
                return !is_wp_error($clean) && count($clean['blocks']) === 1 && $clean['blocks'][0]['type'] === 'native';
            }),
            'active_html' => self::check(static function () {
                $dirty = '<p style="color:#123456">Texto de teste</p><script>alert(1)</script><iframe src="https://example.invalid/"></iframe><img src="https://example.invalid/image.png" onerror="alert(1)"><a href="javascript:alert(1)">Link</a>';
                $clean = ONIDEMDE_Models::sanitize_html($dirty);
                return strpos($clean, 'Texto de teste') !== false && !preg_match('/<\s*(script|iframe)|\bonerror\s*=|javascript\s*:/i', $clean);
            }),
            'safe_urls' => self::check(static function () use ($native) {
                $clean = ONIDEMDE_Models::sanitize(array('settings'=>array('logo'=>'javascript:alert(1)'), 'blocks'=>array($native,
                    array('id'=>'check-image','type'=>'image','image'=>'https://test-user:synthetic-value@example.invalid/image.png'),
                    array('id'=>'check-button','type'=>'button','url'=>'https://example.invalid/ok'),
                    array('id'=>'check-button-2','type'=>'button','url'=>'data:text/html,test'),
                )));
                return !is_wp_error($clean) && $clean['settings']['logo'] === '' && $clean['blocks'][1]['image'] === '' && $clean['blocks'][2]['url'] === 'https://example.invalid/ok' && $clean['blocks'][3]['url'] === '';
            }),
            'numeric_bounds' => self::check(static function () use ($native) {
                $clean = ONIDEMDE_Models::sanitize(array('settings'=>array('width'=>array('bad'),'radius'=>999), 'blocks'=>array($native, array('id'=>'check-text','type'=>'text','size'=>-99,'pad'=>999,'image_width'=>array('bad')))));
                return !is_wp_error($clean) && $clean['settings']['width'] === 600 && $clean['settings']['radius'] === 48 && $clean['blocks'][1]['size'] === 10 && $clean['blocks'][1]['pad'] === 60 && $clean['blocks'][1]['image_width'] === 0;
            }),
            'text_escape' => self::check(static function () use ($native) {
                $clean = ONIDEMDE_Models::sanitize(array('settings'=>array(), 'blocks'=>array($native, array('id'=>'check-text','type'=>'text','text'=>'{{customer_first_name}}'))));
                if (is_wp_error($clean)) {
                    return false;
                }
                $sample = ONIDEMDE_Models::sample('customer_processing_order', array('customer'=>true));
                $sample['first'] = '<img src=x onerror=alert(1)>';
                $html = ONIDEMDE_Renderer::render($clean, $sample);
                return strpos($html, '&lt;img') !== false && strpos($html, '<img src=x onerror=') === false;
            }),
        );
    }
}
