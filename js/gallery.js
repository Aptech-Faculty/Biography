/**
 * gallery.js
 * ---------------------------------------------------------------------------
 * Handles responsive gallery category filtering and the accessible Lightbox
 * image viewer (previous/next navigation, close controls, keyboard shortcuts,
 * image captions, and public-domain archive credits).
 */
(function () {
  'use strict';

  var PHOTO_CREDITS = {
    'maria-sklodowska-1883.jpg': 'Public domain archival photograph via Wikimedia Commons (Maria_Sklodowska_16_years_old.jpg).',
    'marie-curie-c1920s.jpg': 'Public domain portrait via Wikimedia Commons (Marie_Curie_c._1920s.jpg).',
    'pierre-and-marie-curie-1903.jpg': 'Public domain laboratory photograph via Wikimedia Commons (Pierre_and_Marie_Curie.jpg).',
    'marie-curie-laboratory.jpg': 'Public domain photograph via Wikimedia Commons (Marie_Curie_in_her_laboratory.jpg).',
    'curie-laboratory-1900.jpg': 'Public domain archive via Wikimedia Commons (Maria_Skłodowska-Curie_i_Pierre_Curie_w_laboratorium_(1900).jpg).',
    'marie-curie-laboratory-2.jpg': 'Public domain laboratory photograph via Wikimedia Commons (Laboratoire_de_Marie_Curie.jpg).',
    'marie-curie-1903-nobel.jpg': 'Nobel Foundation 1903 portrait, public domain via Wikimedia Commons (Marie_Curie_1903.jpg).',
    'marie-curie-1911-nobel-chem.jpg': 'Nobel Foundation 1911 portrait, public domain via Wikimedia Commons (Marie_Curie_(Nobel-Chem).jpg).',
    'solvay-conference-1911.jpg': 'Benjamin Couprie, 1911 Solvay Conference, public domain via Wikimedia Commons (1911_Solvay_conference.jpg).',
    'mobile-xray-unit-wwi.jpg': 'WWI radiological archive, public domain via Wikimedia Commons (Marie_Curie_-_Mobile_X-Ray-Unit.jpg).'
  };

  function initGallery() {
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.gallery-filter-btn'));
    var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    var modal = document.getElementById('lightbox-modal');
    var modalImg = document.getElementById('lightbox-img');
    var modalYear = document.getElementById('lightbox-year');
    var modalCounter = document.getElementById('lightbox-counter');
    var modalTitle = document.getElementById('lightbox-title');
    var modalDesc = document.getElementById('lightbox-desc');
    var modalCredit = document.getElementById('lightbox-credit');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    if (!modal || !galleryItems.length) return;

    var currentVisibleItems = galleryItems.slice();
    var currentIndex = 0;
    var lastFocusedElement = null;

    function getVisibleItems() {
      return galleryItems.filter(function (item) {
        return !item.hasAttribute('hidden');
      });
    }

    function renderLightboxItem(index) {
      currentVisibleItems = getVisibleItems();
      if (!currentVisibleItems.length) return;

      if (index < 0) index = currentVisibleItems.length - 1;
      if (index >= currentVisibleItems.length) index = 0;
      currentIndex = index;

      var item = currentVisibleItems[currentIndex];
      var img = item.querySelector('img');
      var yearEl = item.querySelector('.gallery-year');
      var titleEl = item.querySelector('.gallery-caption strong');
      var descEl = item.querySelector('.gallery-caption span:last-child');

      var src = img ? img.getAttribute('src') : '';
      var fileName = src.split('/').pop();

      modalImg.src = src;
      modalImg.alt = img ? img.getAttribute('alt') : '';
      modalYear.textContent = yearEl ? yearEl.textContent : '';
      modalCounter.textContent = (currentIndex + 1) + ' / ' + currentVisibleItems.length;
      modalTitle.textContent = titleEl ? titleEl.textContent : '';
      modalDesc.textContent = descEl ? descEl.textContent : '';
      modalCredit.textContent = 'Source Credit: ' + (PHOTO_CREDITS[fileName] || 'Wikimedia Commons Public Domain Archive');
    }

    function openLightbox(item) {
      currentVisibleItems = getVisibleItems();
      var idx = currentVisibleItems.indexOf(item);
      if (idx === -1) idx = 0;

      lastFocusedElement = document.activeElement;
      renderLightboxItem(idx);

      modal.removeAttribute('hidden');
      // Force reflow so fade transition plays cleanly
      void modal.offsetWidth;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';

      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
      window.setTimeout(function () {
        if (!modal.classList.contains('is-open')) {
          modal.setAttribute('hidden', 'hidden');
        }
      }, 280);

      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    // Bind gallery click & keyboard activation
    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        openLightbox(item);
      });
      item.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox(item);
        }
      });
    });

    // Category filters with smooth fade transition
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');

        galleryItems.forEach(function (item) {
          var category = item.getAttribute('data-category');
          var matches = filter === 'all' || category === filter;

          if (matches) {
            item.removeAttribute('hidden');
            item.classList.add('is-visible');
          } else {
            item.setAttribute('hidden', 'hidden');
          }
        });
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        renderLightboxItem(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        renderLightboxItem(currentIndex + 1);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    var backdropClosers = modal.querySelectorAll('[data-lightbox-close]');
    Array.prototype.forEach.call(backdropClosers, function (el) {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', function (event) {
      if (!modal.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') renderLightboxItem(currentIndex - 1);
      if (event.key === 'ArrowRight') renderLightboxItem(currentIndex + 1);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();
