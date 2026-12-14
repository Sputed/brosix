const CHANNELS = [
  { name: 'Sky Sports Racing', category: 'motorsport', tag: 'Motorsport', icon: '🐎'https://rigiy.st/event/sky-sports-racing-m' },
  { name: 'Rally TV', category: 'motorsport', tag: 'Motorsport', icon: '🚗', url: 'https://rigiy.st/event/rally-tv-m' },
  { name: 'NBA TV', category: 'us-sports', tag: 'Basketball', icon: '🏀', url: 'https://rigiy.st/event/nba-tv-m' },
  { name: 'NFL Network', category: 'us-sports', tag: 'Football', icon: '🏈', url: 'https://rigiy.st/event/nfl-network-m' },
  { name: 'NHL Network', category: 'us-sports', tag: 'Hockey', icon: '🏒', url: 'https://rigiy.st/event/nhl-network-m' },
  { name: 'Tennis Channel', category: 'international', tag: 'Tennis', icon: '🎾', url: 'https://rigiy.st/event/tennis-channel-m' },
  { name: 'Sky Sports Golf', category: 'international', tag: 'Golf', icon: '⛳', url: 'https://rigiy.st/event/sky-sports-golf-m' },
  { name: 'Fox Footy', category: 'international', tag: 'AFL', icon: '🏉', url: 'https://rigiy.st/event/fox-footy-m' },
  { name: 'Fox League', category: 'international', tag: 'Rugby League', icon: '🏉', url: 'https://rigiy.st/event/fox-league-m' },
  { name: 'Fox Cricket', category: 'international', tag: 'Cricket', icon: '🏏', url: 'https://rigiy.st/event/fox-cricket-m' },
  { name: 'Willow', category: 'international', tag: 'Cricket', icon: '🏏', url: 'https://rigiy.st/event/willow-m' },
  { name: 'CNN', category: 'news', tag: 'Live News', icon: '🌐', url: 'https://rigiy.st/event/cnn-m' },
  { name: 'Fox News', category: 'news', tag: 'Live News', icon: '📰', url: 'https://rigiy.st/event/fox-news-m' }
];

document.addEventListener('DOMContentLoaded', () => {
  const streamFrame = document.getElementById('stream-frame');
  const streamTitle = document.getElementById('stream-title');
  const providerSubtitle = document.getElementById('provider-subtitle');
  const providerCards = document.querySelectorAll('.provider-card');
  const otherSportsCard = document.getElementById('other-sports-card');
  const channelDrawer = document.getElementById('channel-drawer');
  const drawerArrow = document.getElementById('drawer-arrow');
  const channelsGrid = document.getElementById('channels-grid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const channelSearch = document.getElementById('channel-search');
  const motionToggle = document.getElementById('motion-toggle');

  let activeUrl = streamFrame.src;
  let currentFilter = 'all';
  let searchQuery = '';

  function setStream(url, title, subtitle) {
    if (streamFrame.src !== url) {
      streamFrame.src = url;
    }
    activeUrl = url;
    streamTitle.textContent = title;
    providerSubtitle.textContent = subtitle;
  }

  function renderChannels() {
    channelsGrid.innerHTML = '';

    const filtered = CHANNELS.filter((ch) => {
      const matchesCategory = currentFilter === 'all' || ch.category === currentFilter;
      const matchesSearch =
        ch.name.toLowerCase().includes(searchQuery) ||
        ch.tag.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesSearch;
    });

    filtered.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'channel-item' + (activeUrl === ch.url ? ' active' : '');
      btn.innerHTML = `
        <div class="ch-icon">${ch.icon}</div>
        <div class="ch-details">
          <div class="ch-name">${ch.name}</div>
          <div class="ch-tag">${ch.tag}</div>
        </div>
      `;

      btn.addEventListener('click', () => {
        setStream(ch.url, ch.name, `${ch.tag} • Live Feed`);
        providerCards.forEach((c) => c.classList.remove('active'));
        otherSportsCard.classList.add('active');
        renderChannels();
        window.scrollTo({ top: 0, behavior: document.body.classList.contains('reduced-motion') ? 'auto' : 'smooth' });
      });

      channelsGrid.appendChild(btn);
    });
  }

  // Provider Card Clicks
  providerCards.forEach((card) => {
    card.addEventListener('click', () => {
      const providerType = card.getAttribute('data-provider');

      if (providerType === 'other') {
        const isOpen = channelDrawer.classList.toggle('open');
        drawerArrow.textContent = isOpen ? '↑' : '↓';
        return;
      }

      const url = card.getAttribute('data-url');
      const title = card.getAttribute('data-title');
      const subtitle = card.getAttribute('data-subtitle');

      setStream(url, title, subtitle);
      providerCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      renderChannels();
    });
  });

  // Category Tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.getAttribute('data-filter');
      renderChannels();
    });
  });

  // Search Filter
  channelSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderChannels();
  });

  // Reduced Motion Toggle
  motionToggle.addEventListener('click', () => {
    const isReduced = document.body.classList.toggle('reduced-motion');
    motionToggle.textContent = isReduced ? 'Reduced motion on' : 'Reduced motion off';
  });

  renderChannels();
});
