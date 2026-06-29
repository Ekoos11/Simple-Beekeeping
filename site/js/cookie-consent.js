(function () {
  'use strict';

  var COOKIE_NAME = 'sb_cookie_consent';
  var COOKIE_DAYS = 365;

  function getCookie(name) {
    var match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  }

  function setCookie(name, value, days) {
    var expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + '=' + encodeURIComponent(value) + '; expires=' + expires + '; path=/; SameSite=Lax';
  }

  function hideBanner(banner) {
    banner.style.transition = 'opacity 0.3s';
    banner.style.opacity = '0';
    setTimeout(function () { banner.style.display = 'none'; }, 320);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var banner = document.getElementById('cookie-banner');
    if (!banner) return;

    // Already decided — keep banner hidden
    if (getCookie(COOKIE_NAME)) {
      banner.style.display = 'none';
      return;
    }

    // Show banner
    banner.style.display = '';

    var btnAccept = document.getElementById('cookie-accept');
    var btnReject = document.getElementById('cookie-reject');

    if (btnAccept) {
      btnAccept.addEventListener('click', function () {
        setCookie(COOKIE_NAME, 'accepted', COOKIE_DAYS);
        hideBanner(banner);
        // GA4 would fire here in production — omitted for demo
      });
    }

    if (btnReject) {
      btnReject.addEventListener('click', function () {
        setCookie(COOKIE_NAME, 'rejected', COOKIE_DAYS);
        hideBanner(banner);
      });
    }
  });
}());
