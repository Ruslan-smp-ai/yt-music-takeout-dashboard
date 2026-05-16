# Data Requirements

## Required

The dashboard needs one Google Takeout file:

```text
YouTube / YouTube Music watch history HTML
```

The current default path is:

```text
история/история-просмотров.html
```

The parser expects Takeout’s HTML structure with history cards containing:

- Product name, for example YouTube Music.
- Track/video link.
- Channel or artist link.
- Watch date and time.

## Supported Dates

The parser currently supports Russian and English month names, which covers the local dataset and many English Google Takeout exports. If your account language uses another date language, add month names to `MONTHS` in `src/data/takeout.js`.

## Optional Data

These files can exist in your extracted Takeout folder, but the current dashboard does not require them:

- `music (library and uploads)/music library songs.csv`
- playlist CSVs
- subscription CSVs
- channel settings CSVs
- live chat CSVs

They are good candidates for future dashboard sections, but the current app intentionally focuses on the YouTube Music history table and local recommendations.

## Deployment Model

This project is designed for local use:

```bash
npm install
npm run dev
```

You can build the static app with:

```bash
npm run build
```

Do not deploy the built app together with your private Takeout files unless you are intentionally hosting that data somewhere private and access-controlled.
