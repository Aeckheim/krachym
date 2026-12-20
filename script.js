// Loads content.json and populates the page dynamically

// Reliable touch detection — CSS media queries are unreliable on Android Chrome
if (navigator.maxTouchPoints > 0) {
  document.body.classList.add('touch');
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function lighten(hex, amt) {
  return '#' + hex.slice(1).match(/.{2}/g)
    .map(c => Math.min(255, parseInt(c,16) + amt).toString(16).padStart(2,'0')).join('');
}
function darken(hex, amt) { return lighten(hex, -amt); }

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  if (LANG === 'ja') return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${'日月火水木金土'[d.getDay()]}）`;
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function socialIcon(platform) {
  const icons = {
    instagram: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    facebook: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    spotify: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`,
    bandcamp: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M0 18.75l7.437-13.5H24l-7.438 13.5z"/></svg>`
  };
  return icons[platform] || '';
}

// ── Deep links ────────────────────────────────────────────────
// Every section, photo, release, video and show gets its own URL
// (krachym.de/#rider, #bio, #photo-3, #show-2025-11-22-tschoch …)
// so single parts of the page can be sent around directly.
const LINK_ALIASES = { bio: 'about', 'stage-rider': 'rider', techrider: 'rider', contact: 'imprint', datenschutz: 'privacy', 'privacy-policy': 'privacy', shows: 'live', music: 'releases', shop: 'merch', shirt: 'merch' };
const _photoLinks = {};
const _usedLinkIds = new Set();

function slugify(str) {
  return String(str || '').toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';
}

function uniqueLinkId(base) {
  let id = base, n = 2;
  while (_usedLinkIds.has(id)) id = base + '-' + n++;
  _usedLinkIds.add(id);
  return id;
}

function registerPhotoLink(id, gdata, index) {
  if (!_photoLinks[id]) _photoLinks[id] = { gdata, index };
}

function resolveLinkId(id) {
  return LINK_ALIASES[id] || id;
}

function linkUrl(id) {
  return location.origin + location.pathname + (id ? '#' + id : '');
}

function setHash(id) {
  history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
}

function shareButton(id) {
  return `<button type="button" class="share-link" onclick="event.preventDefault();event.stopPropagation();shareLink('${id}')" aria-label="${t('link.aria')}" title="${t('link.title')}">&#128279; ${t('link.btn')}</button>`;
}

let _toastTimer;
function showToast(msg) {
  const t = document.getElementById('share-toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

async function shareLink(id) {
  const url = linkUrl(id);
  // Phones: native share sheet (WhatsApp, Signal, Mail …); desktop: clipboard
  if (document.body.classList.contains('touch') && navigator.share) {
    try { await navigator.share({ title: document.title, url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast(t('toast.copied') + url.replace(/^https?:\/\//, ''));
  } catch (e) {
    window.prompt(t('prompt.copy'), url);
  }
}

function goToHash(smooth) {
  const id = resolveLinkId(decodeURIComponent(location.hash.slice(1)));
  if (!id) return;
  if (_photoLinks[id]) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'center' });
    const p = _photoLinks[id];
    openGallery(p.gdata, p.index);
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const details = el.closest('details') || el.querySelector('details');
  if (details) details.open = true;
  el.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(r => r.classList.add('visible'));
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: el.tagName === 'SECTION' ? 'start' : 'center' });
  if (el.tagName !== 'SECTION') {
    el.classList.remove('link-target-flash');
    void el.offsetWidth;
    el.classList.add('link-target-flash');
  }
}

function initDeepLinks() {
  // Copy-link button on every section heading
  document.querySelectorAll('section[id] .section-title').forEach(h => {
    const sec = h.closest('section[id]');
    if (h.querySelector('.share-link')) return;
    h.insertAdjacentHTML('beforeend', shareButton(sec.id === 'about' ? 'bio' : sec.id));
  });
  // Keep the address bar in sync when the rider is opened
  const rider = document.getElementById('rider-details');
  if (rider) rider.addEventListener('toggle', () => { if (rider.open) setHash('rider'); });

  if (location.hash) {
    goToHash(false);
    // Images above the target can still shift the layout — settle once more after load
    let userScrolled = false;
    const stop = () => { userScrolled = true; };
    ['wheel', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, stop, { once: true, passive: true }));
    const settle = () => {
      if (!userScrolled && !_photoLinks[resolveLinkId(location.hash.slice(1))]) goToHash(false);
    };
    if (document.readyState === 'complete') setTimeout(settle, 300);
    else window.addEventListener('load', settle, { once: true });
  }
  window.addEventListener('hashchange', () => goToHash(true));
}

async function loadContent() {
  applyStaticI18n();
  const res = await fetch('content.json');
  const c = await res.json();

  // Apply CSS variables from meta
  if (c.meta) {
    const root = document.documentElement;
    if (c.meta.primary_color)    root.style.setProperty('--text', c.meta.primary_color);
    if (c.meta.accent_color)     root.style.setProperty('--accent', c.meta.accent_color);
    if (c.meta.background_color) {
      const bg = c.meta.background_color;
      root.style.setProperty('--bg', bg);
      // Derive bg variants — always slightly lighter/darker blend
      root.style.setProperty('--bg-alt',  lighten(bg, -6));
      root.style.setProperty('--bg-card', lighten(bg, -12));
      // Border uses the text color at low opacity for crispness
      const tc = c.meta.primary_color || '#ffffff';
      root.style.setProperty('--border', tc + '30');
    }
    if (c.meta.font === 'sans')  root.style.setProperty('--font-serif', 'system-ui, sans-serif');
    // Heading scale
    if (c.meta.heading_scale) {
      const scales = { compact: '0.75', normal: '1', large: '1.3', xlarge: '1.6' };
      root.style.setProperty('--heading-scale', scales[c.meta.heading_scale] ?? '1');
    }
    // Section order + 3D depth planes
    // Planes cycle: front(300) > circles(200) > mid(150) > shapes(100) > back(50)
    // → sections alternate between hiding circles, showing them, and going behind everything
    // All movable sections, in their default order. section_order (dashboard) decides the
    // order; sections missing there are slotted in after their default predecessor.
    const ALL_SECTIONS = ['about', 'releases', 'videos', 'merch', 'photos', 'rider', 'live', 'media'];
    const sectionOrder = (c.meta.section_order && c.meta.section_order.length)
      ? c.meta.section_order.filter(id => ALL_SECTIONS.includes(id))
      : ALL_SECTIONS.slice();
    ALL_SECTIONS.forEach((id, i) => {
      if (sectionOrder.includes(id)) return;
      const prev = ALL_SECTIONS.slice(0, i).reverse().find(p => sectionOrder.includes(p));
      sectionOrder.splice(prev ? sectionOrder.indexOf(prev) + 1 : 0, 0, id);
    });
    const depthPlanes = [300, 50, 150, 50, 300]; // front, back, mid, back, front
    const anchor = document.getElementById('imprint');
    if (anchor) sectionOrder.forEach(id => {
      const el = document.getElementById(id);
      if (el) anchor.before(el);
    });
    sectionOrder.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.style.position = 'relative';
      el.style.zIndex   = depthPlanes[i % depthPlanes.length];
    });
    // Nav & marquee colors
    if (c.meta.nav_bg || c.meta.nav_color) {
      const nav = document.getElementById('nav');
      if (nav) {
        if (c.meta.nav_bg)    nav.style.background = c.meta.nav_bg;
        if (c.meta.nav_color) {
          nav.style.color = c.meta.nav_color;
          const logo = document.getElementById('nav-name');
          if (logo) logo.style.color = c.meta.nav_color;
          document.querySelectorAll('.nav-links li a').forEach(a => a.style.color = c.meta.nav_color);
        }
      }
      // Hero shows strip uses same colors as nav
      const strip = document.querySelector('.hero-shows-strip');
      if (strip) {
        if (c.meta.nav_bg)    strip.style.background = c.meta.nav_bg;
        if (c.meta.nav_color) strip.style.color = c.meta.nav_color;
      }
    }
    if (c.meta.marquee_bg || c.meta.marquee_color) {
      const bar = document.querySelector('.marquee-bar');
      if (bar) {
        if (c.meta.marquee_bg)   bar.style.background = c.meta.marquee_bg;
        if (c.meta.marquee_color) {
          document.querySelectorAll('.marquee-track span').forEach(s => s.style.color = c.meta.marquee_color);
        }
      }
    }
    // Section colors
    if (c.meta.sections) {
      Object.entries(c.meta.sections).forEach(([id, s]) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (s.bg)    el.style.background = s.bg;
        if (s.color) el.style.color = s.color;
      });
    }
    // Effects
    if (c.meta.effects) {
      const fx = c.meta.effects;
      if (fx.checkerboard  === false) document.body.classList.add('no-checkerboard');
      if (fx.flying_shapes === false) { const e = document.querySelector('.flying-shapes'); if (e) e.style.display = 'none'; }
      if (fx.circles       === false) { const e = document.querySelector('.deco-circles');  if (e) e.style.display = 'none'; }
      if (fx.marquee       === false) { const e = document.querySelector('.marquee-bar');   if (e) e.style.display = 'none'; }
      if (fx.glitch        === false) { const e = document.getElementById('hero-name');     if (e) e.classList.add('no-glitch'); }
    }
    // Element effects (fx-* class library)
    if (c.meta.element_effects) {
      const selectors = {
        'hero-name':      '#hero-name',
        'hero-tagline':   '#hero-tagline',
        'section-titles': '.section-title',
        'nav-logo':       '#nav-name',
        'marquee':        '#marquee-track',
        'about-text':     '#about-text',
      };
      Object.entries(c.meta.element_effects).forEach(([elemId, effects]) => {
        const sel = selectors[elemId];
        if (!sel || !effects || !effects.length) return;
        document.querySelectorAll(sel).forEach(el => {
          effects.forEach(fx => el.classList.add('fx-' + fx));
        });
      });
    }
    document.title = c.meta.title || c.artist.name;
    document.getElementById('meta-description').content = LANG === 'ja' ? t('meta.description') : (c.meta.description || '');
  }

  // Artist name
  const name = c.artist.name;
  document.getElementById('meta-title').textContent = name;
  document.getElementById('nav-name').textContent = name.toLowerCase();
  document.getElementById('hero-name').textContent = name.toLowerCase();
  document.getElementById('footer-name').textContent = name.toLowerCase();
  document.getElementById('hero-tagline').textContent = tc(c.artist.tagline);
  updateGlitch(name);
  updateMarquee(name);
  document.getElementById('about-text').textContent = tc(c.artist.about);

  // Upcoming shows strip after hero
  const todayDate = new Date(); todayDate.setHours(0,0,0,0);
  const upcoming = (c.shows && c.shows.upcoming || [])
    .filter(s => new Date(s.date + 'T00:00:00') >= todayDate)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  // All upcoming shows in the slim strip (each links to its entry in the Live list)
  const upcomingEl = document.getElementById('hero-upcoming-shows');
  if (upcomingEl && upcoming.length) {
    // Flyers of all upcoming shows in one row above the dates (one shared gallery to swipe through).
    // Only upcoming shows: after the date the show moves to "Past" and keeps its flyer in its own gallery.
    const flyers = [];
    upcoming.forEach(s => {
      const sid = 'show-' + s.date + '-' + slugify(s.venue);
      (s.photos || []).forEach((p, pi) => flyers.push({ s, p, id: sid + '-photo-' + (pi + 1) }));
    });
    const fdata = encGallery(flyers.map(f => ({ src: f.p.full || f.p.thumb, credit: f.p.credit || '', id: f.id })));
    const flyerRow = flyers.length ? `<div class="upcoming-flyers">${flyers.map((f, i) => `
      <figure class="upcoming-flyer" onclick="openGallery('${fdata}', ${i})">
        <img src="${f.p.full || f.p.thumb}" alt="${f.s.venue}, ${f.s.city}" loading="lazy">
      </figure>`).join('')}</div>` : '';
    upcomingEl.innerHTML = `
      <div class="hero-shows-strip" style="${c.meta.nav_bg ? `background:${c.meta.nav_bg};` : ''}${c.meta.nav_color ? `color:${c.meta.nav_color};` : ''}">
        ${flyerRow}
        ${upcoming.map(s => {
          const sid = 'show-' + s.date + '-' + slugify(s.venue);
          return `
          <div class="hero-show-row">
            <a href="#${sid}" class="hero-show-item">
              <span class="hero-show-date">${formatDate(s.date)}</span>
              <span class="hero-show-sep">—</span>
              <span class="hero-show-venue">${s.venue}, ${s.city}</span>
            </a>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  // Artist photo
  const photoEl = document.getElementById('about-photo');
  if (c.artist.photo) {
    photoEl.src = c.artist.photo;
    photoEl.alt = c.artist.name;
    photoEl.onerror = () => {
      photoEl.parentElement.innerHTML = `<div class="about-photo-placeholder">${t('photo.none')}</div>`;
    };
  } else {
    photoEl.parentElement.innerHTML = `<div class="about-photo-placeholder">${t('photo.none')}</div>`;
  }

  // Social links (hero + footer)
  const socialHTML = Object.entries(c.social)
    .filter(([, url]) => url)
    .map(([platform, url]) => `<a href="${url}" target="_blank" rel="noopener">${socialIcon(platform)} ${platform}</a>`)
    .join('');
  document.getElementById('social-links').innerHTML = socialHTML;
  document.getElementById('footer-social').innerHTML = socialHTML;

  // Merch: shop widget by exe.network — script only loads when the section comes near
  initMerchWidget();

  // Photos
  const photoGrid = document.getElementById('photos-grid');
  if (photoGrid && c.photos && c.photos.length) {
    const gallery = c.photos.map((p, i) => ({ src: p.src, credit: p.credit || '', id: 'photo-' + (i + 1) }));
    const gdata = encGallery(gallery);
    gallery.forEach((g, i) => registerPhotoLink(g.id, gdata, i));
    photoGrid.innerHTML = c.photos.map((p, i) =>
      `<img id="photo-${i + 1}" src="${p.src}" alt="${p.alt}" loading="lazy" onclick="openGallery('${gdata}', ${i})" />`
    ).join('');
  }

  // Releases
  const relGrid = document.getElementById('releases-grid');
  relGrid.innerHTML = c.releases.map(r => {
    const rid = uniqueLinkId('release-' + slugify(r.title));
    if (r.description) {
      // Featured layout: cover left, text right
      return `
        <div class="release-featured reveal" id="${rid}">
          <a class="release-cover-link" href="${r.link || '#'}" target="_blank" rel="noopener">
            <div class="release-cover-wrap">
              ${r.cover
                ? `<img class="release-cover" src="${r.cover}" alt="${r.title}" onerror="this.outerHTML='<div class=release-cover-placeholder>${r.title}</div>'" />`
                : `<div class="release-cover-placeholder">${r.title}</div>`}
              <div class="release-cover-badge">↗</div>
            </div>
          </a>
          <div class="release-detail reveal-right delay-1">
            <div class="release-title">${r.title}</div>
            <div class="release-meta">${r.year}${r.type ? ' · ' + tc(r.type) : ''}</div>
            <p class="release-description">${tc(r.description).replace(/\n/g, '<br>')}</p>
            ${shareButton(rid)}
            ${r.tracks && r.tracks.length ? trackPlayer(r, rid) : r.bandcamp_embed_id ? `<div class="bandcamp-player" data-src="https://bandcamp.com/EmbeddedPlayer/album=${r.bandcamp_embed_id}/size=large/bgcol=8252fe/linkcol=f5f500/tracklist=true/artwork=small/">${embedGate(r.link)}</div>` : (r.link ? `<a class="release-listen-btn" href="${r.link}" target="_blank" rel="noopener">${t('release.listen')}</a>` : '')}
          </div>
        </div>
      `;
    }
    // Standard card
    return `
      <a class="release-card" id="${rid}" href="${r.link || '#'}" target="_blank" rel="noopener">
        <div class="release-cover-wrap">
          ${r.cover
            ? `<img class="release-cover" src="${r.cover}" alt="${r.title}" onerror="this.outerHTML='<div class=release-cover-placeholder>${r.title}</div>'" />`
            : `<div class="release-cover-placeholder">${r.title}</div>`}
        </div>
        <div class="release-info">
          <div class="release-title">${r.title}</div>
          <div class="release-meta">${r.year}${r.type ? ' · ' + tc(r.type) : ''}</div>
        </div>
      </a>
    `;
  }).join('');

  try { if (localStorage.getItem('embeds-ok') === '1') document.querySelectorAll('.bandcamp-player[data-src]').forEach(loadEmbed); } catch (e) {}
  initTrackPlayers();

  // Videos
  const vidGrid = document.getElementById('videos-grid');
  vidGrid.innerHTML = c.videos.map(v => {
    const vid = uniqueLinkId('video-' + slugify(v.title));
    return `
    <div class="video-card" id="${vid}">
      <div class="video-wrapper">
        <iframe src="${v.peertube_id ? `https://archive.hitness.club/videos/embed/${v.peertube_id}?p2p=0&warningTitle=0` : `https://www.youtube-nocookie.com/embed/${v.youtube_id}`}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="video-title-row">
        <p class="video-title">${v.title}</p>
        ${shareButton(vid)}
      </div>
    </div>
  `;
  }).join('');

  // Shows — split by today's date regardless of which array they're stored in
  const allShows = [...(c.shows.upcoming || []), ...(c.shows.past || [])];
  const showToday = new Date(); showToday.setHours(0,0,0,0);
  const upcomingShows = allShows
    .filter(s => new Date(s.date + 'T00:00:00') >= showToday)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const pastShows = allShows
    .filter(s => new Date(s.date + 'T00:00:00') < showToday)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  // withIds=false for the second listing of the same shows (ids/deep links must exist only once)
  function renderShows(shows, containerId, withIds = true) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!shows || shows.length === 0) {
      el.innerHTML = `<p class="no-shows">${t('live.none')}</p>`;
      return;
    }
    el.innerHTML = shows.map(s => {
      const sid = s._linkId;
      const gallery = (s.photos || []).map((p, pi) => ({ src: p.full || p.thumb, credit: p.credit || '', id: sid + '-photo-' + (pi + 1) }));
      const gdata = encGallery(gallery);
      if (withIds) gallery.forEach((g, gi) => registerPhotoLink(g.id, gdata, gi));
      const photoCircles = (s.photos || []).map((p, pi) => `<div class="show-photo" onclick="openGallery('${gdata}', ${pi})"><img class="show-photo-thumb" src="${p.thumb}" alt="${s.venue} ${pi+1}" loading="lazy"><img class="show-photo-big" src="${p.full || p.thumb}" alt="" loading="lazy"></div>`).join('');
      return `
      <div class="show-item"${withIds ? ` id="${sid}"` : ''}>
        <div class="show-date">${formatDate(s.date)}</div>
        <div class="show-info">
          <div class="show-venue-row">
            <span class="show-venue-text">${s.venue}${s.note ? ' <span class="show-note">' + s.note + '</span>' : ''}</span>
            ${photoCircles}
          </div>
          <div class="show-city">${s.city}${s.country ? ', ' + (LANG === 'ja' && I18N.ja['country.' + s.country] ? I18N.ja['country.' + s.country] : s.country) : ''}</div>
          ${lineupHtml(s.lineup)}
        </div>
        <div class="show-tickets">
          ${s.tickets ? `<a href="${s.tickets}" target="_blank" rel="noopener">${t('live.tickets')}</a>` : ''}
          ${shareButton(sid)}
        </div>
      </div>
    `;
    }).join('');
  }
  // Stable deep-link id per show: show-<date>-<venue>
  allShows.forEach(s => { s._linkId = uniqueLinkId('show-' + s.date + '-' + slugify(s.venue)); });

  // Upcoming shows section at the top: large flyers/photos + list. Hidden when nothing is coming up.
  renderShows(upcomingShows, 'shows-upcoming');
  renderShows(pastShows, 'shows-past');


  // Activate show item closest to screen center on scroll (touch devices only)
  const showsPastEl = document.getElementById('shows-past');
  let showsSectionVisible = false;

  const updateActiveShow = () => {
    const items = document.querySelectorAll('#shows-past .show-item');
    if (!items.length) return;
    if (!showsSectionVisible) {
      items.forEach(el => el.classList.remove('active'));
      return;
    }
    const mid = window.innerHeight / 2;
    let closest = null, minDist = Infinity;
    items.forEach(el => {
      const r = el.getBoundingClientRect();
      const dist = Math.abs((r.top + r.bottom) / 2 - mid);
      if (dist < minDist) { minDist = dist; closest = el; }
    });
    items.forEach(el => el.classList.toggle('active', el === closest));
  };

  new IntersectionObserver(entries => {
    showsSectionVisible = entries[0].isIntersecting;
    updateActiveShow();
  }, { threshold: 0.05 }).observe(showsPastEl);

  window.addEventListener('scroll', updateActiveShow, { passive: true });

  // Next gig in marquee — must insert into BOTH halves (animation moves -50% of track width)
  const today = new Date(); today.setHours(0,0,0,0);
  const nextGig = (c.shows.upcoming || [])
    .filter(s => new Date(s.date + 'T00:00:00') >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
  if (nextGig) {
    const gigText = `${t('marquee.next')}${LANG === 'ja' ? '' : ' '}${formatDate(nextGig.date)} — ${nextGig.venue}, ${nextGig.city}`;
    const gigSpan = `<span class="sep"> ★ </span><span class="marquee-gig">${gigText}</span>`;
    const track = document.getElementById('marquee-track');
    const name2 = document.getElementById('marquee-name2');
    if (track && name2) {
      // Insert at end of first half (before duplicate copy)
      name2.insertAdjacentHTML('beforebegin', gigSpan);
      // Insert at end of second half (at track end)
      track.insertAdjacentHTML('beforeend', gigSpan);
    }
  }

  // Imprint
  const imp = c.imprint;
  document.getElementById('imprint-content').innerHTML = `
    <p>${imp.name}</p>
    <p>${tc(imp.address)}</p>
    ${imp.text ? `<p style="margin-top:1rem">${imp.text}</p>` : ''}
    <form class="contact-form" onsubmit="sendContactForm(event,'${imp.email}')">
      <input type="text" name="name" placeholder="${t('form.name')}" required>
      <input type="email" name="from" placeholder="${t('form.email')}" required>
      <textarea name="message" placeholder="${t('form.message')}" rows="4" required></textarea>
      ${t('form.hint') ? `<p class="form-hint">${t('form.hint')}</p>` : ''}
      <button type="submit">${t('form.send')}</button>
    </form>
  `;
}

// Nav scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile nav toggle
document.querySelector('.nav-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});



// Scroll reveal (IntersectionObserver)
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

function initReveal() {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });
}

// Update hero h1 data-text when name loads
function updateGlitch(name) {
  const h1 = document.getElementById('hero-name');
  if (h1) h1.setAttribute('data-text', name.toLowerCase());
}

// Update marquee with artist name
function updateMarquee(name) {
  ['marquee-name', 'marquee-name2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = name.toLowerCase();
  });
}

loadContent().then(() => {
  buildDividers();
  initReveal();
  initDeepLinks();
});

// ── Section edges ──
// Edges between the page blocks like in the booking mail: zigzag, checkerboard, waves, sometimes straight.
// No extra strips: the block that lies on top (higher z-index) gets a shaped edge via CSS mask and
// reaches a few pixels into its neighbour. So the block's own background, grain, gradients and
// animations continue right into the teeth/waves. Shapes are SVG -> smooth, anti-aliased edges.
const EDGE_TYPES = ['straight', 'checker', 'sine', 'straight', 'sine', 'straight', 'checker', 'sine'];
let _edgeResize;
window.addEventListener('resize', () => { clearTimeout(_edgeResize); _edgeResize = setTimeout(buildDividers, 250); });
// Seeded random numbers: every edge looks irregular, but the same on every visit
function edgeRng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const EDGE_H = { zigzag: 48, sine: 22, checker: 64 };
// SVG for one edge over the full width W; filled area = part of the block inside the edge zone (height H).
// Built for side 'top' (block below, reaching up); for 'bottom' it is mirrored vertically.
function edgeSvg(type, side, W, seed) {  // W may be changed (sine: one period)
  const H = EDGE_H[type], r = edgeRng(seed), rnd = (a, b) => a + r() * (b - a);
  let d = '';
  if (type === 'zigzag') {            // teeth of different width and length; one tile of ~700px repeats (so it can drift)
    const teeth = [];
    let sum = 0;
    while (sum < 700) {
      const long = r() < 0.3;
      const t = { h: long ? rnd(H * 0.6, H) : rnd(H * 0.12, H * 0.45), w: long ? rnd(14, 34) : rnd(10, 40), p: rnd(0.3, 0.7) };
      teeth.push(t); sum += t.w;
    }
    const P = Math.round(sum), k = P / sum;   // stretch to a whole-pixel tile
    d = `M-2 ${H}L0 ${H}`;
    let x = 0;
    teeth.forEach(t => { const w = t.w * k; d += `L${(x + w * t.p).toFixed(2)} ${(H - t.h).toFixed(2)}L${(x + w).toFixed(2)} ${H}`; x += w; });
    d += `L${P + 2} ${H}Z`;
    W = P;
  } else if (type === 'sine') {       // long, flat sine curve going up and down; one period = one tile
    const A = H / 2 - 1, L = Math.round(rnd(380, 560));
    // drawn slightly past both tile borders (clipped by the viewBox) so repeated tiles join without seams
    const n = Math.ceil(L / 4);
    d = `M-2 ${H}`;
    for (let i = -1; i <= n + 1; i++) { const x = i * L / n; d += `L${x.toFixed(2)} ${(H / 2 + A * Math.sin(x / L * Math.PI * 2)).toFixed(2)}`; }
    d += `L${L + 2} ${H}Z`;
    W = L;
  } else if (type === 'checker') {    // two even rows of equal squares, straight
    const q = H / 2;
    for (let x = 0, i = 0; x < W; x += q, i++) {
      d += `M${x} ${i % 2 ? 0 : q}h${q}v${q}h-${q}Z`;
    }
  }
  const flip = side === 'bottom' ? ` transform='matrix(1 0 0 -1 0 ${H})'` : '';
  return [`<path${flip} d='${d}'/>`, W, H];
}
function edgeUrl(markup, w, h) {
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}' preserveAspectRatio='none'>${markup}</svg>`)}")`;
}
function buildDividers() {
  const blocks = [document.getElementById('top'), document.querySelector('#hero-upcoming-shows .hero-shows-strip'),
    ...document.querySelectorAll('body > section.section'), document.querySelector('footer.footer')]
    .filter(el => el && el.offsetHeight > 0 && getComputedStyle(el).display !== 'none');
  // reset from an earlier run (palette change)
  blocks.forEach(el => {
    if (el._edgeAnim) { el._edgeAnim.cancel(); el._edgeAnim = null; }
    ['mask', 'webkitMask', 'maskImage', 'webkitMaskImage', 'maskPosition', 'webkitMaskPosition', 'maskSize', 'webkitMaskSize',
     'maskRepeat', 'webkitMaskRepeat', 'marginTop', 'marginBottom', 'paddingTop', 'paddingBottom', 'borderTop', 'borderBottom'].forEach(k => el.style[k] = '');
  });
  const zOf = el => { const z = parseInt(getComputedStyle(el).zIndex, 10); return isNaN(z) ? 0 : z; };
  const edges = new Map(); // el -> {top:[type], bottom:[type]}
  const pageBg = getComputedStyle(document.body).backgroundColor;
  const bgOf = el => {
    const c = getComputedStyle(el).backgroundColor;
    return (!c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)') ? pageBg : c;
  };
  let n = 0;
  for (let i = 1; i < blocks.length; i++) {
    const above = blocks[i - 1], below = blocks[i];
    if (bgOf(above) === bgOf(below)) continue; // same colour: a shape would be invisible -> straight
    const type = EDGE_TYPES[n++ % EDGE_TYPES.length];
    if (type === 'straight') continue;
    above.style.borderBottom = 'none';
    below.style.borderTop = 'none';
    // the block painted on top carries the shape (equal z: the later one paints on top)
    const owner = zOf(below) >= zOf(above) ? below : above;
    const side = owner === below ? 'top' : 'bottom';
    if (!edges.has(owner)) edges.set(owner, {});
    edges.get(owner)[side] = { type, seed: 1000 + i * 77 };
  }
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  growEls.length = 0;
  edges.forEach((e, el) => {
    const W = Math.ceil(el.offsetWidth);
    const img = [], pos = [], size = [], rep = [];
    let th = 0, bh = 0;
    const sines = []; // {i, side, w, h} for the waver animation
    const grow = []; // zigzag layers whose spikes get longer while scrolling
    ['top', 'bottom'].forEach(side => {
      if (!e[side]) return;
      const type = e[side].type;
      const [m, w, h] = edgeSvg(type, side, W, e[side].seed);
      const tiled = type === 'sine' || type === 'zigzag';
      // zigzag: reserve a tall zone up front, the spikes grow into it on scroll (no layout jump)
      const zone = type === 'zigzag' ? ZIGZAG_MAX : h;
      if (side === 'top') th = zone; else bh = zone;
      if (type === 'sine') sines.push({ i: img.length, side, w, h });
      if (type === 'zigzag') grow.push({ i: img.length, side, w, h, zone });
      img.push(edgeUrl(m, w, h));
      pos.push(`left 0px ${side} ${zone - h}px`);
      size.push(tiled ? `${w}px ${h}px` : `100% ${h}px`);
      rep.push(tiled ? 'repeat-x' : 'no-repeat');
      el.style[side === 'top' ? 'marginTop' : 'marginBottom'] = `-${zone}px`;
      const pk = side === 'top' ? 'paddingTop' : 'paddingBottom';
      el.style[pk] = `${parseFloat(getComputedStyle(el)[pk]) + zone}px`;
    });
    // solid part reaches 1px into each edge zone -> no hairline gap between the layers
    const ot = th ? 1 : 0, ob = bh ? 1 : 0;
    img.push('linear-gradient(#000 0 0)'); pos.push(`left 0px top ${th - ot}px`);
    size.push(`100% calc(100% - ${th + bh - ot - ob}px)`); rep.push('no-repeat');
    const set = (k, v) => { el.style[k] = v; el.style['webkit' + k[0].toUpperCase() + k.slice(1)] = v; };
    set('maskImage', img.join(', ')); set('maskPosition', pos.join(', '));
    set('maskSize', size.join(', ')); set('maskRepeat', rep.join(', '));
    if (grow.length) { el._edgeGrow = { pos, size, grow }; growEls.push(el); }
    // Sine and zigzag edges waver: drift sideways and slowly get flatter / higher again
    if (sines.length && !still) {
      const frames = [];
      for (let f = 0; f <= 8; f++) {
        const t = f / 8, P = pos.slice(), S = size.slice();
        sines.forEach(({ i, side, w, h }, k) => {
          const hh = h * (0.7 + 0.3 * Math.cos(t * Math.PI * 2 + k));   // breathe 70..100 %
          const x = (k % 2 ? -1 : 1) * t * w;                              // one period per cycle
          P[i] = `left ${x.toFixed(1)}px ${side} ${(h - hh).toFixed(1)}px`;
          S[i] = `${w}px ${hh.toFixed(1)}px`;
        });
        frames.push({ maskPosition: P.join(', '), webkitMaskPosition: P.join(', '), maskSize: S.join(', '), webkitMaskSize: S.join(', ') });
      }
      el._edgeAnim = el.animate(frames, { duration: 16000, iterations: Infinity });
    }
  });
  updateEdgeGrow();
}

// Zigzag spikes get longer while scrolling down, up to very long (ZIGZAG_MAX px)
const ZIGZAG_MAX = 340;
const growEls = [];
function updateEdgeGrow() {
  if (!growEls.length) return;
  const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 1.2)));
  const ease = p * p * (3 - 2 * p);
  growEls.forEach(el => {
    const g = el._edgeGrow, P = g.pos.slice(), S = g.size.slice();
    g.grow.forEach(({ i, side, w, h, zone }) => {
      const hh = h + (zone - h) * ease;
      P[i] = `left 0px ${side} ${(zone - hh).toFixed(1)}px`;
      S[i] = `${w}px ${hh.toFixed(1)}px`;
    });
    const ps = P.join(', '), ss = S.join(', ');
    el.style.maskPosition = ps; el.style.webkitMaskPosition = ps;
    el.style.maskSize = ss; el.style.webkitMaskSize = ss;
  });
}
let _growTick = false;
window.addEventListener('scroll', () => {
  if (_growTick) return; _growTick = true;
  requestAnimationFrame(() => { updateEdgeGrow(); _growTick = false; });
}, { passive: true });

// Cookie banner
(function() {
  const banner = document.getElementById('cookie-banner');
  const btn    = document.getElementById('cookie-accept');
  if (!banner || !btn) return;
  if (localStorage.getItem('cookie-ok')) {
    banner.classList.add('hidden');
    return;
  }
  btn.addEventListener('click', () => {
    localStorage.setItem('cookie-ok', '1');
    banner.classList.add('hidden');
  });
})();

// Circles: staggered scroll-reveal + parallax at different speeds
function initCircles() {
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const layers = [
    { selector: '.deco-circle-1', vy: 0.55, triggerAt: 60   },
    { selector: '.deco-circle-4', vy: 0.4,  triggerAt: 180  },
    { selector: '.deco-circle-3', vy: 0.25, triggerAt: 340  },
    { selector: '.deco-circle-2', vy: 0.12, triggerAt: 520  },
  ].map(({ selector, vy, triggerAt }) => ({
    el: document.querySelector(selector), vy, triggerAt, shown: false
  }));

  // On mobile: parallax at reduced speeds + fade out after hero
  if (isMobile) {
    layers.forEach(({ el }) => { if (el) el.classList.add('visible'); });
    const hero = document.getElementById('top');
    const circlesEl = document.querySelector('.deco-circles');
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const heroH = hero ? hero.offsetHeight : window.innerHeight;
        // Parallax movement at each circle's own speed
        layers.forEach(({ el, vy }) => {
          if (el) el.style.transform = `translateY(${y * vy * 0.5}px)`;
        });
        // Fade out: half visible in videos section, gone after it
        const videosEl = document.getElementById('videos');
        const fadeStart = videosEl ? videosEl.offsetTop : heroH * 3;
        const fadeEnd = videosEl ? videosEl.offsetTop + videosEl.offsetHeight : heroH * 5;
        const fade = Math.max(0, 1 - (y - fadeStart) / (fadeEnd - fadeStart));
        if (circlesEl) circlesEl.style.opacity = Math.min(1, fade);
        ticking = false;
      });
    }, { passive: true });
    return;
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      layers.forEach(({ el, vy, triggerAt, shown }, i) => {
        if (!el) return;
        if (!shown && y >= triggerAt) {
          el.classList.add('visible');
          layers[i].shown = true;
        }
        el.style.transform = `translateY(${y * vy}px)`;
      });
      ticking = false;
    });
  }, { passive: true });
}

initCircles();

// Checkerboard: grows + fades, reappears + shrinks in LIVE section
(function() {
  const el = document.getElementById('checker-bg');
  if (!el) return;
  function update() {
    const y = window.scrollY;
    const liveEl = document.getElementById('live');
    const liveTop = liveEl ? liveEl.offsetTop - 100 : Infinity;
    if (y >= liveTop) {
      const progress = y - liveTop;
      const size = Math.max(20, 300 - progress * 0.2);
      const shrinkProgress = Math.max(0, 1 - (size - 20) / 280);
      const opacity = Math.min(0.9, progress * 0.003) * (1 - shrinkProgress);
      el.style.backgroundSize = `${size}px ${size}px`;
      el.style.backgroundPosition = 'left center';
      el.style.opacity = opacity;
    } else {
      const size = 120 + y * 0.12;
      const opacity = Math.max(0, 1 - y * 0.0006);
      el.style.backgroundSize = `${size}px ${size}px`;
      el.style.backgroundPosition = 'center center';
      el.style.opacity = opacity;
    }
  }
  window.addEventListener('scroll', update, { passive: true });
})();

function sendContactForm(e, toEmail) {
  e.preventDefault();
  const f = e.target;
  const name = f.name.value;
  const from = f.from.value;
  const msg = f.message.value;
  const subject = encodeURIComponent(t('mail.subject', { name }));
  const body = encodeURIComponent(`${t('mail.from')}: ${name} <${from}>\n\n${msg}`);
  window.location.href = `mailto:${toEmail}?subject=${subject}&body=${body}`;
}

function initMerchWidget() {
  const box = document.getElementById('merch-widget');
  if (!box) return;
  let loaded = false;
  const load = () => {
    if (loaded) return; loaded = true;
    const sc = document.createElement('script');
    sc.src = 'https://widget.exe.network/widget.js'; sc.async = true;
    document.body.appendChild(sc);
  };
  if (location.hash === '#merch' || !('IntersectionObserver' in window)) return load();
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '800px 0px' });
  io.observe(box);
}

// ── Own music player (songs hosted on this site: no third party, no consent needed) ──
// Track list + cover show at once; an audio file only loads when it is played.
const _kpTracks = {};
const fmtTime = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function trackPlayer(r, rid) {
  _kpTracks[rid] = r.tracks;
  const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<div class="kplayer" data-rid="${rid}">
      <div class="kp-now">
        <button type="button" class="kp-play" aria-label="play"><span class="kp-ico">&#9654;</span></button>
        <div class="kp-info">
          <div class="kp-title">${esc(r.tracks[0].title)}</div>
          <div class="kp-bar"><div class="kp-fill"></div></div>
          <div class="kp-time"><span class="kp-cur">0:00</span> / <span class="kp-dur">${fmtTime(r.tracks[0].duration)}</span></div>
        </div>
      </div>
      <ol class="kp-list">${r.tracks.map((tr, i) => `
        <li><button type="button" class="kp-track${i === 0 ? ' active' : ''}" data-i="${i}">
          <span class="kp-n">${i + 1}</span><span class="kp-t">${esc(tr.title)}</span><span class="kp-d">${fmtTime(tr.duration)}</span>
        </button></li>`).join('')}
      </ol>
      ${r.link ? `<a class="kp-buy" href="${r.link}" target="_blank" rel="noopener">${t('player.buy')}</a>` : ''}
      <audio preload="none"></audio>
    </div>`;
}
function initTrackPlayers() {
  document.querySelectorAll('.kplayer').forEach(box => {
    const tracks = _kpTracks[box.dataset.rid] || [];
    const audio = box.querySelector('audio'), playBtn = box.querySelector('.kp-play');
    const title = box.querySelector('.kp-title'), fill = box.querySelector('.kp-fill');
    const cur = box.querySelector('.kp-cur'), dur = box.querySelector('.kp-dur');
    const rows = [...box.querySelectorAll('.kp-track')];
    let idx = 0;
    const select = (i, autoplay) => {
      idx = (i + tracks.length) % tracks.length;
      rows.forEach((r, k) => r.classList.toggle('active', k === idx));
      title.textContent = tracks[idx].title;
      dur.textContent = fmtTime(tracks[idx].duration);
      cur.textContent = '0:00'; fill.style.width = '0%';
      audio.src = tracks[idx].src;
      if (autoplay) audio.play().catch(() => {});
    };
    playBtn.addEventListener('click', () => {
      if (!audio.getAttribute('src')) return select(idx, true);
      audio.paused ? audio.play().catch(() => {}) : audio.pause();
    });
    rows.forEach((r, i) => r.addEventListener('click', () => {
      if (i === idx && audio.getAttribute('src')) { audio.paused ? audio.play().catch(() => {}) : audio.pause(); }
      else select(i, true);
    }));
    audio.addEventListener('play', () => {
      document.querySelectorAll('.kplayer audio').forEach(a => { if (a !== audio) a.pause(); });
      box.classList.add('playing'); playBtn.firstChild.innerHTML = '&#10074;&#10074;'; playBtn.setAttribute('aria-label', 'pause');
    });
    audio.addEventListener('pause', () => { box.classList.remove('playing'); playBtn.firstChild.innerHTML = '&#9654;'; playBtn.setAttribute('aria-label', 'play'); });
    audio.addEventListener('timeupdate', () => {
      const d = audio.duration || tracks[idx].duration;
      cur.textContent = fmtTime(audio.currentTime);
      fill.style.width = (d ? audio.currentTime / d * 100 : 0) + '%';
    });
    audio.addEventListener('ended', () => { if (idx < tracks.length - 1) select(idx + 1, true); });
    box.querySelector('.kp-bar').addEventListener('click', e => {
      if (!audio.getAttribute('src')) select(idx, false);
      const rect = e.currentTarget.getBoundingClientRect();
      const d = audio.duration || tracks[idx].duration;
      audio.currentTime = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * d;
      audio.play().catch(() => {});
    });
  });
}

// Bandcamp player only loads after a click (it brings Google Analytics along).
// "always load" is remembered in this browser.
function embedGate(link) {
  return `<div class="embed-gate">
      <button type="button" class="rider-btn embed-load" onclick="loadEmbed(this.closest('.bandcamp-player'))">&#9654; ${t('embed.load')}</button>
      <label class="embed-remember"><input type="checkbox"> ${t('embed.remember')}</label>
      <p class="embed-note">${t('embed.note')}</p>
      ${link ? `<a class="embed-direct" href="${link}" target="_blank" rel="noopener">${t('release.listen')}</a>` : ''}
    </div>`;
}

function loadEmbed(box) {
  if (!box || !box.dataset.src) return;
  const remember = box.querySelector('.embed-remember input');
  if (remember && remember.checked) { try { localStorage.setItem('embeds-ok', '1'); } catch (e) {} }
  box.innerHTML = `<iframe style="border:0;width:100%;height:330px" src="${box.dataset.src}" seamless title="Bandcamp"></iframe>`;
  delete box.dataset.src;
}

// Other acts on the bill: "+ Band A + Band B" (each linked to its music if a URL is given)
function lineupHtml(lineup) {
  const acts = (lineup || []).filter(b => b && b.name);
  if (!acts.length) return '';
  const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return '<div class="show-lineup">' + acts.map(b => '<span class="show-lineup-plus">+</span> ' +
    (b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.name)}</a>` : `<span>${esc(b.name)}</span>`)
  ).join(' ') + '</div>';
}

// Encode a photo gallery [{src, credit}] for safe use inside a single-quoted onclick attribute.
function encGallery(arr) {
  return encodeURIComponent(JSON.stringify(arr)).replace(/'/g, '%27');
}

let _lbGallery = [];
let _lbIndex = 0;
let _lbPrevHash = '';

function shareLightbox() {
  const item = _lbGallery[_lbIndex] || {};
  if (item.id) shareLink(item.id);
}

// Download the current photo. Fetch as blob so it also works for cross-origin
// images (where the <a download> attribute is ignored); fall back to a new tab.
async function downloadLightbox() {
  const item = _lbGallery[_lbIndex] || {};
  if (!item.src) return;
  const base = item.id ? 'krachym-' + item.id : decodeURIComponent(item.src.split('/').pop().split('?')[0]).replace(/\.\w{2,4}$/, '');
  const name = (base + (item.credit ? '_foto-' + item.credit : '')).replace(/[^\w-]+/g, '_');
  try {
    const res = await fetch(item.src);
    if (!res.ok) throw new Error(res.status);
    const blob = await res.blob();
    const ext = (blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name + '.' + ext;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  } catch (e) {
    window.open(item.src, '_blank', 'noopener');
  }
}

// Open a gallery of photos starting at a given index. `encoded` comes from encGallery().
function openGallery(encoded, index) {
  try { _lbGallery = JSON.parse(decodeURIComponent(encoded)); }
  catch (e) { _lbGallery = []; }
  _lbIndex = index || 0;
  if (document.getElementById('lightbox').style.display !== 'flex') _lbPrevHash = _photoLinks[resolveLinkId(location.hash.slice(1))] ? '' : location.hash;
  _renderLightbox();
  document.getElementById('lightbox').style.display = 'flex';
  document.addEventListener('keydown', _lbKeyHandler);
}

// Back-compat single-image entry point. `credit` may be plain or encodeURIComponent-encoded.
function openLightbox(src, credit) {
  let c = credit || '';
  try { if (c) c = decodeURIComponent(c); } catch (e) {}
  openGallery(encGallery([{ src: src, credit: c }]), 0);
}

function lightboxStep(dir) {
  if (_lbGallery.length < 2) return;
  _lbIndex = (_lbIndex + dir + _lbGallery.length) % _lbGallery.length;
  _renderLightbox();
}

function _renderLightbox() {
  const item = _lbGallery[_lbIndex] || {};
  document.getElementById('lightbox-img').src = item.src || '';
  const shareBtn = document.getElementById('lightbox-share');
  if (shareBtn) shareBtn.style.display = item.id ? 'block' : 'none';
  const dlBtn = document.getElementById('lightbox-download');
  if (dlBtn) dlBtn.style.display = item.src ? 'block' : 'none';
  if (item.id) setHash(item.id);
  const cap = document.getElementById('lightbox-credit');
  if (cap) {
    cap.textContent = item.credit ? '📷 ' + item.credit : '';
    cap.style.display = item.credit ? 'block' : 'none';
  }
  const multi = _lbGallery.length > 1;
  const counter = document.getElementById('lightbox-counter');
  if (counter) {
    counter.textContent = multi ? (_lbIndex + 1) + ' / ' + _lbGallery.length : '';
    counter.style.display = multi ? 'block' : 'none';
  }
  ['lightbox-prev', 'lightbox-next'].forEach(id => {
    const b = document.getElementById(id);
    if (b) b.style.display = multi ? 'flex' : 'none';
  });
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
  setHash(_lbPrevHash ? _lbPrevHash.slice(1) : '');
  document.removeEventListener('keydown', _lbKeyHandler);
}

function _lbKeyHandler(e) {
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowLeft') lightboxStep(-1);
  else if (e.key === 'ArrowRight') lightboxStep(1);
}

// Butterfly: tap/click a butterfly to spawn a duplicate at a random spot,
// with a little pop-in animation. The new butterflies then fly freely around
// the screen. Works on PC, Android and iPhone (click fires on tap too).
// Capped so the page can't get flooded.
(function initButterflyClone() {
  const BUTTERFLY_SRC = 'images/butterfly.gif';
  const MAX_BUTTERFLIES = 50;
  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const flyers = [];   // butterflies currently flying around
  let count = 0;
  let rafId = null;
  let lastT = 0;

  function spawnButterfly() {
    if (count >= MAX_BUTTERFLIES) return;
    count++;

    // Size matches the CSS (~64px), shrink a bit on small screens.
    const size = window.innerWidth < 600 ? 48 : 64;
    const margin = size;
    const x = margin + Math.random() * Math.max(0, window.innerWidth  - margin * 2);
    const y = margin + Math.random() * Math.max(0, window.innerHeight - margin * 2);

    const b = document.createElement('img');
    b.src = BUTTERFLY_SRC;
    b.alt = '';
    b.className = 'butterfly-clone';
    b.setAttribute('aria-hidden', 'true');
    b.style.width = size + 'px';
    b.style.left = (x - size / 2) + 'px';
    b.style.top  = (y - size / 2) + 'px';
    document.body.appendChild(b);

    if (reduceMotion) return;  // respect users who prefer no motion

    // Once the pop-in finishes, hand the butterfly over to the flight loop.
    b.addEventListener('animationend', function onPop() {
      b.removeEventListener('animationend', onPop);
      b.style.animation = 'none';           // stop the CSS pop animation
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 0.9;
      flyers.push({
        el: b,
        size,
        anchorX: x - size / 2,   // its left/top in px; movement is a transform offset
        anchorY: y - size / 2,
        tx: 0, ty: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      });
      startFlightLoop();
    });
  }

  // Single shared animation loop drives every flying butterfly (cheap on mobile).
  function startFlightLoop() {
    if (rafId !== null) return;
    lastT = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function tick(now) {
    const dt = Math.min(50, now - lastT) / 16.67;  // ~1 per frame at 60fps
    lastT = now;
    const W = window.innerWidth;
    const H = window.innerHeight;

    for (const f of flyers) {
      // Gentle random steering for an organic, wandering flight.
      f.vx += (Math.random() - 0.5) * 0.18;
      f.vy += (Math.random() - 0.5) * 0.18;
      const sp = Math.hypot(f.vx, f.vy);
      const max = 2.4;
      if (sp > max) { f.vx = f.vx / sp * max; f.vy = f.vy / sp * max; }

      f.tx += f.vx * dt;
      f.ty += f.vy * dt;

      // Bounce off the viewport edges.
      const minX = -f.anchorX, maxX = W - f.size - f.anchorX;
      const minY = -f.anchorY, maxY = H - f.size - f.anchorY;
      if (f.tx < minX) { f.tx = minX; f.vx = Math.abs(f.vx); }
      else if (f.tx > maxX) { f.tx = maxX; f.vx = -Math.abs(f.vx); }
      if (f.ty < minY) { f.ty = minY; f.vy = Math.abs(f.vy); }
      else if (f.ty > maxY) { f.ty = maxY; f.vy = -Math.abs(f.vy); }

      const dir  = f.vx < 0 ? -1 : 1;                       // face flight direction
      const tilt = Math.max(-14, Math.min(14, f.vy * 5));   // tilt up/down a little
      f.el.style.transform =
        `translate(${f.tx}px, ${f.ty}px) scaleX(${dir}) rotate(${tilt}deg)`;
    }

    rafId = requestAnimationFrame(tick);
  }

  // Delegated click handler covers the original flying butterfly and all clones.
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (t && t.classList &&
        (t.classList.contains('shape-butterfly') || t.classList.contains('butterfly-clone'))) {
      spawnButterfly();
    }
  });
})();

// Reactive cursor: a pixel block that trails the mouse with easing and grows
// over clickable elements. Desktop only (skips touch + reduced-motion users).
(function initReactiveCursor() {
  const fine   = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduce) return;

  const dot = document.createElement('div');
  dot.id = 'cursor-dot';
  dot.setAttribute('aria-hidden', 'true');
  const ring = document.createElement('div');
  ring.id = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let dx = mx, dy = my;   // dot — follows quickly
  let rx = mx, ry = my;   // ring — lags further behind

  document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });

  (function loop() {
    dx += (mx - dx) * 0.28;
    dy += (my - dy) * 0.28;
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    dot.style.transform  = `translate(${dx}px, ${dy}px)`;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  })();

  // Grow the cursor over interactive things
  const hoverSel = 'a, button, input, textarea, .photos-grid img, .show-photo, ' +
                   '.upcoming-flyer img, .video-card, .release-card, ' +
                   '.release-cover-link, .shape-butterfly, .butterfly-clone';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest && e.target.closest(hoverSel)) {
      dot.classList.add('cursor-hover');
      ring.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest && e.target.closest(hoverSel)) {
      dot.classList.remove('cursor-hover');
      ring.classList.remove('cursor-hover');
    }
  });
})();

// About section: interactive Perlin-noise displacement ("goo") that melts the
// content based on where the mouse is. Mouse X/Y drive the noise frequency,
// Y also drives how hard it gets mushed. Eases back to crisp when you leave.
(function initAboutGoo() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const section   = document.getElementById('about');
  const container = section && section.querySelector('.container');
  const turb = document.getElementById('about-turb');
  const disp = document.getElementById('about-disp');
  if (!section || !container || !turb || !disp) return;

  let active = false, raf = null;
  let curScale = 0, tgtScale = 0;
  let curFx = 0.01, tgtFx = 0.01;
  let curFy = 0.01, tgtFy = 0.01;

  function onMove(e) {
    const r = section.getBoundingClientRect();
    const mx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const my = Math.min(1, Math.max(0, (e.clientY - r.top)  / r.height));
    tgtFx = 0.006 + mx * 0.05;   // horizontal position → noise frequency X
    tgtFy = 0.006 + my * 0.05;   // vertical position   → noise frequency Y
    tgtScale = 35 + my * 90;     // lower in the section = more brutal mush
  }
  function loop() {
    curScale += (tgtScale - curScale) * 0.12;
    curFx    += (tgtFx    - curFx)    * 0.12;
    curFy    += (tgtFy    - curFy)    * 0.12;
    disp.setAttribute('scale', curScale.toFixed(2));
    turb.setAttribute('baseFrequency', curFx.toFixed(4) + ' ' + curFy.toFixed(4));
    if (active || curScale > 0.4) {
      raf = requestAnimationFrame(loop);
    } else {
      curScale = 0;
      disp.setAttribute('scale', '0');
      container.classList.remove('distorting');
      raf = null;
    }
  }
  section.addEventListener('mouseenter', () => {
    active = true;
    container.classList.add('distorting');
    if (!raf) raf = requestAnimationFrame(loop);
  });
  section.addEventListener('mousemove', onMove, { passive: true });
  section.addEventListener('mouseleave', () => {
    active = false;
    tgtScale = 0;
    if (!raf) raf = requestAnimationFrame(loop);
  });
})();

// Per-section grain dampening: ease the global grain down while the Releases
// section is centred in view (0.8 everywhere else, 0.2 over Releases).
(function initReleasesGrain() {
  const grain    = document.getElementById('grain');
  const releases = document.getElementById('releases');
  if (!grain || !releases) return;
  const STRONG = '0.8';   // matches the default #grain opacity
  const SOFT   = '0.2';
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { grain.style.opacity = e.isIntersecting ? SOFT : STRONG; });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
  obs.observe(releases);
})();

// Scroll progress bar: a thin glitch-coloured bar that fills as you scroll.
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  function update() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (window.scrollY || h.scrollTop) / max : 0;
    bar.style.width = (pct * 100) + '%';
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// Lo-fi 3D cubes: clicking one cycles the whole page's colour palette.
(function initPaletteCubes() {
  const root = document.documentElement;
  const palettes = [
    { body:'#f40006', sectionBg:'#8252fe', sectionText:'#f5f500', accent:'#07fae8', navBg:'#8252fe', navText:'#f5f500' },
    { body:'#0a0aff', sectionBg:'#f5f500', sectionText:'#000000', accent:'#ff2600', navBg:'#000000', navText:'#f5f500' },
    { body:'#00f0ff', sectionBg:'#ff2600', sectionText:'#ffffff', accent:'#0a0aff', navBg:'#000000', navText:'#00f0ff' },
    { body:'#000000', sectionBg:'#f5f500', sectionText:'#000000', accent:'#ff2600', navBg:'#f5f500', navText:'#000000' },
    { body:'#f5f500', sectionBg:'#000000', sectionText:'#f5f500', accent:'#00f0ff', navBg:'#000000', navText:'#f5f500' },
    { body:'#ff2600', sectionBg:'#00f0ff', sectionText:'#000000', accent:'#8252fe', navBg:'#000000', navText:'#00f0ff' },
  ];
  const SECTIONS = ['about', 'releases', 'photos', 'videos'];
  let idx = 0;

  // ── Contrast guard: guarantees text stays legible on its background ──
  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function relLum(hex) {
    const a = hexToRgb(hex).map(v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  function contrast(fg, bg) {
    const L1 = relLum(fg), L2 = relLum(bg);
    return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
  }
  // Keep the styled colour when it reads well enough; otherwise swap to the
  // black/white that contrasts best with the background.
  function readable(fg, bg, min) {
    if (contrast(fg, bg) >= (min || 3)) return fg;
    return relLum(bg) > 0.4 ? '#000000' : '#ffffff';
  }

  function applyPalette(p) {
    const bodyText = readable(p.sectionText, p.body);
    const secText  = readable(p.sectionText, p.sectionBg);
    const navText  = readable(p.navText, p.navBg);
    root.style.setProperty('--bg', p.body);
    root.style.setProperty('--bg-alt', p.body);
    root.style.setProperty('--bg-card', p.body);
    root.style.setProperty('--text', bodyText);
    root.style.setProperty('--accent', p.accent);
    SECTIONS.forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.style.background = p.sectionBg; el.style.color = secText; }
    });
    const live = document.getElementById('live');
    if (live) { live.style.background = p.body; live.style.color = bodyText; }
    const nav = document.getElementById('nav');
    if (nav) { nav.style.background = p.navBg; nav.style.color = navText; }
    const navName = document.getElementById('nav-name');
    if (navName) navName.style.color = navText;
    document.querySelectorAll('.nav-links li a').forEach(a => a.style.color = navText);
    const strip = document.querySelector('.hero-shows-strip');
    if (strip) { strip.style.background = p.navBg; strip.style.color = navText; }
    const bar = document.querySelector('.marquee-bar');
    if (bar) bar.style.background = p.navBg;
    document.querySelectorAll('.marquee-track span').forEach(s => s.style.color = navText);
  }

  // ── Page "collapse into pieces" toggle (driven by the cyan cube) ──
  let collapsed = false;
  function collapseTargets() {
    const skip = new Set(['blobs', 'checker-bg', 'grain', 'scroll-progress', 'lightbox']);
    return Array.from(document.body.children).filter(el => {
      const t = el.tagName;
      if (t === 'SCRIPT' || t === 'STYLE' || t === 'svg' || t === 'SVG') return false;
      if (el.classList.contains('flying-shapes')) return false;   // keep the cubes
      if (el.id && skip.has(el.id)) return false;                 // keep ambient layers
      return true;
    });
  }

  function toggleCollapse() {
    collapsed = !collapsed;
    // Content implodes in place (scale to 0) — no translation, so nothing can
    // push the page wider/taller, no scrollbars appear, and the cubes stay put.
    const targets = collapseTargets();
    const n = targets.length;
    targets.forEach((el, i) => {
      el.style.transformOrigin = 'center center';
      el.style.transition = 'transform .7s cubic-bezier(.5,-0.35,.5,1), opacity .55s ease';
      el.style.transitionDelay = (collapsed ? i * 0.05 : (n - 1 - i) * 0.045) + 's';
      if (collapsed) {
        const rot = Math.random() * 44 - 22;
        el.style.transform = `scale(0) rotate(${rot}deg)`;
        el.style.opacity = '0';
      } else {
        el.style.transform = '';
        el.style.opacity = '';
      }
    });
  }

  document.querySelectorAll('.lofi-obj').forEach(obj => {
    obj.addEventListener('click', (e) => {
      e.stopPropagation();
      obj.classList.add('pop');
      setTimeout(() => obj.classList.remove('pop'), 460);
      if (obj.classList.contains('js-collapse')) {
        toggleCollapse();                          // cyan cube: collapse / rebuild
      } else {
        idx = (idx + 1) % palettes.length;         // other cubes: cycle palette
        applyPalette(palettes[idx]);
        buildDividers();
      }
    });
  });
})();

// ── Hero background video ──
// Portrait clip for tall screens, landscape for wide ones. Still frame (poster) shows at once,
// the video only loads after the page has finished loading. "Reduce motion" / data saver -> still frame only.
(function initHeroVideo() {
  const wrap = document.querySelector('.hero-video');
  const video = document.getElementById('hero-video');
  if (!wrap || !video) return;
  const tall = window.innerHeight > window.innerWidth;
  const base = 'videos/hero-' + (tall ? 'hochkant' : 'quer');
  video.poster = base + '.jpg';
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
                (navigator.connection && navigator.connection.saveData);
  video.classList.add('playing');
  if (still) return;
  const start = () => {
    video.src = base + '.mp4';
    const p = video.play(); if (p && p.catch) p.catch(() => {});
  };
  if (document.readyState === 'complete') setTimeout(start, 300);
  else window.addEventListener('load', () => setTimeout(start, 300), { once: true });
})();
