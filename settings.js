// Shared by background.js and popup.js: load, save and apply the settings.

const DEFAULTS = { enabled: true, pausedSites: [] };
const PAUSE_RULE_ID = 1;
const HIDE_SCRIPT_ID = "hide-ads";

function loadSettings() {
  return browser.storage.local.get(DEFAULTS);
}

async function saveSettings(settings) {
  await browser.storage.local.set(settings);
  await applySettings(settings);
}

async function applySettings({ enabled, pausedSites }) {
  // 1. Turn the block list in rules/ads.json on or off.
  await browser.declarativeNetRequest.updateEnabledRulesets(
    enabled ? { enableRulesetIds: ["ads"] } : { disableRulesetIds: ["ads"] }
  );

  // 2. Allow everything on paused sites. The higher priority beats the block rules.
  const pauseRule = {
    id: PAUSE_RULE_ID,
    priority: 100,
    action: { type: "allowAllRequests" },
    condition: { requestDomains: pausedSites, resourceTypes: ["main_frame"] },
  };
  await browser.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [PAUSE_RULE_ID],
    addRules: pausedSites.length ? [pauseRule] : [],
  });

  // 3. Hide empty ad boxes everywhere except on paused sites.
  const filter = { ids: [HIDE_SCRIPT_ID] };
  const registered = await browser.scripting.getRegisteredContentScripts(filter);
  if (registered.length) {
    await browser.scripting.unregisterContentScripts(filter);
  }
  if (enabled) {
    const script = {
      id: HIDE_SCRIPT_ID,
      matches: ["<all_urls>"],
      css: ["hide-ads.css"],
      runAt: "document_start",
    };
    if (pausedSites.length) {
      script.excludeMatches = pausedSites.map((site) => `*://*.${site}/*`);
    }
    await browser.scripting.registerContentScripts([script]);
  }
}
