<?php
defined('ABSPATH') || exit;

/**
 * Migrate settings from versions through 1.1.1 to uniquely prefixed options.
 * Never overwrite a new option or delete the legacy backup. Options are per site.
 */
final class ONIDEMDE_Storage {
    const MIGRATED = 'onidemde_storage_migrated_v1';
    const LEGACY_OPTIONS = array(
        'onidemde_models_v1' => 'oed_models_v1',
        'onidemde_theme_v1' => 'oed_theme_v1',
        'onidemde_context_profiles_v1' => 'oed_context_profiles_v1',
        'onidemde_live_v1' => 'oed_live_v1',
    );

    public static function migrate() {
        if (get_option(self::MIGRATED, false)) {
            return;
        }
        $complete = true;
        foreach (self::LEGACY_OPTIONS as $current => $legacy) {
            if (null !== get_option($current, null)) {
                continue;
            }
            $value = get_option($legacy, null);
            if (null === $value) {
                continue;
            }
            if (!is_array($value)) {
                // Invalid legacy values are never copied or interpreted as models.
                continue;
            }
            // Use add_option() rather than update_option() to keep existing settings.
            if (!add_option($current, $value, '', false) && null === get_option($current, null)) {
                $complete = false;
            }
        }
        if ($complete) {
            add_option(self::MIGRATED, 1, '', false);
        }
    }

    public static function get($key, $default = array()) {
        $value = get_option($key, null);
        if (null !== $value) {
            return $value;
        }
        // Preserve read access even if a database write during migration failed.
        // Do not resurrect deleted/reset settings after the migration completed.
        if (!get_option(self::MIGRATED, false) && isset(self::LEGACY_OPTIONS[$key])) {
            $legacy = get_option(self::LEGACY_OPTIONS[$key], null);
            if (is_array($legacy)) {
                return $legacy;
            }
        }
        return $default;
    }
}
