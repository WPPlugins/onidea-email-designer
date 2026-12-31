<?php
/**
 * Plugin Name: Onidea Email Designer
 * Description: Visual email designer for WooCommerce with templates, store themes and controlled publication of supported order notifications.
 * Version: 1.1.3
 * Author: Alan Valle - Onidea Software Solutions
 * Author URI: https://www.onidea.com.br/
 * Text Domain: onidea-email-designer
 * Requires at least: 6.2
 * Requires PHP: 7.4
 * Requires Plugins: woocommerce
 * WC requires at least: 8.0
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 */
defined('ABSPATH') || exit;
define('ONIDEMDE_VERSION', '1.1.3');
define('ONIDEMDE_RELEASE_LABEL', 'Free');
define('ONIDEMDE_FILE', __FILE__);
define('ONIDEMDE_PATH', plugin_dir_path(__FILE__));
define('ONIDEMDE_URL', plugin_dir_url(__FILE__));
require_once ONIDEMDE_PATH . 'includes/class-onidemde-storage.php';
require_once ONIDEMDE_PATH . 'includes/class-onidemde-contexts.php';
require_once ONIDEMDE_PATH . 'includes/class-onidemde-models.php';
require_once ONIDEMDE_PATH . 'includes/class-onidemde-renderer.php';
require_once ONIDEMDE_PATH . 'includes/class-onidemde-security.php';
require_once ONIDEMDE_PATH . 'includes/class-onidemde-live.php';
require_once ONIDEMDE_PATH . 'includes/class-onidemde-health.php';
require_once ONIDEMDE_PATH . 'includes/class-onidemde-admin.php';

add_action('before_woocommerce_init', static function () {
    if (class_exists('Automattic\\WooCommerce\\Utilities\\FeaturesUtil')) {
        \Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility('custom_order_tables', ONIDEMDE_FILE, true);
    }
});

add_action('plugins_loaded', static function () {
    ONIDEMDE_Storage::migrate();
    ONIDEMDE_Live::init();
    if (is_admin()) {
        ONIDEMDE_Admin::init();
    }
});
