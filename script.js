const FALLBACK_SERVERS = [
  {
    id: 'server-1',
    name: 'Sky Sports F1 (Darts In December)',
    subtitle: 'F1 First, Darts Second!',
    icon: '🏎️',
    url: 'https://prodigyliquise.ddns.net/f596f98r-5535'
  },
  {
    id: 'server-2',
    name: '24/7 The Simpsons',
    subtitle: 'The Simpsons',
    icon: '🤣',
    url: 'https://taifood-blog.asia/embed/247-the-simpsons'
  }
];

const FALLBACK_CHANNELS = [
  { name: 'Sky Sports Racing', category: 'motorsport', tag: 'Motorsport', icon: '🐎', url: 'https://rigiy.st/event/sky-sports-racing-m' },
  { name: 'Rally TV', category: 'motorsport', tag: 'Motorsport', icon: '🚗', url: 'https://rigiy.st/event/rally-tv-m' },
  { name: 'F1 TV Archive 24/7', category: 'motorsport', tag: 'Motorsport', icon: '🏎', url: 'https://weellz.live/beta?stream=gebdacefgfaccdedpchdacieee' },
  { name: 'Fox Sport Racing', category: 'motorsport', tag: 'Motorsport', icon: '🏁', url: 'https://matchora.st/embed/channel/2164996' },
  { name: 'NBA TV', category: 'us-sports', tag: 'Basketball', icon: '🏀', url: 'https://rigiy.st/event/nfl-network-m' },
  { name: 'NFL Network', category: 'us-sports', tag: 'Football', icon: '🏈', url: 'https://rigiy.st/event/nfl-network-m' },
  { name: 'NHL Network', category: 'us-sports', tag: 'Hockey', icon: '🏒', url: 'https://rigiy.st/event/nhl-network-m' },
  { name: 'Tennis Channel', category: 'international', tag: 'Tennis', icon: '🎾', url: 'https://rigiy.st/event/tennis-channel-m' },
  { name: 'Sky Sports Golf', category: 'international', tag: 'Golf', icon: '⛳', url: 'https://rigiy.st/event/sky-sports-golf-m' },
  { name: 'Fox Footy', category: 'international', tag: 'AFL', icon: '🏉', url: 'https://rigiy.st/event/fox-footy-m' },
  { name: 'Fox League', category: 'international', tag: 'Rugby League', icon: '🏉', url: 'https://rigiy.st/event/fox-league-m' },
  { name: 'Fox Cricket', category: 'international', tag: 'Cricket', icon: '🏏', url: 'https://rigiy.st/event/fox-cricket-m' },
  { name: 'Willow', category: 'international', tag: 'Cricket', icon: '🏏', url: 'https://rigiy.st/event/willow-m' },
  { name: 'ESPN', category: 'sports', tag: 'Sports', icon: '🏟️', url: 'https://prodigyliquise.ddns.net/o9bl8cai-7741' },
  { name: 'beIN Sports', category: 'sports', tag: 'Sports', icon: '⚽', url: 'https://prodigyliquise.ddns.net/9shjacii-5795' },
  { name: 'MotoGP Channel', category: 'motorsport', tag: 'Motorsport', icon: '🏍️', url: 'https://prodigyliquise.ddns.net/sv7a4sfc-732' },
  { name: 'Nickelodeon', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/81giyo7o-184' },
  { name: 'Disney Channel', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/epuze5e9-3646' },
  { name: 'CBeebies', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/t38chq57-1979' },
  { name: 'Boomerang', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/riwrf6tw-937' },
  { name: 'Discovery Family', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/mcop8cbp-9073' },
  { name: 'Disney Junior', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/mxh9xhyk-1272' },
  { name: 'Nick Jr.', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/mkq4q2a4-3681' },
  { name: 'Sky Kids', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/8duxc8wz-2444' },
  { name: 'STARZ Kids and Family', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/k4cl3go0-5921' },
  { name: 'TeenNick', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/3hgqbesu-6292' },
  { name: 'MLB Network', category: 'sports', tag: 'Sports', icon: '⚾', url: 'https://prodigyliquise.ddns.net/kbrqp0d5-1680' },
  { name: 'RACER Network', category: 'sports', tag: 'Sports', icon: '🏁', url: 'https://prodigyliquise.ddns.net/c08i94j7-4842' },
  { name: 'CNN', category: 'news', tag: 'Live News', icon: '🌐', url: 'https://rigiy.st/event/cnn-m' },
  { name: 'BBC News', category: 'news', tag: 'Live News', icon: '🇬🇧', url: 'https://prodigyliquise.ddns.net/2hiftim8-6603' },
  { name: 'CNBC', category: 'news', tag: 'Business News', icon: '📈', url: 'https://prodigyliquise.ddns.net/575o95wh-4185' },
  { name: 'Fox News', category: 'news', tag: 'Live News', icon: '📰', url: 'https://prodigyliquise.ddns.net/mtyz736v-186' },
  { name: 'Sky News', category: 'news', tag: 'Live News', icon: '🇬🇧', url: 'https://prodigyliquise.ddns.net/ys99t6uq-7183' },
  { name: 'The Weather Channel', category: 'news', tag: 'Weather', icon: '🌦️', url: 'https://prodigyliquise.ddns.net/izgv9di1-837' },
  { name: 'DAZN F1', category: 'motorsport', tag: 'Motorsport', icon: '🏎', url: 'https://prodigyliquise.ddns.net/5rvazszz-714' },
  { name: 'Disney XD', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/6czz80kp-3897' },
  { name: 'Cartoon Network Source 1', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/b3sfc94n-8047' },
  { name: 'Cartoon Network Source 2', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://dlstreams.pk/stream/stream-339.php' },
  { name: 'Cartoon Network Source 3', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://dlstreams.pk/cast/stream-339.php' },
  { name: 'Nicktoons', category: 'cartoons', tag: 'Cartoons', icon: '🎬', url: 'https://prodigyliquise.ddns.net/u2aujyxv-2480' },
  { name: 'HBO', category: 'movie-show', tag: 'Movie/Show', icon: '🎥', url: 'https://prodigyliquise.ddns.net/ot03jqpb-3163' },
  { name: 'HBO Comedy', category: 'movie-show', tag: 'Movie/Show', icon: '🎥', url: 'https://prodigyliquise.ddns.net/g8rltva2-1499' },
  { name: 'HBO Drama', category: 'movie-show', tag: 'Movie/Show', icon: '🎥', url: 'https://prodigyliquise.ddns.net/30owqrck-6196' },
  { name: 'STARZ Cinema', category: 'movie-show', tag: 'Movie/Show', icon: '🎥', url: 'https://prodigyliquise.ddns.net/mmuqk3b6-7068' },
  { name: 'STARZ Comedy', category: 'movie-show', tag: 'Movie/Show', icon: '🎥', url: 'https://prodigyliquise.ddns.net/ps7hzjaz-1993' },
  { name: 'HBO Malaysia', category: 'movie-show', tag: 'Movie/Show', icon: '🎥', url: 'https://prodigyliquise.ddns.net/pr9jkugr-6541' },
  { name: 'AMC', category: 'movie-show', tag: 'Movie/Show', icon: '🎬', url: 'https://prodigyliquise.ddns.net/q4o68v8x-1950' }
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
  const tvToggle = document.getElementById('tv-toggle');
  const fullscreenToggle = document.getElementById('fullscreen-toggle');
  const motionToggle = document.getElementById('motion-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const shareStream = document.getElementById('share-stream');
  const copyStream = document.getElementById('copy-stream');
  const channelSort = document.getElementById('channel-sort');
  const chatToggle = document.getElementById('chat-toggle');
  const chatFrame = document.getElementById('chat-frame');
  const timView = document.getElementById('tim-view');
  const timFrame = document.getElementById('tim-frame');
  const exitTimView = document.getElementById('exit-tim-view');
  const mainContainer = document.getElementById('main-container');
  const topbar = document.querySelector('.topbar');
  const footer = document.querySelector('.footer');
  const playerSection = document.querySelector('.player-section');
  const cursorGlow = document.querySelector('.cursor-glow');

  let data = { servers: FALLBACK_SERVERS, channels: FALLBACK_CHANNELS };
  let activeUrl = localStorage.getItem('brosix_last_url') || '';
  let favorites = JSON.parse(localStorage.getItem('brosix_favorites') || '[]');
  let recentUrls = JSON.parse(localStorage.getItem('brosix_recent_urls') || '[]');
  let currentFilter = 'all';
  let searchQuery = '';
  let currentSort = 'default';
  const initialUrl = new URL(window.location.href);
  const linkedStream = initialUrl.searchParams.get('stream');
  const linkedTitle = initialUrl.searchParams.get('title');

  function setStream(url, title, subtitle) {
    if (!url) return;
    streamFrame.src = url;
    activeUrl = url;
    streamTitle.textContent = title;
    providerSubtitle.textContent = subtitle || '';
    localStorage.setItem('brosix_last_url', url);
    localStorage.setItem('brosix_last_title', title);
    localStorage.setItem('brosix_last_subtitle', subtitle || '');
    recentUrls = [url, ...recentUrls.filter((recentUrl) => recentUrl !== url)].slice(0, 12);
    localStorage.setItem('brosix_recent_urls', JSON.stringify(recentUrls));
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set('stream', url);
    shareUrl.searchParams.set('title', title);
    window.history.replaceState({}, '', shareUrl);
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
    let filtered = data.channels.filter((ch) => {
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

    if (currentSort === 'name') {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    } else if (currentSort === 'recent') {
      filtered = [...filtered].sort((a, b) => {
        const aIndex = recentUrls.indexOf(a.url);
        const bIndex = recentUrls.indexOf(b.url);
        return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
      });
    } else if (currentSort === 'favorites') {
      filtered = [...filtered].sort((a, b) => Number(favorites.includes(b.name)) - Number(favorites.includes(a.name)));
    }

    if (filtered.length === 0) {
      channelsGrid.innerHTML = '<p style="color:#94a3b8;font-size:0.9rem;">No channels match your filter.</p>';
      return;
    }

    filtered.forEach((ch) => {
      const isFav = favorites.includes(ch.name);
      const item = document.createElement('div');
      item.className = 'channel-item' + (activeUrl === ch.url ? ' active' : '');
      item.setAttribute('role', 'button');
      item.tabIndex = 0;
      item.setAttribute('aria-label', `Watch ${ch.name}`);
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

      item.addEventListener('keydown', (event) => {
        if (event.target !== item || (event.key !== 'Enter' && event.key !== ' ')) return;
        event.preventDefault();
        item.click();
      });

      item.querySelector('.fav-btn').addEventListener('click', (e) => toggleFavorite(ch.name, e));
      channelsGrid.appendChild(item);
    });
  }

  // Load channel.json (falls back automatically if opened locally)
  try {
    const res = await fetch('./channel.json');
    if (res.ok) {
      const json = await res.json();
      if (json.servers && json.channels) {
        data = json;
      }
    }
  } catch (err) {
    console.warn('Using embedded fallback channels (channel.json unavailable locally).');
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
    let parsedUrl;
    try {
      parsedUrl = new URL(url);
    } catch {
      customUrlInput.setCustomValidity('Enter a valid http or https URL.');
      customUrlInput.reportValidity();
      return;
    }
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      customUrlInput.setCustomValidity('Only http and https stream URLs are supported.');
      customUrlInput.reportValidity();
      return;
    }

    customUrlInput.setCustomValidity('');
    setStream(parsedUrl.href, 'Custom Stream', parsedUrl.hostname);
    customUrlInput.value = '';
  });
  customUrlInput.addEventListener('input', () => customUrlInput.setCustomValidity(''));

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

  channelSort.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderChannels();
  });

  function updateTimView() {
    const showTimView = window.location.hash.toLowerCase() === '#tim';
    timView.hidden = !showTimView;
    topbar.hidden = showTimView;
    mainContainer.hidden = showTimView;
    footer.hidden = showTimView;
    cursorGlow.hidden = showTimView;

    if (showTimView && timFrame.dataset.loaded !== 'true') {
      timFrame.src = timFrame.dataset.src;
      timFrame.dataset.loaded = 'true';
    }
  }

  window.addEventListener('hashchange', updateTimView);
  exitTimView.addEventListener('click', () => {
    window.location.hash = '';
  });
  updateTimView();

  chatToggle.addEventListener('click', () => {
    const isExpanded = chatToggle.getAttribute('aria-expanded') === 'true';
    chatFrame.hidden = isExpanded;
    chatToggle.setAttribute('aria-expanded', String(!isExpanded));
    chatToggle.textContent = isExpanded ? 'Show Chat' : 'Hide Chat';
  });

  theaterToggle.addEventListener('click', () => {
    const isTheater = mainContainer.classList.toggle('theater');
    theaterToggle.classList.toggle('active', isTheater);
    theaterToggle.textContent = isTheater ? 'Exit Theater' : 'Theater Mode';
  });

  tvToggle.addEventListener('click', () => {
    const isTvMode = document.body.classList.toggle('tv-mode');
    tvToggle.classList.toggle('active', isTvMode);
    tvToggle.setAttribute('aria-pressed', String(isTvMode));
    if (isTvMode) {
      document.querySelector('.provider-card, .channel-item, .filter-tab, #channel-search')?.focus();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!document.body.classList.contains('tv-mode') || !event.key.startsWith('Arrow')) return;
    if (event.target instanceof HTMLInputElement && event.target.type !== 'button') return;

    const focusable = [...document.querySelectorAll(
      '.provider-card, .channel-item, .filter-tab, .pill-btn, .action-btn, .custom-url-bar button, .fav-btn, .search-input'
    )].filter((element) => element.getClientRects().length > 0 && !element.disabled);
    const currentIndex = focusable.indexOf(document.activeElement);
    if (currentIndex === -1) {
      focusable[0]?.focus();
      return;
    }

    const current = focusable[currentIndex].getBoundingClientRect();
    const direction = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1]
    }[event.key];
    const [dx, dy] = direction;
    const candidates = focusable
      .filter((element) => element !== document.activeElement)
      .map((element) => {
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2 - (current.left + current.width / 2);
        const y = rect.top + rect.height / 2 - (current.top + current.height / 2);
        const forward = x * dx + y * dy;
        return { element, forward, distance: Math.hypot(x, y), cross: Math.abs(x * dy - y * dx) };
      })
      .filter((candidate) => candidate.forward > 0)
      .sort((a, b) => (a.cross * 2 + a.distance) - (b.cross * 2 + b.distance));

    if (candidates[0]) {
      event.preventDefault();
      candidates[0].element.focus();
    }
  });

  fullscreenToggle.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (playerSection.requestFullscreen) {
        await playerSection.requestFullscreen();
      }
    } catch (error) {
      console.error('Unable to toggle fullscreen mode:', error);
    }
  });

  document.addEventListener('fullscreenchange', () => {
    const isFullscreen = document.fullscreenElement === playerSection;
    fullscreenToggle.textContent = isFullscreen ? '⛶ Exit fullscreen' : '⛶ Fullscreen';
    fullscreenToggle.setAttribute('aria-pressed', String(isFullscreen));
  });

  motionToggle.addEventListener('click', () => {
    const isReduced = document.body.classList.toggle('reduced-motion');
    motionToggle.textContent = isReduced ? 'Reduced motion on' : 'Reduced motion off';
    localStorage.setItem('brosix_reduced_motion', String(isReduced));
  });

  const savedTheme = localStorage.getItem('brosix_theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }
  themeToggle.classList.toggle('active', savedTheme === 'light');
  themeToggle.setAttribute('aria-pressed', String(savedTheme === 'light'));
  themeToggle.textContent = savedTheme === 'light' ? 'Dark' : 'Light';

  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-theme');
    themeToggle.classList.toggle('active', isLight);
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.textContent = isLight ? 'Dark' : 'Light';
    localStorage.setItem('brosix_theme', isLight ? 'light' : 'dark');
  });

  if (localStorage.getItem('brosix_reduced_motion') === 'true') {
    document.body.classList.add('reduced-motion');
    motionToggle.textContent = 'Reduced motion on';
  }

  async function copyCurrentStream() {
    if (!activeUrl) return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyStream.textContent = '✓ Copied';
      window.setTimeout(() => { copyStream.textContent = '⧉ Copy'; }, 1500);
    } catch {
      window.prompt('Copy stream link', window.location.href);
    }
  }

  copyStream.addEventListener('click', copyCurrentStream);
  shareStream.addEventListener('click', async () => {
    if (!activeUrl) return;
    const shareData = { title: `${streamTitle.textContent} - brosix`, url: window.location.href };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    await copyCurrentStream();
  });

  document.addEventListener('keydown', (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
    if (event.key === '/') {
      event.preventDefault();
      channelSearch.focus();
    } else if (event.key.toLowerCase() === 'r') {
      reloadBtn.click();
    } else if (event.key.toLowerCase() === 'f') {
      fullscreenToggle.click();
    } else if (event.key.toLowerCase() === 't') {
      theaterToggle.click();
    }
  });

  if (linkedStream) {
    try {
      const parsedLinkedStream = new URL(linkedStream);
      if (['http:', 'https:'].includes(parsedLinkedStream.protocol)) {
        setStream(parsedLinkedStream.href, linkedTitle || 'Shared Stream', parsedLinkedStream.hostname);
      }
    } catch {
      console.warn('Ignoring invalid stream link.');
    }
  }

  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.warn('Service worker registration failed:', error);
    });
  }

  if (window.matchMedia('(pointer: fine)').matches) {
    let pendingFrame = 0;
    window.addEventListener('pointermove', (event) => {
      if (pendingFrame) cancelAnimationFrame(pendingFrame);
      pendingFrame = requestAnimationFrame(() => {
        cursorGlow.style.setProperty('--cursor-x', `${event.clientX}px`);
        cursorGlow.style.setProperty('--cursor-y', `${event.clientY}px`);
        cursorGlow.classList.add('visible');
        pendingFrame = 0;
      });
    }, { passive: true });
    document.addEventListener('pointerleave', () => cursorGlow.classList.remove('visible'));
  }
});
