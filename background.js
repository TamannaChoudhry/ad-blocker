// Runs only when the extension is installed or updated, then goes back to sleep.
browser.runtime.onInstalled.addListener(async () => {
  await applySettings(await loadSettings());
});
