# Architecture

The app is intentionally small, but the source is split by responsibility so it can grow without turning `main.jsx` into a catch-all file.

## Entry Points

- `src/main.jsx` mounts React and imports global styles.
- `src/App.jsx` owns top-level state, data loading, feature composition, and cross-component actions such as marking tracks or opening YouTube links.

## Data Layer

- `src/data/takeout.js` loads and parses Google Takeout HTML.
- `HISTORY_FILE.path` is the only required path setting for the current dashboard.
- `buildTrackStats()` converts raw watch events into unique track rows with play counts and first/last seen dates.

## Feature Logic

- `src/features/music/filterTracks.js` contains filtering, semicolon-separated term parsing, Latin-only matching, and table sorting.
- `src/lib/musicAi.js` contains the local heuristic recommender. It does not call external APIs.
- `src/lib/format.js` contains display formatting helpers.
- `src/lib/utils.js` contains shared class name merging.
- `src/i18n/translations.js` contains Ukrainian, English, and Russian interface strings.

## UI

- `src/components/FiltersPanel.jsx` renders text filters, date filters, and sort controls.
- `src/components/ToolbarPanel.jsx` renders mark colors and quick toggles.
- `src/components/AiPanel.jsx` renders mood controls and local recommendations.
- `src/components/TracksTable.jsx` renders the track list and table sort headers.
- `src/components/ui/` contains small reusable primitives inspired by shadcn/ui naming and styling.

## Styling

- `src/styles.css` defines the dark YouTube Music-like palette, shadcn-style design tokens, responsive grid behavior, buttons, fields, cards, language switcher, and table states.
- `index.html` uses the system UI font stack and links the local SVG favicon from `public/favicon.svg`.

## Data Privacy Boundary

Personal Takeout files are intentionally outside `src/` and are ignored by `.gitignore`. The app reads them locally during development through the Vite dev server.
