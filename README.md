# Search on movies

`Search on movies` is a Chrome extension built with TypeScript.

It adds a custom right-click menu item when you select text on a web page. Clicking that menu item opens a new tab and searches the selected text on:

`https://eric.george-lucas.net/search/?s=<selected text>`

## Installation

### Option 1: Load unpacked in Chrome

1. Open Chrome
2. Go to `chrome://extensions`
3. Enable `Developer mode`
4. Click `Load unpacked`
5. Select this folder:

`/home/saber/Repository/MyProjects/extention/Search-on-day-download.com/dist`

### Option 2: Install from the packaged release

1. Download the latest release assets from GitHub
2. Try `search-on-movies-v1.0.0.crx` if your Chrome build allows `.crx` installation
3. If Chrome blocks `.crx` installation, use `Load unpacked` with the `dist/` folder instead

### Build before installing

```bash
npm install
npm run build
```

## What this project is for

This project helps you quickly search movie titles, names, or any selected text on the target movie website directly from Chrome, without manually copying and pasting the text.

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
- `dist/`: generated build output that Chrome loads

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

## Easy install files

This repository can also include these packaged files for easier sharing:

- `search-on-movies-v1.0.0.crx`: packed Chrome extension
- `search-on-movies-v1.0.0.zip`: zipped extension files

Important:

- Keep `search-on-movies.pem` private
- Do not commit the `.pem` file to Git because it is the private signing key
- The most reliable local install method is still `Load unpacked` with the `dist/` folder

If you want to try the packed file:

1. Open `chrome://extensions`
2. Enable `Developer mode`
3. Drag `search-on-movies-v1.0.0.crx` into the page if your Chrome build allows it

If Chrome blocks `.crx` installation, use `Load unpacked` with `dist/` instead.

## Release files

Generated package files in this repository:

- `search-on-movies-v1.0.0.crx`: packed Chrome extension file
- `search-on-movies-v1.0.0.zip`: zip archive of the built extension
- `search-on-movies.pem`: private signing key used for packing updates

Security note:

- Keep `search-on-movies.pem` private
- Commit packaged `.crx` and `.zip` files only if you want to distribute builds from the repository
- Never share the `.pem` file publicly

## What you will see after installation

After the extension is loaded in Chrome:

- The extension appears in `chrome://extensions` with the name `Search on movies`
- The orange play icon appears as the extension icon
- When you select text on any page and right-click, Chrome shows the menu item `Search on movies for "..."`
- Clicking that menu item opens a new tab with search results from the target movie site

Installed context menu result:

![Installed context menu result](docs/context-menu-result.png)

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
- `dist/` is generated and ignored by Git
- `.pem` stays ignored because it is private
- Chrome controls some parts of the context menu appearance
