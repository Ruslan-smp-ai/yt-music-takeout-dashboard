# Google Takeout Setup Guide

This app reads YouTube Music history from a Google Takeout export. It does not connect to your Google account directly.

## Export Steps

1. Go to [Google Takeout](https://takeout.google.com/).
2. Click **Deselect all** so the export stays small.
3. Select **YouTube and YouTube Music**.
4. Open the product options and keep watch history enabled.
5. Choose HTML for history data if Google shows a format selector.
6. Create the export.
7. Download the archive after Google finishes preparing it.
8. Extract the archive into this project folder.

Google’s official guide for downloading account data is available at <https://support.google.com/accounts/answer/3024190>.

## Expected File

The default project config points to:

```text
история/история-просмотров.html
```

That path matches a Russian-language Takeout export. Other Google account languages can produce different folder or file names. If your export differs, find the watch history HTML file and update:

```js
// src/data/takeout.js
export const HISTORY_FILE = {
  label: "Watch history",
  path: "your/path/to/watch-history.html",
};
```

## Keeping Data Private

Takeout data is personal. The repository `.gitignore` excludes common Takeout folders, archives, and the current local Russian folder names. Before publishing, check `git status` and make sure your exported data is not staged.
