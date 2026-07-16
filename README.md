# VidFast — Watch Redirect

Skips the Google → IMDb → copy ID → paste into vidfast routine. Type
`watch <title>` in the address bar, or click **▶ Watch** on an IMDb page.

## Install (unpacked)

1. Grab a free OMDb key: http://www.omdbapi.com/apikey.aspx (check your email to activate it)
2. Open `chrome://extensions`, turn on **Developer mode**
3. **Load unpacked** → select this `watch-redirect/` folder
4. Click the extension icon, paste your OMDb key, **Save**

## Usage

Address bar: type `watch ` (with the space) to enter search mode, then a title:

- `watch interstellar`
- `watch breaking bad 3`
- `watch breaking bad 3 5`

Enter picks the top result, or arrow down through the suggestion list if the
title's ambiguous (e.g. `watch office`). If you hit Enter before suggestions
load and there's no clear single match, a picker tab opens instead.

On IMDb, just click **▶ Watch** next to the title — same-tab redirect,
TV shows default to Season 1 Episode 1.

## How it works

OMDb's search endpoint hands back the IMDb ID directly for every result, so
there's no second lookup step to resolve an ID like some other APIs need.

- Movie → `https://vidfast.pro/movie/{imdbId}`
- TV → `https://vidfast.pro/tv/{imdbId}/{season}/{episode}`

The IMDb button doesn't call the API at all — the ID's already in the page
URL, and movie vs. series comes from IMDb's own JSON-LD data on the page.

## Files

```
watch-redirect/
├── manifest.json
├── background.js       # omnibox search + redirect
├── imdb-content.js      # injects the ▶ Watch button
├── imdb-content.css
├── popup/
│   ├── popup.html/js    # OMDb key settings
│   └── picker.html/js   # fallback picker for ambiguous matches
└── utils/
    ├── omdb.js
    ├── parser.js         # splits "title season episode"
    └── redirect.js        # builds the vidfast.pro url
```

## Permissions

`tabs` / `activeTab` (open the vidfast URL), `storage` (save your OMDb key),
host access to `imdb.com`, `omdbapi.com`, `vidfast.pro`.
