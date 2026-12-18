const FALLBACK_SERVERS = [
  {
    id: 'server-1',
    name: 'Server 1',
    subtitle: 'Primary Motorsport Feed',
    icon: '🏎️',
    url: 'https://ddns.net'
  },
  {
    id: 'server-2',
    name: 'Server 2',
    subtitle: '24/7 The Simpsons',
    icon: '🤣',
    url: 'https://taifood-blog.asia/embed/247-the-simpsons'
  }
];

const FALLBACK_CHANNELS = [
  { name: 'Sky Sports Racing', category: 'motorsport', tag: 'Motorsport', icon: '🐎', url: 'https://rigiy.st/event/sky-sports-racing-m' },
  { name: 'Rally TV', category: 'motorsport', tag: 'Motorsport', icon: '🚗', url: 'https://rigiy.st/event/rally-tv-m' },
  { name: 'NBA TV', category: 'us-sports', tag: 'Basketball', icon: '🏀', url: 'https://rigiy.st/event/nfl-network-m' },
  { name: 'NFL Network', category: 'us-sports', tag: 'Football', icon: '🏈', url: 'https://rigiy.st/event/nfl-network-m' },
  { name: 'NHL Network', category: 'us-sports', tag: 'Hockey', icon: '🏒', url: 'https://rigiy.st/event/nhl-network-m' },
  { name: 'Tennis Channel', category: 'international', tag: 'Tennis', icon: '🎾', url: 'https://rigiy.st/event/tennis-channel-m' },
  { name: 'Sky Sports Golf', category: 'international', tag: 'Golf', icon: '⛳', url: 'https://rigiy.st/event/sky-sports-golf-m' },
  { name: 'Fox Footy', category: 'international', tag: 'AFL', icon: '🏉', url: 'https://rigiy.st/event/fox-footy-m' },
  { name: 'Fox League', category: 'international', tag: 'Rugby League', icon: '🏉', url: 'https://rigiy.st/event/fox-league-m' },
  { name: 'Fox Cricket', category: 'international', tag: 'Cricket', icon: '🏏', url: 'https://rigiy.st/event/fox-cricket-m' },
  { name: 'Willow', category: 'international', tag: 'Cricket', icon: '🏏', url: 'https://rigiy.st/event/willow-m' },
  { name: 'CNN', category: 'news', tag: 'Live News', icon: '🌐', url: 'https://rigiy.st/event/cnn-m' },
  { name: 'Fox News', category: 'news', tag: 'Live News', icon: '📰', url: 'https://rigiy.st/event/fox-news-m' },
  { name: 'DAZN F1', category: 'motorsport', tag: 'Motorsport', icon: '🏎', url: 'https://prodigyliquise.ddns.net/5rvazszz-714' },
  { name: 'Disney XD', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/6czz80kp-3897' },
  { name: 'Cartoon Network', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/b3sfc94n-8047' }
];

document.addEventListener('DOMContentLoaded', async () => {
  const streamFrame = document.getElementById('stream-frame');
  const streamTitle = document.getElementById('stream-title');
  const providerSubtitle = document.getElementById('provider-subtitle');
  const serversGrid = document.getElementById('servers-grid');
  const channelsGrid = document.getElementById('channels-grid');
  const feedCounter = document.getElementById('feed-counter');
  const allChannelsTab = document.getElementById('all-channels-tab');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const channelSearch = document.getElementById('channel-search');
  const reloadBtn = document.getElementById('reload-stream');
  const customUrlForm = document.getElementById('custom-url-form');
  const customUrlInput = document.getElementById('custom-url-input');
  const theaterToggle = document.getElementById('theater-toggle');
  const motionToggle = document.getElementById('motion-toggle');
  const mainContainer = document.getElementById('main-container');

  let data = { servers: FALLBACK_SERVERS, channels: FALLBACK_CHANNELS };
  let activeUrl = localStorage.getItem('brosix_last_url') || '';
  let favorites = JSON.parse(localStorage.getItem('brosix_favorites') || '[]');
  let currentFilter = 'all';
  let searchQuery = '';

  function setStream(url, title, subtitle) {
    if (!url) return;
    streamFrame.src = url;
    activeUrl = url;
    streamTitle.textContent = title;
    providerSubtitle.textContent = subtitle || '';
    localStorage.setItem('brosix_last_url', url);
    localStorage.setItem('brosix_last_title', title);
    localStorage.setItem('brosix_last_subtitle', subtitle || '');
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
    serversGrid.innerHTML = '';
    data.servers.forEach((srv) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'provider-card' + (activeUrl === srv.url ? ' active' : '');
      card.innerHTML = `
        <div class="card-icon">${srv.icon || '📡'}</div>
        <div class="card-info">
          <h3>${srv.name}</h3>
          <span class="card-status">${srv.subtitle || ''}</span>
        </div>
        <span>→</span>
      `;
      card.addEventListener('click', () => setStream(srv.url, srv.name, srv.subtitle));
      serversGrid.appendChild(card);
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

    if (filtered.length === 0) {
      channelsGrid.innerHTML = '<p style="color:#94a3b8;font-size:0.9rem;">No channels match your filter.</p>';
      return;
    }

    filtered.forEach((ch) => {
      const isFav = favorites.includes(ch.name);
      const item = document.createElement('div');
      item.className = 'channel-item' + (activeUrl === ch.url ? ' active' : '');
      item.innerHTML = `
        <div class="ch-icon">${ch.icon || '📺'}</div>
        <div class="ch-details">
          <div class="ch-name">${ch.name}</div>
          <div class="ch-tag">${ch.tag || ch.category}</div>
        </div>
        <button type="button" class="fav-btn ${isFav ? 'is-fav' : ''}" title="Favorite">${isFav ? '★' : '☆'}</button>
      `;

      item.addEventListener('click', () => {
        setStream(ch.url, ch.name, `${ch.tag || ch.category} • Live Feed`);
        window.scrollTo({ top: 0, behavior: document.body.classList.contains('reduced-motion') ? 'auto' : 'smooth' });
      });

      item.querySelector('.fav-btn').addEventListener('click', (e) => toggleFavorite(ch.name, e));
      channelsGrid.appendChild(item);
    });
  }

  // Load channels.json (falls back automatically if opened locally)
  try {
    const res = await fetch('./channels.json');
    if (res.ok) {
      const json = await res.json();
      if (json.servers && json.channels) {
        data = json;
      }
    }
  } catch (err) {
    console.warn('Using embedded fallback channels (channels.json unavailable locally).');
  }

  const total = data.servers.length + data.channels.length;
  feedCounter.textContent = `● ${total} Feeds Ready`;
  allChannelsTab.textContent = `All (${data.channels.length})`;

  const savedTitle = localStorage.getItem('brosix_last_title');
  const savedSub = localStorage.getItem('brosix_last_subtitle');

  if (activeUrl && savedTitle) {
    setStream(activeUrl, savedTitle, savedSub);
  } else if (data.servers.length > 0) {
    setStream(data.servers[0].url, data.servers[0].name, data.servers[0].subtitle);
  } else {
    renderServers();
    renderChannels();
  }

  reloadBtn.addEventListener('click', () => {
    if (activeUrl) {
      streamFrame.src = activeUrl;
    }
  });

  customUrlForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = customUrlInput.value.trim();
    if (url) {
      setStream(url, 'Custom Stream', url);
      customUrlInput.value = '';
    }
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.getAttribute('data-filter');
      renderChannels();
    });
  });

  channelSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderChannels();
  });

  theaterToggle.addEventListener('click', () => {
    const isTheater = mainContainer.classList.toggle('theater');
    theaterToggle.classList.toggle('active', isTheater);
    theaterToggle.textContent = isTheater ? 'Exit Theater' : 'Theater Mode';
  });

  motionToggle.addEventListener('click', () => {
    const isReduced = document.body.classList.toggle('reduced-motion');
    motionToggle.textContent = isReduced ? 'Reduced motion on' : 'Reduced motion off';
  });
});
