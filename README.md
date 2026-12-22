# Mixology Lab

A no-build, no-dependency cocktail companion made with HTML, CSS, and vanilla JavaScript. Recipes, inventory, and saved favorites are stored in the browser; no account, paid API, or payment details are needed.

## Run it

1. Open a terminal in this folder.
2. Start a local web server: `python3 -m http.server 8000`
3. Visit `http://localhost:8000`.

The service worker caches the app shell and illustrated recipe artwork after the first visit. Saved recipes, bar inventory, and uploaded photos are kept on this device.

## Use on iPhone

Host the folder on any static host that serves HTTPS, then open its URL in Safari and choose **Share → Add to Home Screen**. HTTPS is required for service workers and offline support on iOS. The app itself uses no paid services or external APIs.

## Included in this first version

- Six cocktail recipes with milliliter measurements, glassware, garnish, and step-by-step methods.
- Ingredient search, spirit categories, and matching against your home-bar inventory.
- Saved recipes and inventory persisted in local storage.
- Optional bottle and cocktail photo uploads, resized and stored on this device.
- A short technique guide and an installable, offline-capable app shell.
