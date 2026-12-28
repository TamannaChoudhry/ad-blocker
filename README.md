# Ad Blocker

A small ad blocker for Firefox. It blocks requests to known ad, tracker and pop-up domains and hides the empty boxes they leave behind. It collects no data (see the [privacy policy](PRIVACY.md)).

I built this project to learn how browser extensions work. I used Claude (AI) to help me write and fix the code.

## Try it

1. Open `about:debugging#/runtime/this-firefox` in Firefox 140 or newer.
2. Click **Load Temporary Add-on** and choose `manifest.json`.

Firefox removes temporary add-ons when it restarts. To keep it installed, it has to be signed at [addons.mozilla.org](https://addons.mozilla.org/developers/).

## Use it

Click the shield icon in the toolbar to turn blocking on or off, or to pause it on the current site if something looks broken.

## Files

| File | What it does |
|---|---|
| `manifest.json` | Name, permissions and files of the extension |
| `rules/ads.json` | The domains to block |
| `hide-ads.css` | Hides empty ad boxes |
| `settings.js` | Saves and applies the settings |
| `background.js` | Applies the settings after an install or update |
| `popup.html`, `popup.css`, `popup.js` | The toolbar menu |

## Block another domain

Add it to `requestDomains` in `rules/ads.json`, then click **Reload** in `about:debugging`. Rule 1 is for ads inside pages. Rule 2 is for pop-ups and also stops new tabs from opening those domains.

## Limits

It does not reliably block YouTube ads or ads served from a website's own domain.

## About this project

This is a free hobby project, shared for learning and inspiration. It comes with no guarantee.

Licensed under the [MIT License](LICENSE).
