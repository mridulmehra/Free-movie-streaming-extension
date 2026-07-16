# Free Movie Service Extention for your Browser.

Instantly watch movies and TV shows from your browser.

Search directly from Chrome's address bar or launch from IMDb with a single click—no searching across multiple sites.

## Features

- 🎬 Search movies and TV shows directly from Browser's address bar
- ⚡ Instant playback with a single command
- 🎯 Smart search with support for ambiguous titles
- 📺 TV shows support season and episode selection
- 🎥 One-click **▶ Watch** button on every IMDb title page
- 🔍 Fuzzy search handles minor spelling mistakes
- 🚀 Same-tab launch for a seamless experience

## Installation

1. Get a free OMDb API key: http://www.omdbapi.com/apikey.aspx
2. Open `chrome://extensions`
3. Enable **Developer Mode**
4. Click **Load unpacked**
5. Select the project folder
6. Open the extension popup and save your OMDb API key

## Usage

### Search from the Address Bar

Type `watch` followed by a title.

```
watch interstellar
watch breaking bad
watch breaking bad 3
watch breaking bad 3 5
```

If multiple titles match, a picker lets you choose the correct one before launching.

### Launch from IMDb

Open any movie or TV show on IMDb and click the **▶ Watch** button beside the title.

Movies launch immediately.

TV shows default to **Season 1 Episode 1**.

## How It Works

MoviePilot searches OMDb to identify the correct title and retrieve its IMDb ID.

- Movies launch directly.
- TV shows automatically generate the appropriate season and episode URL.
- IMDb pages require no API lookup—the IMDb ID is extracted directly from the page.

## Project Structure

```
movie-pilot/
├── manifest.json
├── background.js          # Omnibox search & navigation
├── imdb-content.js        # IMDb integration
├── imdb-content.css
├── popup/
│   ├── popup.html
│   ├── popup.js
│   ├── picker.html
│   └── picker.js
└── utils/
    ├── omdb.js
    ├── parser.js
    └── redirect.js
```

## Tech Stack

- Chrome Extension (Manifest V3)
- JavaScript
- Chrome Omnibox API
- Chrome Tabs API
- OMDb API

## Roadmap

- Search history
- Keyboard shortcuts
- Personalized recommendations
- Watchlist synchronization
- Multiple playback providers
