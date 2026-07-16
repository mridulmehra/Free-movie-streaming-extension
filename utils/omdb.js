const BASE = 'https://www.omdbapi.com/';

export async function getApiKey() {
  const stored = await chrome.storage.sync.get('omdbApiKey');
  return stored.omdbApiKey || '';
}

export async function setApiKey(key) {
  await chrome.storage.sync.set({ omdbApiKey: key });
}

// OMDb's search endpoint already hands back imdbID + Type for every
// result, so unlike TMDB there's no separate lookup needed to get an
// IMDb id.
export async function search(query, key) {
  const url = `${BASE}?apikey=${key}&s=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.Response === 'False' || !data.Search) return [];

  return data.Search.filter((r) => r.Type === 'movie' || r.Type === 'series');
}
