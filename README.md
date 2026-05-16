# YouTube Music Takeout Dashboard

A local React dashboard for exploring your YouTube Music listening history from Google Takeout. It runs in the browser with Vite, reads exported Takeout files from your local project folder, and does not send your history to any external API.

## Preview

![YouTube Music Takeout Dashboard preview](docs/assets/screencapture.png)

## Features

- Parses YouTube Music watch history from Google Takeout HTML.
- Shows a full track table with play count, first seen date, and last seen date.
- Supports search, semicolon-separated include/exclude filters, date range filters, sorting, marked-only mode, and Latin-only title filtering.
- Supports Ukrainian, English, and Russian interface languages.
- Lets you mark tracks with colors and keep those marks in `localStorage`.
- Includes a local recommendation panel that scores tracks by listening frequency, recency, channel affinity, seed-track similarity, and mood keywords.
- Opens YouTube links in one reused browser tab instead of creating a new tab every time.

## Tech Stack

- React
- Vite
- lucide-react icons
- shadcn/ui-inspired CSS tokens and component structure
- System UI font stack, so there is no external font dependency

## Quick Start

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5177`.

The app expects your Google Takeout watch history HTML at:

```text
история/история-просмотров.html
```

If your Takeout export uses another language or folder layout, update `HISTORY_FILE.path` in `src/data/takeout.js`.

## Required Data

Required:

- YouTube / YouTube Music watch history exported as HTML from Google Takeout.
- The currently configured local path is `история/история-просмотров.html`.

Optional:

- Library CSVs, playlists, subscriptions, channel settings, and live chats can stay in the extracted Takeout folder, but the current dashboard does not require them.

Private data folders and archives are ignored by `.gitignore`. Do not commit your Takeout export to a public repository.

## Getting Google Takeout Data

1. Open [Google Takeout](https://takeout.google.com/).
2. Click **Deselect all**.
3. Select **YouTube and YouTube Music**.
4. In the product options, include watch history and choose HTML if the format option is available.
5. Create the export and wait for Google to prepare the download.
6. Download the archive and extract it into the project root.
7. Confirm that the watch history HTML exists at the path configured in `src/data/takeout.js`.

Google’s official Takeout instructions are here: <https://support.google.com/accounts/answer/3024190>.

For more detail, see [docs/google-takeout.md](docs/google-takeout.md), [docs/data-requirements.md](docs/data-requirements.md), and [docs/architecture.md](docs/architecture.md).

## Project Structure

```text
src/
  App.jsx                     # Application state and feature composition
  main.jsx                    # React entry point
  components/                 # UI panels and table components
    ui/                       # Small reusable UI primitives
  config/                     # UI constants and default filter state
  data/                       # Takeout loading and parsing
  features/music/             # Music-specific filtering/sorting logic
  hooks/                      # Shared React hooks
  i18n/                       # Interface translations
  lib/                        # Formatting, utilities, local recommendation logic
```

## Scripts

```bash
npm run dev      # Start local development server
npm run build    # Build production assets
npm run preview  # Preview production build locally
```

## Privacy Notes

This is intended as a local-first tool. The recommendation logic is heuristic and runs in the browser. The app does not use OpenAI, YouTube APIs, Google Fonts, or any server-side backend.
