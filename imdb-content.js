(function () {
  function getImdbId() {
    const match = window.location.pathname.match(/\/title\/(tt\d+)/);
    return match ? match[1] : null;
  }

  /** Reads IMDb's own JSON-LD block to tell movies apart from TV series. */
  function getLdJson() {
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    for (const s of scripts) {
      try {
        const data = JSON.parse(s.textContent);
        if (data && data['@type']) return data;
      } catch (e) {
        // ignore malformed blocks
      }
    }
    return null;
  }

  function getMediaType(ld) {
    if (!ld) return 'movie';
    const type = Array.isArray(ld['@type']) ? ld['@type'][0] : ld['@type'];
    return /TVSeries|TVEpisode|TVSeason|TVMiniSeries/i.test(type) ? 'tv' : 'movie';
  }

  function buildUrl(imdbId, mediaType) {
    // TV always defaults to Season 1, Episode 1 per spec.
    return mediaType === 'tv'
      ? `https://vidfast.pro/tv/${imdbId}/1/1`
      : `https://vidfast.pro/movie/${imdbId}`;
  }

  function injectButton() {
    if (document.getElementById('vidfast-watch-btn')) return;

    const imdbId = getImdbId();
    if (!imdbId) return;

    const heading =
      document.querySelector('h1[data-testid="hero__pageTitle"]') ||
      document.querySelector('h1');
    if (!heading) return;

    const mediaType = getMediaType(getLdJson());
    const url = buildUrl(imdbId, mediaType);

    const btn = document.createElement('button');
    btn.id = 'vidfast-watch-btn';
    btn.className = 'vidfast-watch-btn';
    btn.type = 'button';
    btn.textContent = '▶ Watch';
    btn.title = 'Watch on vidfast.pro';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = url;
    });

    const container = heading.parentElement || heading;
    container.appendChild(btn);
  }

  injectButton();

  // IMDb's title page is heavily client-rendered; keep watching for the
  // heading to appear/change and (re)inject the button when it does.
  const observer = new MutationObserver(() => injectButton());
  observer.observe(document.body, { childList: true, subtree: true });
})();
