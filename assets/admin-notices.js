/* Preserve native TGM Plugin Activation notices in a collapsed, accessible section. */
(function () {
  'use strict';

  function start() {
    if (!document.body.classList.contains('onidemde-admin-page')) return;
    const app = document.getElementById('onidemde-app');
    if (!app || !app.parentNode) return;

    const sectionId = 'onidemde-theme-update-notices';
    const noticeId = 'setting-error-tgmpa';

    function reconcile() {
      const notice = document.getElementById(noticeId);
      let section = document.getElementById(sectionId);
      if (!notice) {
        if (section) section.remove();
        return;
      }

      if (!section) {
        section = document.createElement('details');
        section.id = sectionId;
        const summary = document.createElement('summary');
        summary.textContent = (window.ONIDEMDEAdminNotices || {}).label || 'Updates';
        section.appendChild(summary);
        app.parentNode.insertBefore(section, app);
      }

      // Move, not clone: preserve native dismissal, event handlers and update links.
      // WP may relocate notices on ready; a later insertion is handled the same way.
      if (notice.parentNode !== section) {
        section.open = false;
        section.appendChild(notice);
      }
    }

    reconcile();
    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(reconcile);
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}());
