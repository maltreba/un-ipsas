/**
 * UN IPSAS Finance Manual - Main JavaScript
 */

(function () {
  'use strict';

  // ----------------------------------------------------------------
  // Active nav highlighting
  // ----------------------------------------------------------------
  function setActiveNav() {
    var filename = window.location.pathname.split('/').pop() || 'index.html';
    if (filename === '') filename = 'index.html';

    var links = document.querySelectorAll('.sidebar nav a');
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      var linkFile = href ? href.split('/').pop() : '';
      var li = link.parentElement;

      if (linkFile === filename) {
        li.classList.add('active');
        // Scroll active item into view within sidebar
        setTimeout(function () {
          link.scrollIntoView({ block: 'nearest' });
        }, 100);
      }
    });
  }

  // ----------------------------------------------------------------
  // Keyboard accessibility: Enter key on cards
  // ----------------------------------------------------------------
  function initCardKeyboard() {
    var cards = document.querySelectorAll('.card');
    cards.forEach(function (card) {
      card.setAttribute('tabindex', '0');
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var href = card.getAttribute('data-href') || card.href;
          if (href) window.location.href = href;
        }
      });
    });
  }

  // ----------------------------------------------------------------
  // Smooth scroll for anchor links within the page
  // ----------------------------------------------------------------
  function initSmoothScroll() {
    var anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // ----------------------------------------------------------------
  // Mobile sidebar toggle
  // ----------------------------------------------------------------
  function initMobileSidebar() {
    var toggleBtn = document.getElementById('sidebar-toggle');
    var sidebar = document.querySelector('.sidebar');
    if (!toggleBtn || !sidebar) return;

    toggleBtn.addEventListener('click', function () {
      sidebar.classList.toggle('sidebar-open');
      var isOpen = sidebar.classList.contains('sidebar-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // ----------------------------------------------------------------
  // Add "last updated" date to footer
  // ----------------------------------------------------------------
  function initFooterDate() {
    var el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
  }

  // ----------------------------------------------------------------
  // Collapsible sidebar sections
  // ----------------------------------------------------------------
  function initCollapsibleSidebar() {
    var headers = document.querySelectorAll('.sidebar-section-toggle');
    headers.forEach(function (header) {
      header.style.cursor = 'pointer';
      header.addEventListener('click', function () {
        var target = this.nextElementSibling;
        if (!target) return;
        var isHidden = target.style.display === 'none';
        target.style.display = isHidden ? '' : 'none';
        this.setAttribute('aria-expanded', String(isHidden));
      });
    });
  }

  // ----------------------------------------------------------------
  // Table of contents generation (optional, for long pages)
  // ----------------------------------------------------------------
  function buildTOC() {
    var tocContainer = document.getElementById('auto-toc');
    if (!tocContainer) return;

    var headings = document.querySelectorAll('.main-content h2');
    if (headings.length < 2) return;

    var ul = document.createElement('ul');
    ul.style.cssText = 'padding-left:18px;font-size:0.875rem;line-height:1.8;';

    headings.forEach(function (h, i) {
      if (!h.id) h.id = 'section-' + (i + 1);
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      a.style.color = 'var(--un-dark-blue)';
      li.appendChild(a);
      ul.appendChild(li);
    });

    tocContainer.appendChild(ul);
  }

  // ----------------------------------------------------------------
  // Init
  // ----------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    setActiveNav();
    initCardKeyboard();
    initSmoothScroll();
    initMobileSidebar();
    initFooterDate();
    initCollapsibleSidebar();
    buildTOC();
  });

})();
