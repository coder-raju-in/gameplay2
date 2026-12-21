# Gameplay2

A responsive static website starter for Gameplay2: computer practice games and a browser-based Python playground.

## Files
- `index.html` — home page and sections
- `css/style.css` — responsive dark/light interface
- `js/app.js` — game logic and Python runner

## Run locally
Open `index.html` in a modern browser with an internet connection. The Python playground loads Pyodide from its CDN the first time you run code.

## Publish with GitHub Pages
1. Create a public repository named `gameplay2`.
2. Upload the contents of this folder (not the outer folder itself). `index.html` must be at the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for the published URL shown in the Pages section.

## Before launch
- Replace the placeholder ad spaces only after the site is approved by an ad provider. Never place ads over game controls or active gameplay.
- Add a privacy page and contact details before applying for advertising.
- The Python playground executes code locally in the visitor's browser using Pyodide. It does not send code to your server. Very long or resource-heavy code may make a browser tab unresponsive; use only trusted practice code.
- This is a front-end static site. Accounts, leaderboards shared between visitors, and server-side Python execution need a backend and are not included.


## Install as an app (PWA)
This project includes a web app manifest, 192px and 512px PNG icons, and a service worker.
After publishing on GitHub Pages over HTTPS:
1. Open the published site in Chrome on Android.
2. Wait for the page to finish loading.
3. Open Chrome's ⋮ menu and choose **Install app** (or **Add to Home screen**, depending on Chrome version).
4. Confirm the install prompt.

The service worker caches the app shell for offline opening. The Python playground still needs an internet connection on first use because Pyodide is loaded from a CDN.
