# Search on movies Extension

This Chrome extension adds a right-click menu item for selected text:

`Search on movies for "..."`

When clicked, it opens:

`https://eric.george-lucas.net/search/?s=<selected text>`

## Tech

- TypeScript
- Chrome Extension Manifest V3
- `chrome.contextMenus`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Build the extension:

```bash
npm run build
```

3. Open Chrome and go to `chrome://extensions`
4. Enable **Developer mode**
5. Click **Load unpacked**
6. Select the `dist` folder

## Files

- `src/background.ts`: creates the context menu and opens the search page
- `manifest.json`: extension configuration copied into `dist/`
- `tsconfig.json`: TypeScript build config
- `icons/`: generated PNG icons used by Chrome

## Note About Icons

Chrome controls how context-menu entries are rendered. The extension now includes movie-themed icons for Chrome UI, but the right-click menu appearance itself is still ultimately controlled by Chrome.
