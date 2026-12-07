/**
 * visitor-counter.js
 * ---------------------------------------------------------------------------
 * Displays and updates a browser-local visit counter beside the site brand.
 *
 * IMPORTANT ARCHITECTURAL NOTE:
 * localStorage provides a browser-specific demonstration counter only, not a
 * true global visitor count across different devices or users. Accurate global
 * counting requires a shared backend database or server-side analytics service.
 *
 * Behavior:
 * - Increments the stored count once per new browser visit/session (using
 *   sessionStorage to guard against re-incrementing on section navigation or
 *   in-session reloads).
 * - Gracefully handles environments where storage APIs are restricted.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'marie_curie_bio_visits';
  var SESSION_KEY = 'marie_curie_bio_session_active';

  function formatNumber(num) {
    try {
      return Number(num).toLocaleString();
    } catch (e) {
      return String(num);
    }
  }

  function updateVisitorCounter() {
    var countEl = document.getElementById('visitor-count');
    if (!countEl) return;

    try {
      if (typeof window.localStorage === 'undefined') {
        countEl.textContent = '1';
        return;
      }

      var rawCount = window.localStorage.getItem(STORAGE_KEY);
      var currentCount = parseInt(rawCount, 10);
      if (isNaN(currentCount) || currentCount < 0) {
        currentCount = 0;
      }

      var alreadyCountedThisSession = false;
      if (typeof window.sessionStorage !== 'undefined') {
        alreadyCountedThisSession = window.sessionStorage.getItem(SESSION_KEY) === 'true';
      }

      if (!alreadyCountedThisSession) {
        currentCount += 1;
        window.localStorage.setItem(STORAGE_KEY, String(currentCount));
        if (typeof window.sessionStorage !== 'undefined') {
          window.sessionStorage.setItem(SESSION_KEY, 'true');
        }
      }

      countEl.textContent = formatNumber(currentCount);
    } catch (err) {
      // Graceful fallback when storage is disabled (e.g. strict privacy modes)
      countEl.textContent = '1';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateVisitorCounter);
  } else {
    updateVisitorCounter();
  }
})();
