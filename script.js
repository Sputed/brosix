document.addEventListener('DOMContentLoaded', () => {
  const streamFrame = document.getElementById('stream-frame');
  const streamTitle = document.getElementById('stream-title');
  const providerSubtitle = document.getElementById('provider-subtitle');
  const providerCards = document.querySelectorAll('.provider-card');
  const motionToggle = document.getElementById('motion-toggle');

  // Switch active embed when clicking a provider card
  providerCards.forEach((card) => {
    card.addEventListener('click', () => {
      const url = card.getAttribute('data-url');
      const title = card.getAttribute('data-title');
      const subtitle = card.getAttribute('data-subtitle');

      if (streamFrame.src !== url) {
        streamFrame.src = url;
      }

      streamTitle.textContent = title;
      providerSubtitle.textContent = subtitle;

      providerCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  // Toggle reduced motion mode
  motionToggle.addEventListener('click', () => {
    const isReduced = document.body.classList.toggle('reduced-motion');
    motionToggle.textContent = isReduced ? 'Reduced motion on' : 'Reduced motion off';
  });
});
