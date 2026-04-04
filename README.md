# Search on movies

`Search on movies` is a Chrome extension built with TypeScript.

It adds a custom right-click menu item when you select text on a web page. Clicking that menu item opens a new tab and searches the selected text on:

`https://eric.george-lucas.net/search/?s=<selected text>`

## What this project is for

This project is for quickly searching movie titles, names, or any selected text on the target movie website directly from Chrome without copying and pasting into the site manually.

## Features

- Chrome context menu integration
- Search selected text on the target movie website
- TypeScript source code
- Manifest V3 extension setup
- Custom transparent orange play icon

## Tech stack

- TypeScript
- Chrome Extension Manifest V3
- `chrome.contextMenus`
- `chrome.tabs`

## Project structure

- `src/background.ts`: extension background service worker
- `manifest.json`: Chrome extension manifest
- `icons/`: extension icon files
- `dist/`: generated build output loaded by Chrome

## Install dependencies

```bash
npm install
```

## Build the extension

```bash
npm run build
```

This creates the compiled extension in the `dist/` folder.

## Install it in Chrome

1. Open Chrome
2. Go to `chrome://extensions`
3. Enable `Developer mode`
4. Click `Load unpacked`
5. Select the `dist/` folder from this project

Project path:

`/home/saber/Repository/MyProjects/extention/Search-on-day-download.com/dist`

## What you will see after installation

After the extension is loaded in Chrome:

- the extension appears in `chrome://extensions` with the name `Search on movies`
- the orange play icon is available as the extension icon
- when you select text on any page and right-click, Chrome shows the menu item `Search on movies for "..."`
- clicking that menu item opens a new tab with search results from the target movie site

Screenshot placeholder for the installed result:

`docs/context-menu-result.png`

If that screenshot file is added to the repository later, use this Markdown line in the README:

```md
![Installed context menu result](docs/context-menu-result.png)
```

## How to use it

1. Open any webpage in Chrome
2. Select some text
3. Right-click
4. Click `Search on movies for "..."`
5. A new tab opens with the search results on the target site

## Rebuild after changes

Whenever you update the code:

```bash
npm run build
```

Then reload the extension in `chrome://extensions`.

## Notes

- Load `dist/` in Chrome, not the project root
- `dist/`, `.zip`, `.crx`, and `.pem` are generated files and are ignored by Git
- Chrome controls some parts of the context menu appearance
