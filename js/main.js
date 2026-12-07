/**
 * main.js
 * ---------------------------------------------------------------------------
 * Coordinates:
 * 1. Intersection Observer fade-in/fade-out animations with graceful fallback.
 * 2. Subtle atomic-orbital particle background in the Hero section.
 * 3. Live scrolling information ticker (real-time Date, Time, HTML5 Geolocation).
 * 4. Interactive Publication & Book Details modal.
 */
(function () {
  'use strict';

  /* =========================================================================
     1. Publication & Book Metadata Catalog
     ========================================================================= */
  var DETAIL_CATALOG = {
    'recherches-1903': {
      badge: 'Original Scientific Publication &middot; 1903',
      title: 'Recherches sur les substances radioactives',
      subtitle: 'Doctoral Dissertation presented to the Faculty of Sciences of Paris (25 June 1903)',
      meta: [
        ['Author', 'Marie Skłodowska-Curie'],
        ['Publisher', 'Gauthier-Villars (Paris, 1903 / 2nd ed. 1904)'],
        ['Classification', 'Primary Doctoral Thesis in Physics'],
        ['Significance', 'First physics doctorate awarded to a woman in France']
      ],
      paragraphs: [
        'In this foundational 140-page dissertation, Marie Curie synthesized four years of pioneering experimental investigations into Becquerel rays, thorium activity, and the discovery of polonium and radium.',
        'She demonstrated quantitatively via piezoelectric electrometry that radioactivity is an invariant atomic property rather than a result of chemical bonding, and documented her extraction of pure radium chloride alongside radium’s atomic weight determination.'
      ],
      links: [
        { label: 'Read French Text on Wikisource', url: 'https://fr.wikisource.org/wiki/Recherches_sur_les_substances_radioactives' },
        { label: 'NobelPrize.org 1903 Context', url: 'https://www.nobelprize.org/prizes/physics/1903/marie-curie/facts/' }
      ]
    },
    'traite-1910': {
      badge: 'Original Scientific Publication &middot; 1910',
      title: 'Traité de radioactivité',
      subtitle: 'Comprehensive Two-Volume Scientific Treatise (Published as Mme P. Curie)',
      meta: [
        ['Author', 'Marie Curie (Mme P. Curie)'],
        ['Publisher', 'Gauthier-Villars (Paris, 1910)'],
        ['Format', '2 Volumes (approx. 971 pages)'],
        ['Classification', 'Primary Reference Treatise']
      ],
      paragraphs: [
        'Compiled from her groundbreaking Sorbonne lecture courses after assuming Pierre Curie’s chair, Traité de radioactivité codified the entire emerging science of radioactivity.',
        'The two volumes detail ionization measurement instruments, gaseous emanations, radioactive decay chains, biological effects of radiation, and chemical separation methods used internationally by physicists and chemists.'
      ],
      links: [
        { label: 'Musée Curie Archives', url: 'https://musee.curie.fr/' },
        { label: 'NobelPrize.org 1911 Chemistry Context', url: 'https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/' }
      ]
    },
    'radioactivite-1910': {
      badge: 'Original Scientific Work &middot; 1910 Course / 1935 Posthumous Edition',
      title: 'Radioactivité',
      subtitle: 'Sorbonne Course Synthesis (1910 lectures; posthumously published 1935)',
      meta: [
        ['Author', 'Marie Curie (edited posthumously by Irène & Frédéric Joliot-Curie)'],
        ['Publisher', 'Hermann & Cie (Paris, 1935)'],
        ['Origin', 'Built on her 1910 Sorbonne lectures & final 1933–1934 revisions'],
        ['Classification', 'Primary Scientific Lecture Compilation']
      ],
      paragraphs: [
        'Rooted in the radioactivity lecture series Marie Curie initiated at the Sorbonne in 1910 and refined throughout her career, Radioactivité represents her final comprehensive statement on atomic and nuclear phenomena.',
        'Completed just before her death in 1934 and edited for press in 1935 by Irène and Frédéric Joliot-Curie, it bridges classical radium chemistry with the dawn of artificial radioactivity and nuclear physics.'
      ],
      links: [
        { label: 'Musée Curie Historical Library', url: 'https://musee.curie.fr/' },
        { label: 'Encyclopaedia Britannica Record', url: 'https://www.britannica.com/biography/Marie-Curie' }
      ]
    },
    'madame-curie': {
      badge: 'Secondary Biography &middot; First Published 1937',
      title: 'Madame Curie: A Biography',
      subtitle: 'By Ève Curie (Translated into English by Vincent Sheean)',
      meta: [
        ['Author', 'Ève Curie (daughter of Marie & Pierre Curie)'],
        ['Original Publisher', 'Doubleday, Doran & Co. (1937)'],
        ['Modern Reissue', 'Da Capo Press (ISBN 978-0306810381)'],
        ['Classification', 'Primary Family Memoir / Biography']
      ],
      paragraphs: [
        'Written by Marie Curie’s younger daughter Ève three years after her mother’s passing, this classic biography captures Marie’s youth in Warsaw, the Flying University, the Rue Lhomond shed, and her steadfast personal dignity.',
        'Though distinctly a literary biography rather than a technical treatise, it preserves invaluable family correspondence and firsthand witness accounts.'
      ],
      links: [
        { label: 'View Catalog Record on Open Library', url: 'https://openlibrary.org/isbn/9780306810381' }
      ]
    },
    'obsessive-genius': {
      badge: 'Modern Biography &middot; 2005',
      title: 'Obsessive Genius: The Inner World of Marie Curie',
      subtitle: 'By Barbara Goldsmith (Great Discoveries Series)',
      meta: [
        ['Author', 'Barbara Goldsmith'],
        ['Publisher', 'W. W. Norton & Company (2005)'],
        ['ISBN-13', '978-0393327488 (Paperback) / 978-0393051377 (Hardcover)'],
        ['Classification', 'Modern Archival Biography']
      ],
      paragraphs: [
        'Drawing on diaries and archives unsealed decades after Curie’s death, Barbara Goldsmith explores the psychological toll of Marie’s childhood grief, depression after Pierre’s death, press hostility in 1911, and intense scientific perseverance.',
        'The book presents a nuanced portrait of Marie Curie as both a deeply human woman and an uncompromising scientist.'
      ],
      links: [
        { label: 'W. W. Norton & Company', url: 'https://wwnorton.com/' },
        { label: 'View Record on Open Library', url: 'https://openlibrary.org/isbn/9780393327488' }
      ]
    },
    'radioactive-redniss': {
      badge: 'Illustrated History &middot; 2010',
      title: 'Radioactive: Marie & Pierre Curie — A Tale of Love and Fallout',
      subtitle: 'By Lauren Redniss',
      meta: [
        ['Author', 'Lauren Redniss'],
        ['Publisher', 'It Books / Dey Street Books (HarperCollins, 2010)'],
        ['ISBN-13', '978-0061351327 (Hardcover) / 978-0062416162 (Paperback)'],
        ['Classification', 'Illustrated Historical Narrative']
      ],
      paragraphs: [
        'A finalist for the National Book Award, Lauren Redniss’s Radioactive pairs archival interviews and historical research with evocative cyanotype prints to trace Marie and Pierre Curie’s partnership alongside the global consequences of nuclear science.',
        'It connects nineteenth-century Paris laboratories to radiation medicine, nuclear energy, and the atomic age.'
      ],
      links: [
        { label: 'HarperCollins Publishers', url: 'https://www.harpercollins.com/' },
        { label: 'View Record on Open Library', url: 'https://openlibrary.org/isbn/9780061351327' }
      ]
    }
  };

  /* =========================================================================
     2. Intersection Observer Fade-In / Fade-Out Reveals
     ========================================================================= */
  function initScrollReveals() {
    var fadeElements = Array.prototype.slice.call(document.querySelectorAll('.fade-element'));
    if (!fadeElements.length) return;

    // Respect reduced motion or browsers without IntersectionObserver
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      fadeElements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, {
      root: null,
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    });

    fadeElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* =========================================================================
     3. Subtle Scientific Particle Animation in Hero
     ========================================================================= */
  function initHeroParticles() {
    var canvas = document.getElementById('atomic-canvas');
    if (!canvas || !canvas.getContext) return;

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    var ctx = canvas.getContext('2d');
    var particles = [];
    var particleCount = 28;
    var animationId = null;

    function resize() {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || 600;
    }

    function createParticles() {
      particles = [];
      for (var i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 2 + 1,
          gold: i % 3 === 0
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? 'rgba(197, 164, 109, 0.45)' : 'rgba(40, 124, 128, 0.45)';
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(197, 164, 109, ' + (0.12 * (1 - dist / 130)).toFixed(3) + ')';
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(tick);
    }

    resize();
    createParticles();
    tick();

    window.addEventListener('resize', function () {
      if (animationId) window.cancelAnimationFrame(animationId);
      resize();
      createParticles();
      tick();
    });
  }

  /* =========================================================================
     4. Live Scrolling Ticker (Date, Real-Time Clock & HTML5 Geolocation)
     ========================================================================= */
  function initLiveTicker() {
    var dateEls = document.querySelectorAll('[data-ticker-date]');
    var timeEls = document.querySelectorAll('[data-ticker-time]');
    var locEls = document.querySelectorAll('[data-ticker-location]');

    function setTextAll(nodeList, text) {
      Array.prototype.forEach.call(nodeList, function (el) {
        el.textContent = text;
      });
    }

    function updateClock() {
      var now = new Date();
      var dateStr;
      var timeStr;

      try {
        dateStr = now.toLocaleDateString(undefined, {
          weekday: 'short',
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });
        timeStr = now.toLocaleTimeString(undefined, {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
      } catch (e) {
        dateStr = now.toDateString();
        timeStr = now.toTimeString().split(' ')[0];
      }

      setTextAll(dateEls, dateStr);
      setTextAll(timeEls, timeStr);
    }

    function formatCoordinates(lat, lon) {
      var latDir = lat >= 0 ? 'N' : 'S';
      var lonDir = lon >= 0 ? 'E' : 'W';
      return Math.abs(lat).toFixed(2) + '° ' + latDir + ', ' + Math.abs(lon).toFixed(2) + '° ' + lonDir;
    }

    function updateGeolocation() {
      if (!('geolocation' in navigator)) {
        setTextAll(locEls, 'Location unavailable');
        return;
      }

      navigator.geolocation.getCurrentPosition(
        function (position) {
          var coords = position.coords;
          setTextAll(locEls, 'Visitor Coordinates: ' + formatCoordinates(coords.latitude, coords.longitude));
        },
        function () {
          // Friendly fallback without fabricating a geographical location
          setTextAll(locEls, 'Location unavailable');
        },
        {
          enableHighAccuracy: false,
          timeout: 8000,
          maximumAge: 300000
        }
      );
    }

    updateClock();
    window.setInterval(updateClock, 1000);
    updateGeolocation();
  }

  /* =========================================================================
     5. Publication & Book Detail Modal
     ========================================================================= */
  function initDetailModal() {
    var modal = document.getElementById('detail-modal');
    var badgeEl = document.getElementById('detail-badge');
    var titleEl = document.getElementById('detail-modal-title');
    var subEl = document.getElementById('detail-modal-subtitle');
    var metaGridEl = document.getElementById('detail-meta-grid');
    var bodyEl = document.getElementById('detail-modal-body');
    var linksEl = document.getElementById('detail-modal-links');
    var closeBtn = document.getElementById('detail-close');

    if (!modal) return;

    var lastTrigger = null;

    function openDetailModal(itemId, triggerEl) {
      var item = DETAIL_CATALOG[itemId];
      if (!item) return;

      lastTrigger = triggerEl;
      badgeEl.innerHTML = item.badge;
      titleEl.textContent = item.title;
      subEl.textContent = item.subtitle;

      metaGridEl.innerHTML = '';
      item.meta.forEach(function (pair) {
        var cell = document.createElement('div');
        var strong = document.createElement('strong');
        strong.style.display = 'block';
        strong.style.fontSize = '0.72rem';
        strong.style.textTransform = 'uppercase';
        strong.style.letterSpacing = '0.08em';
        strong.style.color = '#287C80';
        strong.textContent = pair[0];

        var val = document.createElement('span');
        val.textContent = pair[1];

        cell.appendChild(strong);
        cell.appendChild(val);
        metaGridEl.appendChild(cell);
      });

      bodyEl.innerHTML = '';
      item.paragraphs.forEach(function (text) {
        var p = document.createElement('p');
        p.textContent = text;
        bodyEl.appendChild(p);
      });

      linksEl.innerHTML = '';
      item.links.forEach(function (linkInfo) {
        var a = document.createElement('a');
        a.href = linkInfo.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'btn btn-primary-sm';
        a.textContent = linkInfo.label + ' ↗';
        linksEl.appendChild(a);
      });

      modal.removeAttribute('hidden');
      void modal.offsetWidth;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';

      if (closeBtn) closeBtn.focus();
    }

    function closeDetailModal() {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
      window.setTimeout(function () {
        if (!modal.classList.contains('is-open')) {
          modal.setAttribute('hidden', 'hidden');
        }
      }, 280);

      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    var detailTriggers = document.querySelectorAll('[data-item-id]');
    Array.prototype.forEach.call(detailTriggers, function (btn) {
      btn.addEventListener('click', function () {
        openDetailModal(btn.getAttribute('data-item-id'), btn);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDetailModal);
    }

    var closers = modal.querySelectorAll('[data-detail-close]');
    Array.prototype.forEach.call(closers, function (el) {
      el.addEventListener('click', closeDetailModal);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeDetailModal();
      }
    });
  }

  /* =========================================================================
     Bootstrap Application
     ========================================================================= */
  function bootstrap() {
    initScrollReveals();
    initHeroParticles();
    initLiveTicker();
    initDetailModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
