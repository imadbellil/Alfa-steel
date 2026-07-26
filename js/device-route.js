/**
 * Device-based entry routing for Alfa Steel.
 * Mobile phones → Social.html; desktop & tablets → index.html.
 */
(function () {
  'use strict';

  var INDEX_PAGE = 'index.html';
  var MOBILE_PAGE = 'Social.html';

  function getCurrentPage() {
    var path = window.location.pathname || '';
    var file = path.substring(path.lastIndexOf('/') + 1);

    if (!file || !/\.html?$/i.test(file)) {
      return INDEX_PAGE;
    }

    return file;
  }

  function isTablet(ua) {
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) {
      return true;
    }

    // iPadOS 13+ may report as Mac with touch support
    if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) {
      return true;
    }

    // Android without "Mobile" is typically a tablet
    if (/Android/i.test(ua) && !/Mobile/i.test(ua)) {
      return true;
    }

    return false;
  }

  function isMobilePhone(ua) {
    if (isTablet(ua)) {
      return false;
    }

    if (/iPhone|iPod/i.test(ua)) {
      return true;
    }

    if (/Android/i.test(ua) && /Mobile/i.test(ua)) {
      return true;
    }

    if (/Windows Phone|IEMobile|BlackBerry|BB10|Opera Mini|Opera Mobi|webOS|Palm/i.test(ua)) {
      return true;
    }

    // Viewport + touch fallback when UA is ambiguous
    if (window.matchMedia) {
      var coarsePointer = window.matchMedia('(pointer: coarse)').matches;
      var phoneViewport = window.matchMedia('(max-width: 767px)').matches;

      if (coarsePointer && phoneViewport) {
        if (/Mobi|Mobile/i.test(ua)) {
          return true;
        }

        // Very narrow screens with touch are likely phones
        if (window.matchMedia('(max-width: 480px)').matches) {
          return true;
        }
      }
    }

    return false;
  }

  function pageKind(name) {
    var normalized = name.toLowerCase();

    if (normalized === 'social.html') {
      return 'mobile';
    }

    if (normalized === 'index.html' || normalized === '') {
      return 'desktop';
    }

    return 'other';
  }

  function route() {
    var currentPage = getCurrentPage();
    var kind = pageKind(currentPage);

    if (kind === 'other') {
      return;
    }

    var mobile = isMobilePhone(navigator.userAgent || '');

    if (mobile && kind === 'desktop') {
      window.location.replace(MOBILE_PAGE);
      return;
    }

    if (!mobile && kind === 'mobile') {
      window.location.replace(INDEX_PAGE);
      return;
    }
  }

  route();
  document.documentElement.classList.add('device-route-ready');
})();
