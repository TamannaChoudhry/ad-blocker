# Ad Blocker

A small ad blocker for Chrome. It blocks requests to known ad, tracker and pop-up domains and hides the empty boxes they leave behind. It collects no data (see the [privacy policy](PRIVACY.md)).

I built this project to learn how browser extensions work. I used Claude (AI) to help me write and fix the code.

## Install it

1. On GitHub, click **Code** > **Download ZIP** and unpack it.
2. Open `chrome://extensions` in Chrome 123 or newer.
3. Turn on **Developer mode** in the top right corner.
4. Click **Load unpacked** and choose the folder that contains `manifest.json`.

Keep the folder: Chrome loads the extension from there each time it starts.

## Use it

Click the puzzle icon in the toolbar and pin My Ad Blocker. Then click the shield icon to turn blocking on or off, or to pause it on the current site if something looks broken.

## Files

| File | What it does |
|---|---|
| `manifest.json` | Name, permissions and files of the extension |
| `rules/ads.json` | The domains to block |
| `hide-ads.css` | Hides empty ad boxes |
| `settings.js` | Saves and applies the settings |
| `background.js` | Applies the settings after an install or update |
| `popup.html`, `popup.css`, `popup.js` | The toolbar menu |
| `icons/` | The shield icon in four sizes |

## Block another domain

Add it to `requestDomains` in `rules/ads.json`, then click the reload arrow on the extension in `chrome://extensions`. Rule 1 is for ads inside pages. Rule 2 is for pop-ups and also stops new tabs from opening those domains.

## Limits

It does not reliably block YouTube ads or ads served from a website's own domain.

## About this project

This is a free hobby project, shared for learning and inspiration. It comes with no guarantee.

Licensed under the [MIT License](LICENSE).
