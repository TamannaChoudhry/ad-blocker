// Runs only when the extension is installed or updated, then goes back to sleep.
importScripts("settings.js");

chrome.runtime.onInstalled.addListener(async () => {
  await applySettings(await loadSettings());
});
