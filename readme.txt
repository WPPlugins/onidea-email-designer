=== Onidea Email Designer ===
Contributors: agenciaonidea
Tags: woocommerce, email customizer, email templates, drag and drop, transactional email
Requires at least: 6.2
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.1.3
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Design WooCommerce order emails with a visual editor, 19 original templates, shared branding and controlled publication.

== Description ==

Onidea Email Designer is a visual email designer for WooCommerce. Create a store-wide identity, choose from 19 original templates and customize individual notifications without editing WooCommerce template files.

= Features =

* Drag-and-drop editor with desktop and mobile previews.
* Logos, images, text, buttons, colors, gradients, spacing, typography and HTML blocks.
* Shared store themes and independent per-notification drafts.
* Context-aware variables, local WordPress media and test emails with example data.
* Individual or bulk publication of supported HTML order notifications.
* Optional matching colors for recognized WooCommerce headings and order tables.
* Local compatibility, model validation and diagnostic reporting.

= Supported transactional emails =

This version supports publishing HTML layouts for up to 13 standard WooCommerce notifications, when registered, enabled and configured as HTML:

* New order (administrator).
* Cancelled order (administrator and customer).
* Failed order (administrator and customer).
* Order on hold, processing order and completed order (customer).
* Refunded order (full or partial), order details/invoice and customer note.
* Password reset and new account.

For account notifications, only safe user identity fields are used in the layout. Original security links and messages stay in the native WooCommerce content. Unsupported order or user objects, unavailable variables and unrecognized templates retain the original message. Refund totals and payment instructions are not recalculated or replaced.

Other registered notifications can be edited or previewed, but retain their native delivery. Tracking and timeline blocks are illustrative and are not inserted into actual emails. Unsupported email formats, unavailable variables and incompatible HTML retain the original WooCommerce message.

The native subject, heading, dynamic order content, footer, links, recipients and sending mechanism are retained. The optional color matching feature adjusts recognized native body styles without translating the original text. Review WooCommerce email settings for subjects, headings, language and recipients.

All included functionality is available without a commercial license, account or external activation.

= Source code and build instructions =

The complete, editable source code is included in this plugin ZIP. The following files are the original human-readable sources and are loaded directly by WordPress:

* assets/admin.js — visual editor, HTML previews, template and publication controls, and administrative AJAX requests.
* assets/admin-notices.js — integration with native WordPress administrative notices.
* assets/admin.css — administrative interface styles, including responsive rules.
* assets/presets.json, assets/presets-atelier.json and assets/presets-premium.json — editable template definitions.
* onidea-email-designer.php and includes/ — PHP entry point, rendering, settings, publication and security logic.

There is no compiled or minified counterpart, JavaScript or CSS bundle, source map, transpilation step, or external build service. No npm, webpack or Composer build is required. Edit the files in place and reload the WordPress administration page. To distribute a modified edition, ZIP the onidea-email-designer directory containing these files and the local assets. The plugin uses the platform-provided WordPress scripts and styles (including jQuery, wp-i18n, media and Dashicons) and WooCommerce APIs; no third-party JavaScript or CSS library is bundled. See LICENSE.txt and CREDITS.txt.

== Installation ==

1. Install and activate WooCommerce 8.0 or later. For published HTML layouts, PHP DOM/libxml is required.
2. Install and activate Onidea Email Designer.
3. Open Email Designer in the WordPress administration menu.
4. Configure the store identity in Themes and templates, or save an individual notification draft.
5. Preview the model, send a test email to your own address and run Diagnostics.
6. Publish the compatible models individually or in bulk. Enable the integration after validating representative order emails on a staging site.

New installations start with the integration disabled. Updates preserve saved drafts and published snapshots. Version 1.1.2 copies legacy settings to uniquely prefixed options without deleting the old backup; back up your database before updating. Disable the integration at any time to restore native WooCommerce emails without deleting your designs.

== Frequently Asked Questions ==

= Does editing a model immediately change my emails? =

No. Saving a draft and publishing a template are independent. Only compatible, published templates are used when the integration is enabled. Publishing does not send email.

= Which notifications receive custom layouts? =

The standard order and account notifications listed above are eligible when configured as HTML. Other notifications and incompatible messages retain native WooCommerce delivery.

= Does the plugin send emails through an external service? =

No. Test email uses WordPress mail, and transactional delivery uses the existing WooCommerce mail workflow. The plugin does not configure or replace SMTP.

= Can it guarantee inbox placement? =

No. Delivery depends on sender authentication, mail infrastructure, reputation, content and recipient systems.

= Does the plugin translate WooCommerce emails? =

No. The plugin uses the WordPress translation system and language packs. Brazilian Portuguese interface defaults and existing template content are preserved where already present; some editorial labels and template content remain in Portuguese. Translated system messages depend on the installed language pack. WooCommerce and extensions control their own native text. Use the store's language and applicable translation catalogs.

= What happens if I deactivate or delete the plugin? =

Deactivation restores the native WooCommerce workflow. Saved settings, drafts and publication snapshots are retained, including when the plugin is deleted, so a reinstall does not silently discard designs. Review the integration status before reinstalling on a live store.

= What does Diagnostics verify? =

It runs local compatibility checks and synthetic HTML/model tests, without using actual orders or sending messages. It does not certify delivery, third-party compatibility or the result of the official Plugin Check.

= What data does the plugin store? =

Store identity, templates, drafts, profiles, published snapshots and temporary layout outcome codes with aggregate missing-link counts are stored in WordPress. Diagnostic outcomes expire after seven days and do not store order IDs, recipient addresses or message content. The plugin does not transmit telemetry or make commercial licensing requests. Images and links configured by the store owner may point to external resources that an email client can request when displaying a message.

= Where can I find support and documentation? =

See LEIA-ME.txt in the plugin, or visit [Onidea Software Solutions](https://www.onidea.com.br/). No promotional link is inserted into customer emails.

== Changelog ==

= 1.1.3 =
* Reorganized the original administrative JavaScript and CSS for human readability without a compilation or minification step.
* Documented the complete editable source files and direct-load development workflow.
* Preserved email rendering, publication rules, stored settings and original template assets.

= 1.1.2 =
* Adopted a unique prefix for PHP declarations, administrative actions, script handles and stored settings; existing options are migrated without overwriting newer data.
* Corrected gettext domains and translation comments; translations are distributed through the WordPress language-pack system.
* Preserved native administrative notices above the editor, including a bounded warning if JavaScript is unavailable.
* Updated local package diagnostics for WordPress translation support.

= 1.1.1 =
* Prevented oversized TGM Plugin Activation notices from obstructing the editor. The original notice remains accessible in a collapsed Updates section, including notices relocated or inserted after page load. Other admin pages and transactional email generation are unchanged.

= 1.1.0 =
* Expanded controlled publication to standard order, refund, account, payment and customer note notification types.
* Added isolated account context and local simulations for full/partial refunds and protected account/payment links.
* Made the editor accessible directly from every registered notification on the Publication screen.
* Preserved the previous notice compatibility fix and existing publications.

= 1.0.1 =
* Fixed oversized TGM Plugin Activation notices on the Email Designer administration screen without hiding the warning or changing email delivery.

= 1.0.0 =
* Initial public edition.
* Visual email editor with 19 original templates, shared branding and individual drafts.
* Controlled publication for four standard WooCommerce HTML order notifications.
* Bulk publication, optional native color matching, original-message fallback and local diagnostics.
* No commercial activation required.
