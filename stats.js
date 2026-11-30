// Visitor statistics for krachym.de — own counter on krachym-stats.vercel.app (Achim's Vercel account).
// No cookies, nothing personal: what was looked at (section + seconds), clicks, where people came from
// (host of the previous page), language, screen width. Country/city + device type are derived on the
// server; the IP address is never stored.
//
// Not counted: browsers with "Do Not Track" / Global Privacy Control, bots, and devices that opened
// krachym.de/?nostats=1 once (undo with ?nostats=0) — that's how Achim excludes his own visits.
(function () {
  'use strict';
  const PROD = /(^|\.)krachym\.de$/.test(location.hostname);
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (!PROD && !LOCAL) return;
  const ENDPOINT = 'https://krachym-stats.vercel.app/api/collect';

  try {
    const q = new URLSearchParams(location.search);
    if (q.has('nostats')) {
      if (q.get('nostats') === '0') localStorage.removeItem('nostats'); else localStorage.setItem('nostats', '1');
      q.delete('nostats');
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
    }
    if (localStorage.getItem('nostats')) return;
  } catch (e) {}
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  if (navigator.webdriver && !LOCAL) return;

  const rnd = new Uint8Array(12); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(rnd) : rnd.forEach((_, i) => { rnd[i] = Math.random() * 256; });
  const sid = Array.from(rnd, b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
  const start = Date.now();
  const q = new URLSearchParams(location.search);
  const state = {
    sid, start, first: 1,
    lang: (typeof LANG !== 'undefined' ? LANG : document.documentElement.lang || ''),
    ref: document.referrer || '',
    utm: q.get('utm_source') || q.get('ref') || '',
    entry: location.hash ? location.hash.slice(0, 60) : '',
    sw: Math.round((screen.width || 0) / 10) * 10,
    dur: 0, sec: {}, ev: {},
  };
  let dirty = true, lastActive = Date.now();

  function track(name) {
    if (!name) return;
    name = String(name).slice(0, 80);
    state.ev[name] = (state.ev[name] || 0) + 1;
    dirty = true;
  }
  window.krachymTrack = track;

  // ── time per section ─────────────────────────────────────
  ['scroll', 'mousemove', 'keydown', 'touchstart', 'click'].forEach(t =>
    window.addEventListener(t, () => { lastActive = Date.now(); }, { passive: true, capture: true }));

  function currentSection() {
    const y = innerHeight * 0.45;
    const els = document.querySelectorAll('header#top, section[id]');
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) return el.id;
    }
    return '';
  }
  setInterval(() => {
    if (document.hidden || Date.now() - lastActive > 120000) return; // tab hidden or nobody there for 2 min
    state.dur++;
    const s = currentSection();
    if (s) state.sec[s] = (state.sec[s] || 0) + 1;
    dirty = true;
  }, 1000);

  // ── clicks ───────────────────────────────────────────────
  document.addEventListener('click', e => {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#merch-widget')) return track('merch:klick');
    const lang = t.closest('.lang-switch [data-lang]'); if (lang) return track('lang:' + lang.dataset.lang);
    if (t.closest('.embed-load')) return track('bandcamp:load');
    const nav = t.closest('.nav-links a'); if (nav) track('nav:' + (nav.getAttribute('href') || '').replace('#', ''));
    const a = t.closest('a[href]');
    if (a) {
      const href = a.getAttribute('href') || '';
      if (a.hasAttribute('download')) return track('dl:' + href.split('/').pop());
      if (/^https?:/i.test(href)) {
        try { const h = new URL(href).hostname.replace(/^www\./, ''); if (!/krachym\.de$/.test(h)) return track('out:' + h); } catch (err) {}
      }
      if (/^mailto:/i.test(href)) return track('mail:link');
    }
  }, true);

  const rider = document.getElementById('rider-details');
  if (rider) rider.addEventListener('toggle', () => { if (rider.open) track('rider:open'); });
  document.addEventListener('submit', e => { if (e.target.closest && e.target.closest('.contact-form')) track('mail:gesendet'); }, true);

  // photos + copied links: wrap the page's functions
  function wrap(name, fn) {
    const orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () { try { fn.apply(null, arguments); } catch (e) {} return orig.apply(this, arguments); };
  }
  function wrapLater() {
    wrap('openGallery', (enc, i) => {
      let id = '';
      try { const g = JSON.parse(decodeURIComponent(enc)); id = (g[i] && g[i].id) || ''; } catch (e) {}
      track('photo:' + (id.replace(/-photo-\d+$/, '') || 'foto'));
    });
    wrap('shareLink', id => track('share:' + id));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wrapLater); else wrapLater();

  // iframes (YouTube / Bandcamp) can't be observed — but a click into one moves focus to it
  window.addEventListener('blur', () => {
    setTimeout(() => {
      const f = document.activeElement;
      if (!f || f.tagName !== 'IFRAME') return;
      const card = f.closest('.video-card');
      if (card) track('video:' + card.id.replace(/^video-/, ''));
      else if (f.closest('.bandcamp-player')) track('bandcamp:play');
    }, 0);
  });

  // ── sending ──────────────────────────────────────────────
  function send() {
    if (!dirty) return;
    dirty = false;
    const body = JSON.stringify(state);
    state.first = 0;
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(ENDPOINT, { method: 'POST', body, keepalive: true, mode: 'cors', headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }
  setTimeout(send, 2000);
  setInterval(send, 60000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) send(); });
  window.addEventListener('pagehide', send);
})();
