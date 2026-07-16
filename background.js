import { parseQuery } from './utils/parser.js';
import { search, getApiKey } from './utils/omdb.js';
import { buildVidfastUrl } from './utils/redirect.js';

let token = 0; // bumped on every keystroke so old fetches get thrown away

chrome.omnibox.onInputStarted.addListener(() => {
  chrome.omnibox.setDefaultSuggestion({
    description: 'Type a movie or show to watch on vidfast.pro'
  });
});

chrome.omnibox.onInputChanged.addListener(async (text, suggest) => {
  const myTurn = ++token;
  const parsed = parseQuery(text);
  if (!parsed.title || parsed.title.length < 2) return;

  const key = await getApiKey();
  if (!key) {
    chrome.omnibox.setDefaultSuggestion({ description: 'Add your OMDb API key in the popup first' });
    return;
  }

  let results;
  try {
    results = await search(parsed.title, key);
  } catch {
    chrome.omnibox.setDefaultSuggestion({ description: 'Search failed, try again' });
    return;
  }

  if (myTurn !== token) return; // a newer keystroke already moved on

  if (!results.length) {
    chrome.omnibox.setDefaultSuggestion({ description: 'No matching titles found' });
    suggest([]);
    return;
  }

  const season = parsed.season || 1;
  const episode = parsed.episode || 1;
  const shown = results.slice(0, 6);

  const suggestions = shown.map((r) => {
    const isTv = r.Type === 'series';
    const suffix = isTv ? ` S${season}E${episode}` : '';
    return {
      content: `pick:${r.Type}:${r.imdbID}:${season}:${episode}`,
      description: `${esc(r.Title)} <dim>(${r.Year}) ${isTv ? 'TV' : 'Movie'}${suffix}</dim>`
    };
  });

  chrome.omnibox.setDefaultSuggestion({
    description: `${esc(shown[0].Title)} <dim>— press enter for top result</dim>`
  });

  suggest(suggestions);
});

chrome.omnibox.onInputEntered.addListener(async (text, disposition) => {
  const key = await getApiKey();
  if (!key) {
    go(disposition, chrome.runtime.getURL('popup/popup.html'));
    return;
  }

  // user arrowed down to one of our suggestions and hit enter
  if (text.startsWith('pick:')) {
    const [, type, imdbID, season, episode] = text.split(':');
    go(disposition, buildVidfastUrl({ type, imdbId: imdbID, season: +season, episode: +episode }));
    return;
  }

  // enter was hit before the suggestion list caught up, search fresh
  const parsed = parseQuery(text);
  if (!parsed.title) return;

  let results;
  try {
    results = await search(parsed.title, key);
  } catch (err) {
    console.error('vidfast search failed', err);
    return;
  }

  if (!results.length) return; // no matches, no redirect

  const exact = results.filter((r) => r.Title.toLowerCase() === parsed.title.toLowerCase());
  const pick = results.length === 1 ? results[0] : exact.length === 1 ? exact[0] : null;

  if (pick) {
    go(disposition, buildVidfastUrl({
      type: pick.Type,
      imdbId: pick.imdbID,
      season: parsed.season || 1,
      episode: parsed.episode || 1
    }));
  } else {
    // still ambiguous, hand it off to the picker tab
    const url = chrome.runtime.getURL(
      `popup/picker.html?q=${encodeURIComponent(parsed.title)}&s=${parsed.season || 1}&e=${parsed.episode || 1}`
    );
    go(disposition, url);
  }
});

function go(disposition, url) {
  if (disposition === 'currentTab') chrome.tabs.update({ url });
  else chrome.tabs.create({ url, active: disposition === 'newForegroundTab' });
}

function esc(str) {
  return (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
