import { search, getApiKey } from '../utils/omdb.js';
import { buildVidfastUrl } from '../utils/redirect.js';

const params = new URLSearchParams(window.location.search);
const query = params.get('q') || '';
const season = parseInt(params.get('s'), 10) || 1;
const episode = parseInt(params.get('e'), 10) || 1;

const resultsEl = document.getElementById('results');
document.getElementById('query').textContent = query;

(async () => {
  const key = await getApiKey();
  if (!key) {
    resultsEl.textContent = 'Set your OMDb API key in the VidFast extension popup first.';
    return;
  }

  let results;
  try {
    results = (await search(query, key)).slice(0, 12);
  } catch {
    resultsEl.textContent = 'Search failed. Check your connection or API key.';
    return;
  }

  if (!results.length) {
    resultsEl.textContent = 'No matching titles found.';
    return;
  }

  render(results);
})();

function render(results) {
  const grid = document.createElement('div');
  grid.className = 'grid';

  for (const r of results) {
    const isTv = r.Type === 'series';

    const card = document.createElement('button');
    card.className = `card ${isTv ? 'type-tv' : 'type-movie'}`;
    card.type = 'button';

    if (r.Poster && r.Poster !== 'N/A') {
      const img = document.createElement('img');
      img.className = 'poster';
      img.src = r.Poster;
      img.alt = r.Title;
      img.loading = 'lazy';
      // OMDb posters occasionally 404 — fall back to the initial-letter tile
      img.addEventListener('error', () => img.replaceWith(makeFallback(r.Title)), { once: true });
      card.appendChild(img);
    } else {
      card.appendChild(makeFallback(r.Title));
    }

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('p');
    title.className = 'card-title';
    title.textContent = r.Title;

    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.innerHTML = `${isTv ? 'TV' : 'Movie'} <span class="year">${r.Year}</span>`;

    body.appendChild(title);
    body.appendChild(tag);
    card.appendChild(body);

    card.addEventListener('click', () => go(r));
    grid.appendChild(card);
  }

  resultsEl.replaceWith(grid);
}

function makeFallback(title) {
  const div = document.createElement('div');
  div.className = 'poster-fallback';
  div.textContent = (title || '?').trim().charAt(0).toUpperCase();
  return div;
}

function go(r) {
  const url = buildVidfastUrl({ type: r.Type, imdbId: r.imdbID, season, episode });
  window.location.href = url;
}
