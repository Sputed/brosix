const STREAM_BASE = 'https://trendy448.st';

const FALLBACK_SERVERS = [
  {
    id: 'server-1',
    name: 'Server 1',
    subtitle: 'trendy448.st • Main Hub',
    icon: '🏎️',
    url: `${STREAM_BASE}`
  },
  {
    id: 'server-2',
    name: 'Server 2',
    subtitle: 'trendy448.st • Sky Sports Racing',
    icon: '🏁',
    url: `${STREAM_BASE}/event/sky-sports-racing-m`
  }
];

const FALLBACK_CHANNELS = [
  { name: 'Sky Sports Racing', category: 'motorsport', tag: 'Motorsport', icon: '🐎', url: `${STREAM_BASE}/event/sky-sports-racing-m` },
  { name: 'Rally TV', category: 'motorsport', tag: 'Motorsport', icon: '🚗', url: `${STREAM_BASE}/event/rally-tv-m` },
  { name: 'NBA TV', category: 'us-sports', tag: 'Basketball', icon: '🏀', url: `${STREAM_BASE}/event/nba-tv-m` },
  { name: 'NFL Network', category: 'us-sports', tag: 'Football', icon: '🏈', url: `${STREAM_BASE}/event/nfl-network-m` },
  { name: 'NHL Network', category: 'us-sports', tag: 'Hockey', icon: '🏒', url: `${STREAM_BASE}/event/nhl-network-m` },
  { name: 'Tennis Channel', category: 'international', tag: 'Tennis', icon: '🎾', url: `${STREAM_BASE}/event/tennis-channel-m` },
  { name: 'Sky Sports Golf', category: 'international', tag: 'Golf', icon: '⛳', url: `${STREAM_BASE}/event/sky-sports-golf-m` },
  { name: 'Fox Footy', category: 'international', tag: 'AFL', icon: '🏉', url: `${STREAM_BASE}/event/fox-footy-m` },
  { name: 'Fox League', category: 'international', tag: 'Rugby League', icon: '🏉', url: `${STREAM_BASE}/event/fox-league-m` },
  { name: 'Fox Cricket', category: 'international', tag: 'Cricket', icon: '🏏', url: `${STREAM_BASE}/event/fox-cricket-m` },
  { name: 'Willow', category: 'international', tag: 'Cricket', icon: '🏏', url: `${STREAM_BASE}/event/willow-m` },
  { name: 'CNN', category: 'news', tag: 'Live News', icon: '🌐', url: `${STREAM_BASE}/event/cnn-m` },
  { name: 'Fox News', category: 'news', tag: 'Live News', icon: '📰', url: `${STREAM_BASE}/event/fox-news-m` }
];

document.addEventListener('DOMContentLoaded', async () => {
  const streamFrame = document.getElementById('stream-frame');
  const streamTitle = document.getElementById('stream-title');
  const providerSubtitle = document.getElementById('provider-subtitle');
  const topServerPills = document.getElementById('top-server-pills');
  const channelsGrid = document.getElementById('channels-grid');
  const visibleCount = document.getElementById('visible-count');
  const categoryPills = document.querySelectorAll('.cat-pill');
  const channelSearch = document.getElementById('channel-search');
  const reloadBtn = document.getElementById('reload-stream');
  const customUrlForm = document.getElementById('custom-url-form');
  const customUrlInput = document.getElementById('custom-url-input');
  const theaterToggle = document.getElementById('theater-toggle');
  const multiviewToggle = document.getElementById('multiview-toggle');
  const playerGrid = document.getElementById('player-grid');
  const mainContainer = document.getElementById('main-container');
  const favNavLink = document.querySelector('[data-action="favorites"]');
  const homeNavLink = document.querySelector('[data-action="home"]');

  // Modal Elements
  const embedCodeBox = document.getElementById('embed-code-box');
  const copyEmbedBtn = document.getElementById('copy-embed-btn');
  const feedbackText = document.getElementById('feedback-text');
  const feedbackCounter = document.getElementById('feedback-counter');
  const feedbackForm = document.getElementById('feedback-form');

  let data = { servers: FALLBACK_SERVERS, channels: FALLBACK_CHANNELS };
  let activeUrl = localStorage.getItem('brosix_trendy_url') || '';
  let favorites = JSON.parse(localStorage.getItem('brosix_favorites') || '[]');
  let currentFilter = 'all';
  let searchQuery = '';

  function updateEmbedSnippet(url) {
    embedCodeBox.value = `<iframe src="${url}" width="640" height="360" frameborder="0" allowfullscreen allow="autoplay *; fullscreen *; encrypted-media *; picture-in-picture *"></iframe>`;
  }

  function setStream(url, title, subtitle) {
    if (!url) return;
    streamFrame.src = url;
    activeUrl = url;
    streamTitle.textContent = title;
    providerSubtitle.textContent = subtitle || '';
    localStorage.setItem('brosix_trendy_url', url);
    localStorage.setItem('brosix_trendy_title', title);
    localStorage.setItem('brosix_trendy_subtitle', subtitle || '');
    updateEmbedSnippet(url);
    renderServers();
    renderChannels();
  }

  function toggleFavorite(name, e) {
    e.stopPropagation();
    if (favorites.includes(name)) {
      favorites = favorites.filter((f) => f !== name);
    } else {
      favorites.push(name);
    }
    localStorage.setItem('brosix_favorites', JSON.stringify(favorites));
    renderChannels();
  }

  function renderServers() {
    topServerPills.innerHTML = '';
    data.servers.forEach((srv) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'srv-pill' + (activeUrl === srv.url ? ' active' : '');
      pill.textContent = srv.name;
      pill.addEventListener('click', () => setStream(srv.url, srv.name, srv.subtitle));
      topServerPills.appendChild(pill);
    });
  }

  function renderChannels() {
    channelsGrid.innerHTML = '';

    const filtered = data.channels.filter((ch) => {
      const isFav = favorites.includes(ch.name);
      const matchesCat =
        currentFilter === 'all' ||
        (currentFilter === 'favorites' && isFav) ||
        ch.category === currentFilter;
      const matchesQuery =
        ch.name.toLowerCase().includes(searchQuery) ||
        (ch.tag && ch.tag.toLowerCase().includes(searchQuery));
      return matchesCat && matchesQuery;
    });

    visibleCount.textContent = `${filtered.length} channel${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
      channelsGrid.innerHTML = '<p style="color:#a1a1aa;font-size:0.88rem;padding:0.5rem 0;">No matching channels found.</p>';
      return;
    }

    filtered.forEach((ch) => {
      const isFav = favorites.includes(ch.name);
      const isActive = activeUrl === ch.url;

      const row = document.createElement('div');
      row.className = 'channel-row' + (isActive ? ' active' : '');
      row.innerHTML = `
        <div class="row-left">
          <span class="row-badge">${ch.tag || ch.category}</span>
          <span class="row-icon">${ch.icon || '📺'}</span>
          <span class="row-title">${ch.name}</span>
        </div>
        <div class="row-right">
          <span class="watch-chip">${isActive ? 'Playing' : 'Watch Live'}</span>
          <button type="button" class="fav-star ${isFav ? 'is-fav' : ''}" title="Favorite">${isFav ? '★' : '☆'}</button>
        </div>
      `;

      row.addEventListener('click', () => {
        setStream(ch.url, ch.name, `${ch.tag || ch.category} • trendy448.st`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      row.querySelector('.fav-star').addEventListener('click', (e) => toggleFavorite(ch.name, e));
      channelsGrid.appendChild(row);
    });
  }

  // Load channels.json
  try {
    const res = await fetch('./channels.json');
    if (res.ok) {
      const json = await res.json();
      if (json.servers && json.channels) {
        data = json;
      }
    }
  } catch (err) {
    console.warn('Using embedded fallback channels.');
  }

  const savedTitle = localStorage.getItem('brosix_trendy_title');
  const savedSub = localStorage.getItem('brosix_trendy_subtitle');

  if (activeUrl && savedTitle) {
    setStream(activeUrl, savedTitle, savedSub);
  } else if (data.servers.length > 0) {
    setStream(data.servers[0].url, data.servers[0].name, data.servers[0].subtitle);
  } else {
    renderServers();
    renderChannels();
  }

  reloadBtn.addEventListener('click', () => {
    if (activeUrl) streamFrame.src = activeUrl;
  });

  customUrlForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = customUrlInput.value.trim();
    if (url) {
      setStream(url, 'Custom Feed', url);
      customUrlInput.value = '';
    }
  });

  categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      categoryPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      currentFilter = pill.getAttribute('data-filter');
      renderChannels();
    });
  });

  // Top Pill Nav Actions
  homeNavLink.addEventListener('click', () => {
    currentFilter = 'all';
    categoryPills.forEach((p) => p.classList.toggle('active', p.getAttribute('data-filter') === 'all'));
    renderChannels();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  favNavLink.addEventListener('click', () => {
    currentFilter = 'favorites';
    categoryPills.forEach((p) => p.classList.toggle('active', p.getAttribute('data-filter') === 'favorites'));
    renderChannels();
    document.getElementById('channels-section').scrollIntoView({ behavior: 'smooth' });
  });

  multiviewToggle.addEventListener('click', () => {
    const isMulti = playerGrid.classList.toggle('multiview-active');
    multiviewToggle.classList.toggle('active', isMulti);
    multiviewToggle.style.color = isMulti ? '#f87171' : '';
  });

  theaterToggle.addEventListener('click', () => {
    const isTheater = mainContainer.classList.toggle('theater-mode');
    theaterToggle.classList.toggle('active', isTheater);
  });

  channelSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderChannels();
  });

  // Modals Open/Close
  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-modal');
      document.getElementById(targetId)?.classList.add('open');
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-backdrop')?.classList.remove('open');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
  });

  // Copy Embed Code
  copyEmbedBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(embedCodeBox.value);
      copyEmbedBtn.textContent = 'Copied!';
      setTimeout(() => { copyEmbedBtn.textContent = 'Copy Embed Code'; }, 1800);
    } catch {
      embedCodeBox.select();
      document.execCommand('copy');
    }
  });

  // Feedback 0/2000 Character Counter
  feedbackText.addEventListener('input', () => {
    feedbackCounter.textContent = `${feedbackText.value.length}/2000`;
  });

  feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    feedbackText.value = '';
    feedbackCounter.textContent = '0/2000';
    document.getElementById('feedback-modal').classList.remove('open');
  });
});
