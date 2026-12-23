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
  const chatToggle = document.getElementById('chat-toggle');
  const chatFrame = document.getElementById('chat-frame');
  const timView = document.getElementById('tim-view');
  const timFrame = document.getElementById('tim-frame');
  const exitTimView = document.getElementById('exit-tim-view');
  const browserView = document.getElementById('browser-view');
  const browserToggle = document.getElementById('browser-toggle');
  const exitBrowserView = document.getElementById('exit-browser-view');
  const browserConnectionForm = document.getElementById('browser-connection-form');
  const browserEndpoint = document.getElementById('browser-endpoint');
  const browserToken = document.getElementById('browser-token');
  const browserConnect = document.getElementById('browser-connect');
  const browserStatus = document.getElementById('browser-status');
  const browserAddressForm = document.getElementById('browser-address-form');
  const browserAddress = document.getElementById('browser-address');
  const browserBack = document.getElementById('browser-back');
  const browserForward = document.getElementById('browser-forward');
  const browserReload = document.getElementById('browser-reload');
  const browserGo = document.getElementById('browser-go');
  const browserDisconnect = document.getElementById('browser-disconnect');
  const browserScreen = document.getElementById('browser-screen');
  const browserScreenContext = browserScreen.getContext('2d');
  const mainContainer = document.getElementById('main-container');
  const topbar = document.querySelector('.topbar');
  const footer = document.querySelector('.footer');
  const playerSection = document.querySelector('.player-section');
  const cursorGlow = document.querySelector('.cursor-glow');

  let data = { servers: FALLBACK_SERVERS, channels: FALLBACK_CHANNELS };
  let activeUrl = localStorage.getItem('brosix_last_url') || '';
  let favorites = JSON.parse(localStorage.getItem('brosix_favorites') || '[]');
  let currentFilter = 'all';
  let searchQuery = '';
  let browserSocket = null;
  browserEndpoint.value = sessionStorage.getItem('brosix_browser_endpoint') || '';
  browserToken.value = sessionStorage.getItem('brosix_browser_token') || '';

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

  function setBrowserConnected(isConnected) {
    browserEndpoint.disabled = isConnected;
    browserToken.disabled = isConnected;
    browserConnect.disabled = isConnected;
    browserAddress.disabled = !isConnected;
    browserBack.disabled = !isConnected;
    browserForward.disabled = !isConnected;
    browserReload.disabled = !isConnected;
    browserGo.disabled = !isConnected;
    browserDisconnect.disabled = !isConnected;
    if (!isConnected) {
      browserScreen.dataset.connected = 'false';
      browserScreenContext.clearRect(0, 0, browserScreen.width, browserScreen.height);
    }
  }

  function sendBrowserCommand(command) {
    if (browserSocket?.readyState === WebSocket.OPEN && browserSocket.bufferedAmount < 65536) {
      browserSocket.send(JSON.stringify(command));
    }
  }

  function disconnectBrowser(status = 'Browser service not connected') {
    if (browserSocket) {
      browserSocket.onclose = null;
      browserSocket.close();
      browserSocket = null;
    }
    setBrowserConnected(false);
    browserStatus.textContent = status;
  }

  browserConnectionForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let endpoint;
    try {
      endpoint = new URL(browserEndpoint.value.trim());
    } catch {
      browserStatus.textContent = 'Enter a valid browser service URL.';
      return;
    }
    if (!['ws:', 'wss:'].includes(endpoint.protocol) || endpoint.username || endpoint.password) {
      browserStatus.textContent = 'The service URL must use ws:// or wss:// and contain no credentials.';
      return;
    }
    const token = browserToken.value.trim();
    if (token.length < 32) {
      browserStatus.textContent = 'The access token must contain at least 32 characters.';
      return;
    }

    disconnectBrowser('Connecting to browser service…');
    sessionStorage.setItem('brosix_browser_endpoint', endpoint.href);
    sessionStorage.setItem('brosix_browser_token', token);
    browserStatus.textContent = 'Connecting to browser service…';
    const socket = new WebSocket(endpoint.href);
    browserSocket = socket;

    socket.addEventListener('open', () => {
      socket.send(JSON.stringify({ type: 'auth', token }));
      browserStatus.textContent = 'Authenticating…';
    });
    socket.addEventListener('message', async (event) => {
      if (event.data instanceof Blob) {
        try {
          const frame = await createImageBitmap(event.data);
          browserScreen.width = frame.width;
          browserScreen.height = frame.height;
          browserScreenContext.drawImage(frame, 0, 0);
          frame.close();
          browserScreen.dataset.connected = 'true';
        } catch {
          browserStatus.textContent = 'Could not display the browser screen.';
        }
        return;
      }

      let message;
      try {
        message = JSON.parse(event.data);
      } catch {
        browserStatus.textContent = 'Received an invalid response from the browser service.';
        return;
      }
      if (message.type === 'authenticated') {
        setBrowserConnected(true);
        browserStatus.textContent = 'Connected. Click the page to interact.';
        browserAddress.value = message.url || '';
        browserScreen.focus();
      } else if (message.type === 'url') {
        browserAddress.value = message.url || '';
      } else if (message.type === 'error') {
        browserStatus.textContent = message.message || 'The browser service reported an error.';
      }
    });
    socket.addEventListener('error', () => {
      browserStatus.textContent = 'Could not connect. Check the service URL and TLS configuration.';
    });
    socket.addEventListener('close', (event) => {
      if (browserSocket !== socket) return;
      browserSocket = null;
      setBrowserConnected(false);
      if (event.code === 1008) {
        browserStatus.textContent = 'Connection rejected. Check the token and allowed origin.';
      } else if (event.code !== 1000) {
        browserStatus.textContent = 'Browser service connection closed.';
      } else {
        browserStatus.textContent = 'Browser service not connected';
      }
    });
  });

  browserAddressForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = browserAddress.value.trim();
    if (!input) return;
    const hasScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(input);
    const looksLikeHost = /^(localhost|(?:\d{1,3}\.){3}\d{1,3}|[^/\s]+\.[^/\s]+)(?::\d+)?(?:[/?#]|$)/i.test(input);
    const isLocalAddress = /^(localhost|(?:\d{1,3}\.){3}\d{1,3})(?::\d+)?(?:[/?#]|$)/i.test(input);
    let address;
    if (hasScheme) {
      address = input;
    } else if (looksLikeHost) {
      address = `${isLocalAddress ? 'http' : 'https'}://${input}`;
    } else {
      address = `https://duckduckgo.com/?q=${encodeURIComponent(input)}`;
    }
    let target;
    try {
      target = new URL(address);
    } catch {
      browserStatus.textContent = 'Enter a valid web address or search.';
      return;
    }
    if (!['http:', 'https:'].includes(target.protocol)) {
      browserStatus.textContent = 'Only http and https addresses are supported.';
      return;
    }
    sendBrowserCommand({ type: 'navigate', url: target.href });
    browserScreen.focus();
  });

  browserBack.addEventListener('click', () => sendBrowserCommand({ type: 'back' }));
  browserForward.addEventListener('click', () => sendBrowserCommand({ type: 'forward' }));
  browserReload.addEventListener('click', () => sendBrowserCommand({ type: 'reload' }));
  browserDisconnect.addEventListener('click', () => disconnectBrowser());

  browserScreen.addEventListener('pointerdown', (event) => {
    browserScreen.focus();
    browserScreen.setPointerCapture(event.pointerId);
    const rect = browserScreen.getBoundingClientRect();
    sendBrowserCommand({
      type: 'pointer',
      action: 'down',
      x: (event.clientX - rect.left) * browserScreen.width / rect.width,
      y: (event.clientY - rect.top) * browserScreen.height / rect.height,
      button: event.button
    });
  });
  browserScreen.addEventListener('pointerup', (event) => {
    const rect = browserScreen.getBoundingClientRect();
    sendBrowserCommand({
      type: 'pointer',
      action: 'up',
      x: (event.clientX - rect.left) * browserScreen.width / rect.width,
      y: (event.clientY - rect.top) * browserScreen.height / rect.height,
      button: event.button
    });
  });
  browserScreen.addEventListener('pointermove', (event) => {
    if (browserSocket?.readyState !== WebSocket.OPEN) return;
    const rect = browserScreen.getBoundingClientRect();
    sendBrowserCommand({
      type: 'pointer',
      action: 'move',
      x: (event.clientX - rect.left) * browserScreen.width / rect.width,
      y: (event.clientY - rect.top) * browserScreen.height / rect.height,
      button: 0
    });
  });
  browserScreen.addEventListener('wheel', (event) => {
    event.preventDefault();
    sendBrowserCommand({ type: 'wheel', deltaX: event.deltaX, deltaY: event.deltaY });
  }, { passive: false });
  browserScreen.addEventListener('contextmenu', (event) => event.preventDefault());
  browserScreen.addEventListener('keydown', (event) => {
    event.preventDefault();
    sendBrowserCommand({ type: 'key', action: 'down', key: event.key });
  });
  browserScreen.addEventListener('keyup', (event) => {
    event.preventDefault();
    sendBrowserCommand({ type: 'key', action: 'up', key: event.key });
  });
  browserScreen.addEventListener('paste', (event) => {
    const text = event.clipboardData?.getData('text');
    if (text) {
      event.preventDefault();
      sendBrowserCommand({ type: 'text', text: text.slice(0, 4096) });
    }
  });

  function updateTimView() {
    const hash = window.location.hash.toLowerCase();
    const showTimView = hash === '#tim';
    const showBrowserView = hash === '#browser';
    timView.hidden = !showTimView;
    browserView.hidden = !showBrowserView;
    topbar.hidden = showTimView || showBrowserView;
    mainContainer.hidden = showTimView || showBrowserView;
    footer.hidden = showTimView || showBrowserView;
    cursorGlow.hidden = showTimView || showBrowserView;

    if (showTimView && timFrame.dataset.loaded !== 'true') {
      timFrame.src = timFrame.dataset.src;
      timFrame.dataset.loaded = 'true';
    }
    if (!showBrowserView && browserSocket) disconnectBrowser();
  }

  window.addEventListener('hashchange', updateTimView);
  exitTimView.addEventListener('click', () => {
    window.location.hash = '';
  });
  browserToggle.addEventListener('click', () => {
    window.location.hash = 'browser';
  });
  exitBrowserView.addEventListener('click', () => {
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
  });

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
