/**
 * navigation.js
 * ---------------------------------------------------------------------------
 * Handles SPA smooth scrolling, active section highlighting (scroll-spy +
 * click state), accessible mobile hamburger menu fade transitions, and the
 * floating Scroll-to-Top button.
 */
(function () {
  'use strict';

  function initNavigation() {
    var header = document.getElementById('site-header');
    var navToggle = document.getElementById('nav-toggle');
    var primaryNav = document.getElementById('primary-navigation');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
    var scrollTopBtn = document.getElementById('scroll-top-btn');

    // Map sub-sections to their parent top-level nav item for accurate highlight
    var sectionToNavMap = {
      home: 'home',
      biography: 'biography',
      education: 'biography',
      career: 'career',
      research: 'research',
      awards: 'awards',
      publications: 'publications',
      books: 'publications',
      gallery: 'gallery',
      legacy: 'references',
      references: 'references',
      sitemap: 'references'
    };

    var observedSectionIds = Object.keys(sectionToNavMap);

    function getHeaderOffset() {
      return header ? header.offsetHeight + 12 : 84;
    }

    function setActiveNav(navSectionKey) {
      navLinks.forEach(function (link) {
        var target = link.getAttribute('data-section');
        if (target === navSectionKey) {
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('is-active');
          link.removeAttribute('aria-current');
        }
      });
    }

    function closeMobileMenu() {
      if (!navToggle || !primaryNav) return;
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    function toggleMobileMenu() {
      if (!navToggle || !primaryNav) return;
      var isOpen = primaryNav.classList.contains('is-open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        primaryNav.classList.add('is-open');
        navToggle.setAttribute('aria-expanded', 'true');
      }
    }

    function smoothScrollToTarget(hash) {
      if (!hash || hash.charAt(0) !== '#') return;
      var targetEl = document.querySelector(hash);
      if (!targetEl) return;

      var top = targetEl.getBoundingClientRect().top + window.pageYOffset - getHeaderOffset();
      var clampedTop = Math.max(0, top);

      if ('scrollBehavior' in document.documentElement.style) {
        window.scrollTo({ top: clampedTop, behavior: 'smooth' });
      } else {
        window.scrollTo(0, clampedTop);
      }

      // Update URL hash cleanly without triggering page reload or jump
      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState(null, '', hash);
      }
    }

    // Bind smooth scrolling to all in-page anchor links (nav, hero buttons, sitemap)
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    Array.prototype.forEach.call(anchorLinks, function (anchor) {
      anchor.addEventListener('click', function (event) {
        var href = anchor.getAttribute('href');
        if (!href || href === '#') return;

        var targetEl = document.querySelector(href);
        if (!targetEl) return;

        event.preventDefault();
        smoothScrollToTarget(href);

        // Immediately reflect active nav state on click
        var directKey = anchor.getAttribute('data-section');
        if (directKey) {
          setActiveNav(directKey);
        } else {
          var cleanId = href.slice(1);
          if (sectionToNavMap[cleanId]) {
            setActiveNav(sectionToNavMap[cleanId]);
          }
        }

        closeMobileMenu();
      });
    });

    if (navToggle) {
      navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu on Escape or click outside header
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    });

    document.addEventListener('click', function (event) {
      if (header && !header.contains(event.target)) {
        closeMobileMenu();
      }
    });

    // Scroll-Spy via IntersectionObserver with scroll fallback
    if ('IntersectionObserver' in window) {
      var observerOptions = {
        root: null,
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0
      };

      var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.id;
            var mappedNav = sectionToNavMap[id];
            if (mappedNav) {
              setActiveNav(mappedNav);
            }
          }
        });
      }, observerOptions);

      observedSectionIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) sectionObserver.observe(el);
      });
    } else {
      window.addEventListener('scroll', function () {
        var scrollPos = window.pageYOffset + getHeaderOffset() + 40;
        var currentId = 'home';

        observedSectionIds.forEach(function (id) {
          var el = document.getElementById(id);
          if (el && el.offsetTop <= scrollPos) {
            currentId = id;
          }
        });

        setActiveNav(sectionToNavMap[currentId] || 'home');
      });
    }

    // Floating Scroll-to-Top button visibility and click
    function updateScrollTopVisibility() {
      if (!scrollTopBtn) return;
      if (window.pageYOffset > 380) {
        scrollTopBtn.classList.add('is-visible');
      } else {
        scrollTopBtn.classList.remove('is-visible');
      }
    }

    if (scrollTopBtn) {
      window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
      updateScrollTopVisibility();

      scrollTopBtn.addEventListener('click', function () {
        if ('scrollBehavior' in document.documentElement.style) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          window.scrollTo(0, 0);
        }
        setActiveNav('home');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})();
