/* ==========================================================================
   XiVii FFx (@xivii.1m) — Interactive Client Script
   Loads data/channel.json with inline fallback so it also works over file://
   ========================================================================== */

const DEFAULT_CHANNEL_DATA = {
  channel: {
    name: 'XiVii FFx',
    handle: '@xivii.1m',
    watermark: 'XIVII.IN',
    tagline: 'Anime AMVs • Cinematic Edits • @xivii.1m',
    location: 'India',
    joined: 'Jan 2023',
    url: 'https://www.youtube.com/@xivii.1m',
    subscribeUrl: 'https://www.youtube.com/@xivii.1m?sub_confirmation=1',
    avatarUrl:
      'https://yt3.googleusercontent.com/8WJIbBnJEPsDhNxQdNsZrjISwFU8224r_8v3BfAfV1mzIhCe2cnTHmBbpCDGmBDX9Q7HtK_Pag8=s176-c-k-c0x00ffffff-no-rj',
    avatarFallbackUrl:
      'https://yt3.googleusercontent.com/8WJIbBnJEPsDhNxQdNsZrjISwFU8224r_8v3BfAfV1mzIhCe2cnTHmBbpCDGmBDX9Q7HtK_Pag8=s120-c-k-c0x00ffffff-no-rj',
    milestonePostUrl: 'https://www.youtube.com/post/UgkxkKt58My2wrxXk-R0AeGX48xXO48vsWM1',
    milestoneLabel: '1,000+ Subscribers',
    stats: {
      subscribers: '1.06K',
      subscribersNumeric: 1060,
      subscribersRingPercent: 71,
      totalViews: '10.9K+',
      totalViewsNumeric: 10939,
      totalViewsRingPercent: 73,
      totalLikes: '1K+',
      totalLikesNumeric: 1043,
      totalLikesRingPercent: 86,
      videoCount: 7,
    },
    socials: {
      youtube: 'https://www.youtube.com/@xivii.1m',
      instagram: 'https://www.instagram.com/xivii.in/',
      instagramHandle: '@xivii.in',
      email: 'y.bala2.in@gmail.com',
    },
  },
  updatedAt: '2026-12-19T00:05:00Z',
  syncSource: 'initial',
  videos: [
    {
      id: 'NqUT2FRE2CM',
      title: 'Jujutsu Kaisen — Sukuna, Yuji & Gojo',
      rawTitle:
        'Jujutsu kaisen ❤️🔥#anime #acejun #amv #amvedit #alem #jjk #jujutsukaisen #sukuna #yujiitadori #gojo',
      series: 'Jujutsu Kaisen',
      category: 'jjk',
      views: 381,
      viewsLabel: '381',
      likes: 22,
      duration: '0:18',
      publishedAt: '2026-12-18',
      publishedLabel: 'Dec 18, 2026',
      badge: 'Latest',
      tags: ['#jjk', '#sukuna', '#gojo', '#amv'],
    },
    {
      id: 'uoZmWSBPqxs',
      title: 'Avengers: Doomsday — Loki & RDJ',
      rawTitle:
        'Doomsday edit ❤️🔥📈 #doomsday #avengersdoomsday #marvel #marvelstudios #loki #rdj #robertdowneyjr',
      series: 'Marvel',
      category: 'marvel',
      views: 1936,
      viewsLabel: '1.9K',
      likes: 273,
      duration: '0:37',
      publishedAt: '2026-12-17',
      publishedLabel: 'Dec 17, 2026',
      badge: 'Most Liked',
      tags: ['#doomsday', '#marvel', '#loki', '#rdj'],
    },
    {
      id: '2Mc9dcrq4D8',
      title: 'Goku — Aura Velocity Edit',
      rawTitle: 'Goku ❤️🔥📈 #anime #goku #amv #edit #acejun #alem #amvedit #aura',
      series: 'Dragon Ball',
      category: 'dragon-ball',
      views: 969,
      viewsLabel: '969',
      likes: 160,
      duration: '0:21',
      publishedAt: '2026-12-15',
      publishedLabel: 'Dec 15, 2026',
      badge: '',
      tags: ['#goku', '#dragonball', '#aura', '#amv'],
    },
    {
      id: 'wg6Zvn-ZlZs',
      title: 'Solo Leveling — Level 100',
      rawTitle:
        'Solo leveling 💥 #anime #sololeveling #amv #amvedit #animeedit #shorts #trending #viral #acejun #alem',
      series: 'Solo Leveling',
      category: 'solo-leveling',
      views: 1385,
      viewsLabel: '1.3K',
      likes: 179,
      duration: '0:18',
      publishedAt: '2026-12-15',
      publishedLabel: 'Dec 15, 2026',
      badge: '',
      tags: ['#sololeveling', '#amv', '#animeedit'],
    },
    {
      id: 'tNc2ovDljvY',
      title: 'Sung Jin-Woo — National S-Rank',
      rawTitle: '❤️🔥📈 #anime #sololeveling #sungjinwoo #aura #edit',
      series: 'Solo Leveling',
      category: 'solo-leveling',
      views: 1645,
      viewsLabel: '1.6K',
      likes: 224,
      duration: '0:22',
      publishedAt: '2026-12-13',
      publishedLabel: 'Dec 13, 2026',
      badge: 'Trending',
      tags: ['#sololeveling', '#sungjinwoo', '#aura'],
    },
    {
      id: '2T7olnH9jF8',
      title: 'Solo Leveling — Cinematic AMV',
      rawTitle:
        'Solo leveling 💥 #anime #sololeveling #amv #amvedit #animeedit #shorts #trending #viral #acejun #alem',
      series: 'Solo Leveling',
      category: 'solo-leveling',
      views: 1251,
      viewsLabel: '1.2K',
      likes: 174,
      duration: '0:18',
      publishedAt: '2026-12-12',
      publishedLabel: 'Dec 12, 2026',
      badge: '',
      tags: ['#sololeveling', '#amvedit', '#viral'],
    },
    {
      id: 'JycZYHV0w6A',
      title: 'Dabi — My Hero Academia',
      rawTitle: 'Dabi 🔥💥 #myheroacademia #anime #anime #ytshorts #viral',
      series: 'My Hero Academia',
      category: 'mha',
      views: 3479,
      viewsLabel: '3.4K',
      likes: 11,
      duration: '0:15',
      publishedAt: '2026-12-11',
      publishedLabel: 'Dec 11, 2026',
      badge: 'Most Viewed',
      tags: ['#myheroacademia', '#dabi', '#ytshorts'],
    },
  ],
};

let appData = DEFAULT_CHANNEL_DATA;
let activeFilter = 'all';
let activeSort = 'newest';
let filteredVideos = [];
let currentModalIndex = -1;
let toastTimer = null;

function $(selector) {
  return document.querySelector(selector);
}

function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function formatNumber(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* Load data/channel.json if served over HTTP(S) */
async function loadChannelData() {
  if (window.location.protocol === 'file:') {
    return DEFAULT_CHANNEL_DATA;
  }
  try {
    const res = await fetch('./data/channel.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (json && json.channel && Array.isArray(json.videos)) {
      return json;
    }
  } catch (err) {
    // Gracefully fall back to embedded defaults
    console.warn('Using bundled channel data fallback:', err.message);
  }
  return DEFAULT_CHANNEL_DATA;
}

/* Hydrate hero/stats from config */
function hydrateChannelInfo(data) {
  const { channel, videos } = data;
  const heroAvatar = $('#hero-avatar');
  if (heroAvatar && channel.avatarUrl) {
    heroAvatar.src = channel.avatarUrl;
    heroAvatar.addEventListener(
      'error',
      () => {
        if (channel.avatarFallbackUrl && heroAvatar.src !== channel.avatarFallbackUrl) {
          heroAvatar.src = channel.avatarFallbackUrl;
        } else {
          heroAvatar.closest('.avatar-ring')?.classList.add('img-error');
        }
      },
      { once: true }
    );
  }

  const statSubsMini = $('#stat-subs-mini');
  const statViewsMini = $('#stat-views-mini');
  const statVideosMini = $('#stat-videos-mini');
  const ringSubs = $('#ring-subs');
  const ringViews = $('#ring-views');
  const ringLikes = $('#ring-likes');
  const ringLikesDesc = $('#ring-likes-desc');
  const heroMilestoneText = $('#hero-milestone-text');
  const heroMilestone = $('#hero-milestone');
  const syncStatus = $('#sync-status');

  const videoCount = videos.length;
  if (statSubsMini) statSubsMini.textContent = channel.stats.subscribers;
  if (statViewsMini) statViewsMini.textContent = channel.stats.totalViews;
  if (statVideosMini) statVideosMini.textContent = String(videoCount);
  if (ringSubs) ringSubs.textContent = channel.stats.subscribers;
  if (ringViews) ringViews.textContent = channel.stats.totalViews;
  if (ringLikes) ringLikes.textContent = channel.stats.totalLikes;
  if (ringLikesDesc && Number.isFinite(channel.stats.totalLikesNumeric)) {
    ringLikesDesc.textContent = `${channel.stats.totalLikesNumeric.toLocaleString()}+ likes from the community`;
  }
  if (heroMilestoneText) {
    const milestone = channel.milestoneLabel || '1,000+ Subscribers';
    heroMilestoneText.textContent = `${channel.stats.subscribers} Subscribers • ${milestone}`;
  }
  if (heroMilestone && channel.milestonePostUrl) {
    heroMilestone.href = channel.milestonePostUrl;
  }

  // Dynamically update circular ring targets from channel.json
  const ringTargets = [
    channel.stats.subscribersRingPercent,
    channel.stats.totalViewsRingPercent,
    channel.stats.totalLikesRingPercent,
  ];
  document.querySelectorAll('#stats-grid .stat-card').forEach((card, i) => {
    const pct = ringTargets[i];
    if (Number.isFinite(pct)) {
      card.dataset.ring = String(pct);
      card.querySelector('.circle')?.style.setProperty('--target', String(pct));
    }
  });

  if (syncStatus && data.updatedAt) {
    const parsed = new Date(data.updatedAt);
    if (!Number.isNaN(parsed.getTime())) {
      const formatted = parsed.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      const modeLabel =
        data.syncSource === 'youtube-api'
          ? 'Auto-synced via YouTube API'
          : data.syncSource === 'youtube-rss'
            ? 'Auto-synced from YouTube'
            : 'Synced';
      syncStatus.textContent = `${modeLabel} · ${formatted}`;
      syncStatus.hidden = false;
    }
  }

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function hydrateFeaturedEdit(data) {
  const feature = $('#hero-feature');
  const video = data.videos[0];
  if (!feature || !video) {
    feature?.setAttribute('hidden', '');
    return;
  }

  const image = $('#hero-feature-image');
  feature.href = `https://www.youtube.com/shorts/${encodeURIComponent(video.id)}`;
  feature.setAttribute('aria-label', `Watch ${video.title} on YouTube`);
  $('#hero-feature-series').textContent = video.series || 'Anime edit';
  $('#hero-feature-title').textContent = video.title || 'The latest from XiVii FFx';
  $('#hero-feature-views').textContent = `${video.viewsLabel || formatNumber(video.views || 0)} views`;
  $('#hero-feature-date').textContent = video.publishedLabel || '';

  if (image) {
    image.dataset.videoId = video.id;
    image.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/frame0.jpg`;
    image.addEventListener('error', () => handleThumbError(image, video.id));
  }
}

/* Dynamically build filter pills from categories present in data.videos */
const CATEGORY_LABELS = {
  'solo-leveling': 'Solo Leveling',
  jjk: 'JJK',
  'dragon-ball': 'Dragon Ball',
  mha: 'MHA',
  marvel: 'Marvel',
  naruto: 'Naruto',
  'one-piece': 'One Piece',
  'demon-slayer': 'Demon Slayer',
  aot: 'AOT',
  bleach: 'Bleach',
  'chainsaw-man': 'Chainsaw Man',
  'free-fire': 'Free Fire',
  anime: 'Anime',
  edits: 'Edits',
};

function renderFilters() {
  const group = $('#filter-group');
  if (!group) return;

  const counts = new Map();
  for (const v of appData.videos) {
    const cat = v.category || 'edits';
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }

  const preferredOrder = [
    'solo-leveling',
    'jjk',
    'dragon-ball',
    'mha',
    'marvel',
    'naruto',
    'one-piece',
    'demon-slayer',
    'aot',
    'bleach',
    'chainsaw-man',
    'free-fire',
    'anime',
    'edits',
  ];
  const sortedCats = [...counts.keys()].sort((a, b) => {
    const ia = preferredOrder.indexOf(a);
    const ib = preferredOrder.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });

  if (activeFilter !== 'all' && !counts.has(activeFilter)) {
    activeFilter = 'all';
  }

  const pills = [
    { key: 'all', label: `All (${appData.videos.length})` },
    ...sortedCats.map((cat) => {
      const sample = appData.videos.find((v) => v.category === cat);
      const label = CATEGORY_LABELS[cat] || sample?.series || cat;
      return { key: cat, label };
    }),
  ];

  group.innerHTML = pills
    .map(
      (p) => `
        <button
          type="button"
          class="filter-btn${activeFilter === p.key ? ' active' : ''}"
          data-filter="${escapeHtml(p.key)}"
          role="tab"
          aria-selected="${activeFilter === p.key ? 'true' : 'false'}"
        >${escapeHtml(p.label)}</button>
      `
    )
    .join('');

  group.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      group.querySelectorAll('.filter-btn').forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });
      renderEdits();
    });
  });
}

/* Thumbnail fallback helper: maxres2 -> maxresdefault -> sddefault -> hqdefault -> SVG placeholder */
function handleThumbError(img, videoId) {
  const stage = Number(img.dataset.stage || '0');
  const sources = [
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  ];
  if (stage < sources.length) {
    img.dataset.stage = String(stage + 1);
    img.src = sources[stage];
    return;
  }
  img.style.opacity = '0.2';
}

/* Render Edits / Shorts grid */
function getFilteredAndSortedVideos() {
  let list = [...appData.videos];
  if (activeFilter !== 'all') {
    list = list.filter((v) => v.category === activeFilter);
  }
  if (activeSort === 'views') {
    list.sort((a, b) => (b.views || 0) - (a.views || 0));
  } else if (activeSort === 'likes') {
    list.sort((a, b) => (b.likes || 0) - (a.likes || 0));
  } else {
    list.sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
  }
  return list;
}

function renderEdits() {
  const grid = $('#edits-grid');
  if (!grid) return;

  filteredVideos = getFilteredAndSortedVideos();

  if (filteredVideos.length === 0) {
    grid.innerHTML = `<div class="empty-state">No edits found in this category yet.</div>`;
    return;
  }

  grid.innerHTML = filteredVideos
    .map((video, idx) => {
      const thumbUrl = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`;
      const viewsText = video.viewsLabel || formatNumber(video.views || 0);
      const likesText = formatNumber(video.likes || 0);
      const badgeHtml = video.badge
        ? `<span class="badge-top">${escapeHtml(video.badge)}</span>`
        : '';

      return `
        <button
          type="button"
          class="edit-card"
          data-index="${idx}"
          aria-label="Play ${escapeHtml(video.title)}"
        >
          <div class="edit-thumb">
            ${badgeHtml}
            <span class="badge-duration">${escapeHtml(video.duration || 'Short')}</span>
            <img
              src="${thumbUrl}"
              alt="${escapeHtml(video.title)}"
              loading="lazy"
              decoding="async"
              data-video-id="${escapeHtml(video.id)}"
            />
            <div class="edit-thumb-overlay">
              <span class="play-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </span>
            </div>
          </div>
          <div class="edit-body">
            <span class="edit-series">${escapeHtml(video.series)}</span>
            <h3 class="edit-title">${escapeHtml(video.title)}</h3>
            <div class="edit-meta">
              <div class="edit-meta-group">
                <span title="Views">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  ${escapeHtml(viewsText)}
                </span>
                <span title="Likes">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/>
                    <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                  </svg>
                  ${escapeHtml(likesText)}
                </span>
              </div>
              <span>${escapeHtml(video.publishedLabel || '')}</span>
            </div>
          </div>
        </button>
      `;
    })
    .join('');

  grid.querySelectorAll('img[data-video-id]').forEach((img) => {
    img.addEventListener('error', () => handleThumbError(img, img.dataset.videoId));
  });

  grid.querySelectorAll('.edit-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.index);
      openModal(idx);
    });
  });
}

/* Video Modal Player */
function openModal(index) {
  const video = filteredVideos[index];
  if (!video) return;
  currentModalIndex = index;

  const modal = $('#video-modal');
  const iframe = $('#modal-iframe');
  $('#modal-series').textContent = video.series;
  $('#modal-title').textContent = video.title;
  $('#modal-raw-title').textContent = video.rawTitle || '';
  $('#modal-yt-link').href = `https://www.youtube.com/shorts/${encodeURIComponent(video.id)}`;

  $('#modal-stats').innerHTML = `
    <span class="modal-stat-chip">${escapeHtml(video.viewsLabel || formatNumber(video.views || 0))} views</span>
    <span class="modal-stat-chip">${escapeHtml(String(video.likes || 0))} likes</span>
    <span class="modal-stat-chip">${escapeHtml(video.duration || 'Short')}</span>
    <span class="modal-stat-chip">${escapeHtml(video.publishedLabel || '')}</span>
  `;

  $('#modal-tags').innerHTML = (video.tags || [])
    .map((t) => `<span class="modal-tag">${escapeHtml(t)}</span>`)
    .join('');

  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    video.id
  )}?autoplay=1&rel=0&modestbranding=1`;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modal-close')?.focus();
}

function closeModal() {
  const modal = $('#video-modal');
  const iframe = $('#modal-iframe');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  iframe.src = '';
  document.body.style.overflow = '';
  currentModalIndex = -1;
}

function stepModal(delta) {
  if (filteredVideos.length === 0 || currentModalIndex === -1) return;
  const nextIdx = (currentModalIndex + delta + filteredVideos.length) % filteredVideos.length;
  openModal(nextIdx);
}

/* Share / Copy helpers */
async function shareSite() {
  const shareUrl = window.location.href;
  const shareData = {
    title: 'XiVii FFx | Anime AMVs & Cinematic Edits',
    text: 'Check out XiVii FFx (@xivii.1m) — Anime AMVs, velocity Shorts & cinematic edits!',
    url: shareUrl,
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyText(shareUrl, 'Website link copied!');
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(successMsg);
  } catch {
    showToast('Copy failed — please copy manually');
  }
}

/* FAQ Accordion */
function setupFaq() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        const otherAns = other.querySelector('.faq-answer');
        if (otherAns) otherAns.style.maxHeight = '0px';
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
}

/* Navigation & Active Section Tracking */
function setupNavigation() {
  const navbar = $('#navbar');
  const toggle = $('#menu-toggle');
  const navLinks = $('#nav-links');
  const links = document.querySelectorAll('.nav-links a');

  toggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('active');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      toggle?.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener(
    'scroll',
    () => {
      navbar?.classList.toggle('scrolled', window.scrollY > 40);
    },
    { passive: true }
  );

  const sections = document.querySelectorAll('section[id]');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        links.forEach((l) => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((s) => navObserver.observe(s));
}

/* Scroll Reveal & Circular Progress Ring Animation */
function setupObservers() {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => revealObserver.observe(el));

  const ringObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const cards = entry.target.querySelectorAll('.stat-card');
        cards.forEach((card) => {
          const target = Number(card.dataset.ring || '80');
          const circle = card.querySelector('.circle');
          if (!circle) return;
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (prefersReduced) {
            circle.style.setProperty('--progress', String(target));
            return;
          }
          const duration = 1100;
          const start = performance.now();
          function tick(now) {
            const elapsed = now - start;
            const t = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            circle.style.setProperty('--progress', (target * eased).toFixed(2));
            if (t < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  const statsGrid = $('#stats-grid');
  if (statsGrid) ringObserver.observe(statsGrid);
}

/* Subtle Monochrome Dust Canvas */
function setupParticles() {
  const canvas = $('#bg-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dots = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(36, Math.floor((width * height) / 38000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.5,
      vy: -(Math.random() * 0.25 + 0.08),
      vx: (Math.random() - 0.5) * 0.14,
      a: Math.random() * 0.45 + 0.15,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.y < -4) {
        d.y = height + 4;
        d.x = Math.random() * width;
      }
      if (d.x < -4) d.x = width + 4;
      if (d.x > width + 4) d.x = -4;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${d.a})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  resize();
  frame();
  window.addEventListener('resize', resize, { passive: true });
}

/* Wire Events */
function setupControls() {
  $('#sort-select')?.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderEdits();
  });

  $('#modal-close')?.addEventListener('click', closeModal);
  $('#modal-backdrop')?.addEventListener('click', closeModal);
  $('#modal-prev')?.addEventListener('click', () => stepModal(-1));
  $('#modal-next')?.addEventListener('click', () => stepModal(1));

  document.addEventListener('keydown', (e) => {
    if ($('#video-modal')?.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') stepModal(-1);
    if (e.key === 'ArrowRight') stepModal(1);
  });

  $('#hero-share-btn')?.addEventListener('click', shareSite);
}

/* Init */
async function init() {
  setupNavigation();
  setupFaq();
  setupControls();
  setupObservers();
  setupParticles();

  appData = await loadChannelData();
  const excludedVideoIds = new Set(appData.excludedVideoIds || []);
  appData.videos = appData.videos.filter((video) => !excludedVideoIds.has(video.id));
  hydrateChannelInfo(appData);
  hydrateFeaturedEdit(appData);
  renderFilters();
  renderEdits();
}

document.addEventListener('DOMContentLoaded', init);
