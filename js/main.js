/**
 * UN IPSAS Finance Manual - Main JavaScript
 */

(function () {
  'use strict';

  // ----------------------------------------------------------------
  // Active nav highlighting based on current page filename
  // ----------------------------------------------------------------
  function setActiveNav() {
    var filename = window.location.pathname.split('/').pop() || 'index.html';
    if (!filename || filename === '') filename = 'index.html';

    var links = document.querySelectorAll('.sidebar nav a');
    links.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var linkFile = href.split('/').pop();
      var li = link.parentElement;

      if (linkFile === filename) {
        li.classList.add('active');
        // Ensure the active link is visible in the sidebar
        setTimeout(function () {
          link.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }, 150);
      }
    });
  }

  // ----------------------------------------------------------------
  // Table of contents (auto-generated from h2 headings)
  // ----------------------------------------------------------------
  function buildTOC() {
    var tocContainer = document.getElementById('auto-toc');
    if (!tocContainer) return;

    var headings = document.querySelectorAll('.main-content h2');
    if (headings.length < 2) return;

    var ul = document.createElement('ul');
    ul.style.cssText = 'padding-left:18px;font-size:0.875rem;line-height:2;margin:8px 0;';

    headings.forEach(function (h, i) {
      if (!h.id) h.id = 'section-' + (i + 1);
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      a.style.color = 'var(--un-dark-blue)';
      a.style.textDecoration = 'none';
      a.addEventListener('mouseenter', function () { this.style.textDecoration = 'underline'; });
      a.addEventListener('mouseleave', function () { this.style.textDecoration = 'none'; });
      li.appendChild(a);
      ul.appendChild(li);
    });

    tocContainer.appendChild(ul);
  }

  // ----------------------------------------------------------------
  // Smooth scroll for anchor links
  // ----------------------------------------------------------------
  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      var targetId = anchor.getAttribute('href');
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // ----------------------------------------------------------------
  // Collapsible sidebar sections (click .sidebar-section-title to toggle)
  // ----------------------------------------------------------------
  function initCollapsibleSidebar() {
    var headers = document.querySelectorAll('.sidebar-section-title.collapsible');
    headers.forEach(function (header) {
      header.style.cursor = 'pointer';
      var target = header.nextElementSibling;
      if (!target) return;
      header.addEventListener('click', function () {
        var hidden = target.style.display === 'none';
        target.style.display = hidden ? '' : 'none';
        header.setAttribute('aria-expanded', String(hidden));
        // Toggle indicator
        var indicator = header.querySelector('.toggle-indicator');
        if (indicator) indicator.textContent = hidden ? '▾' : '▸';
      });
    });
  }

  // ----------------------------------------------------------------
  // Footer year
  // ----------------------------------------------------------------
  function initFooterYear() {
    var el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
  }

  // ----------------------------------------------------------------
  // Highlight current section in table of contents on scroll
  // ----------------------------------------------------------------
  function initScrollSpy() {
    var tocLinks = document.querySelectorAll('#auto-toc a');
    if (!tocLinks.length) return;

    var sections = [];
    tocLinks.forEach(function (link) {
      var id = link.getAttribute('href').replace('#', '');
      var el = document.getElementById(id);
      if (el) sections.push({ el: el, link: link });
    });

    var lastActive = null;

    function onScroll() {
      var scrollY = window.scrollY + 120;
      var current = null;
      sections.forEach(function (s) {
        if (s.el.offsetTop <= scrollY) current = s;
      });
      if (current && current !== lastActive) {
        if (lastActive) lastActive.link.style.fontWeight = '';
        current.link.style.fontWeight = 'bold';
        current.link.style.color = 'var(--un-dark-blue)';
        lastActive = current;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ----------------------------------------------------------------
  // Init on DOM ready
  // ----------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    setActiveNav();
    buildTOC();
    initSmoothScroll();
    initCollapsibleSidebar();
    initFooterYear();
    initScrollSpy();
  });

})();
