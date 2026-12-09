/*
 * Google Analytics for svacidrain.com, behind a consent banner.
 *
 * Nothing is requested from Google until the visitor presses "Accept".
 * The choice is kept in the browser for six months. "Cookie settings"
 * below the footer brings the banner back.
 *
 * The tag is the Tag Manager container that Google issued for the
 * Analytics property. It reports to the measurement ID G-ERQ0HGP926.
 *
 * Loaded by the homepage (_includes/js.html), the Story page and the
 * blog articles. See docs/analytics.md.
 */
(function () {
  'use strict';

  var CONTAINER = 'GTM-53BBL6KT';
  var STORE = 'acidrain.analytics';   // localStorage key
  var KEEP_DAYS = 180;                // ask again after six months
  var loaded = false;
  var banner = null;

  /* ---------- the visitor's choice ---------- */

  function readChoice() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(STORE));
      if (!saved || (saved.choice !== 'granted' && saved.choice !== 'denied')) return null;
      if (Date.now() - saved.at > KEEP_DAYS * 24 * 60 * 60 * 1000) return null;
      return saved.choice;
    } catch (e) {
      return null;   // storage blocked or the entry is broken: ask
    }
  }

  function saveChoice(choice) {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({ choice: choice, at: Date.now() }));
    } catch (e) { /* storage blocked: the banner will show again on the next page */ }
  }

  /* ---------- Google's tag ---------- */

  function gtag() { window.dataLayer.push(arguments); }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    // The banner asks about statistics only, so everything to do with advertising stays off.
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + CONTAINER;
    document.head.appendChild(tag);
  }

  // A visitor who accepted earlier and now declines: stop measuring on this page and remove Google's cookies.
  function withdraw() {
    if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
    var host = window.location.hostname;
    var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      domains.forEach(function (domain) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (domain ? '; domain=' + domain : '');
      });
    });
  }

  /* ---------- events: the clicks the site exists for ---------- */

  function track(name, params) {
    if (loaded && readChoice() === 'granted') gtag('event', name, params || {});
  }

  function label(el) {
    var image = el.querySelector('img[alt]');
    var text = el.getAttribute('aria-label') || el.textContent.trim() || (image && image.alt) || el.title || '';
    return text.replace(/\s+/g, ' ').trim().slice(0, 80);
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var play = target.closest('.video[data-yt] button');
    if (play) {
      var box = play.closest('.video');
      track('video_play', { video_id: box.dataset.yt, video_title: box.dataset.title || '' });
      return;
    }

    var link = target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');

    if (/^mailto:/i.test(href)) {
      // Never send an email address to Analytics, not even the site's own: Google's terms forbid it.
      var text = label(link);
      track(/subject=speaking/i.test(href) ? 'speaking_enquiry' : 'email_click', { link_text: /@/.test(text) ? 'email address' : text });
      return;
    }
    if (/(^|\.)amazon\.[a-z.]+$/i.test(link.hostname)) {
      track('book_click', {
        book_format: /B0GRWG9DFC|kindle/i.test(href + ' ' + link.textContent) ? 'kindle' : 'paperback',
        link_text: label(link)
      });
      return;
    }
    var network = /(^|\.)instagram\.com$/i.test(link.hostname) ? 'instagram'
      : /(^|\.)facebook\.com$/i.test(link.hostname) ? 'facebook' : '';
    if (network) track('social_click', { network: network });
  }, true);

  /* ---------- the banner ---------- */

  // z-index: above the book pop-up of the 2022 homepage (10000), so the banner can always be answered.
  var CSS =
    '.ar-consent{position:fixed;left:0;right:0;bottom:0;z-index:10010;box-sizing:border-box;display:flex;flex-wrap:wrap;' +
      'align-items:center;justify-content:space-between;gap:14px 28px;padding:18px 5%;background:#1d2b2c;color:#f3f1ea;' +
      'font:15px/1.5 Arial,Helvetica,sans-serif;text-align:left;box-shadow:0 -6px 24px rgba(0,0,0,.18)}' +
    '.ar-consent *{box-sizing:border-box}' +
    '.ar-consent-text{flex:1 1 320px;margin:0;max-width:62em}' +
    '.ar-consent-text strong{display:block;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;margin-bottom:5px}' +
    '.ar-consent-actions{display:flex;gap:10px;flex:none}' +
    '.ar-consent button{font:700 13px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.5px;min-width:104px;padding:12px 20px;' +
      'background:none;color:inherit;border:1px solid currentColor;border-radius:0;cursor:pointer}' +
    '.ar-consent button:hover{background:#f3f1ea;color:#1d2b2c}' +
    '.ar-consent button:focus-visible{outline:3px solid #d78345;outline-offset:3px}' +
    '.ar-consent-foot{padding:12px 5%;text-align:center;font:12px/1.5 Arial,Helvetica,sans-serif}' +
    '.ar-consent-foot button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;' +
      'text-decoration:underline;text-underline-offset:3px;opacity:.75}' +
    '.ar-consent-foot button:hover{opacity:1}' +
    '@media(max-width:600px){.ar-consent{padding:16px 5%}.ar-consent-actions{flex:1 1 100%}.ar-consent button{flex:1}}';

  function closeBanner() {
    if (banner) { banner.remove(); banner = null; }
  }

  function choose(choice) {
    var before = readChoice();
    saveChoice(choice);
    closeBanner();
    if (choice === 'granted') loadAnalytics();
    else if (before === 'granted' || loaded) withdraw();
  }

  function showBanner() {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'ar-consent';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookies');
    banner.innerHTML =
      '<div class="ar-consent-text"><strong>Cookies</strong>' +
      'This site would like to count its visitors with Google Analytics, which sets cookies. ' +
      'Nothing is loaded from Google unless you accept.</div>' +
      '<div class="ar-consent-actions">' +
      '<button type="button" data-choice="denied">Decline</button>' +
      '<button type="button" data-choice="granted">Accept</button></div>';
    banner.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-choice]');
      if (button) choose(button.dataset.choice);
    });
    document.body.appendChild(banner);
  }

  function start() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    // "Cookie settings": a slim line after the page's footer, to change the choice later.
    var foot = document.createElement('div');
    foot.className = 'ar-consent-foot';
    foot.innerHTML = '<button type="button">Cookie settings</button>';
    foot.firstChild.addEventListener('click', showBanner);
    var footers = document.querySelectorAll('footer');
    var footer = footers[footers.length - 1];
    if (footer && footer.parentNode) footer.parentNode.insertBefore(foot, footer.nextSibling);
    else document.body.appendChild(foot);

    var choice = readChoice();
    if (choice === 'granted') loadAnalytics();
    else if (choice === null) showBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
