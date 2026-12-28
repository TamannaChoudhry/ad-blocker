const enabledBox = document.getElementById("enabled");
const siteText = document.getElementById("site");
const pauseButton = document.getElementById("pause");
const errorText = document.getElementById("error");

let settings;
let tab;
let site; // for example "poki.com", or null on pages that are not websites

function siteFromUrl(url) {
  if (!url || !/^https?:/.test(url)) return null;
  return new URL(url).hostname.replace(/^www\./, "");
}

// Pausing "poki.com" also pauses "games.poki.com".
function pausesThisSite(name) {
  return site === name || Boolean(site?.endsWith(`.${name}`));
}

function show() {
  const pausedName = settings.pausedSites.find(pausesThisSite);
  const paused = Boolean(pausedName);
  enabledBox.checked = settings.enabled;
  enabledBox.disabled = false;
  pauseButton.disabled = !site || !settings.enabled;
  pauseButton.textContent = paused ? "Block ads on this site again" : "Pause on this site";
  if (!site) siteText.textContent = "This page is not a website.";
  else if (!settings.enabled) siteText.textContent = "Blocking is off everywhere.";
  else siteText.textContent = paused ? `Paused on ${pausedName}` : `Blocking ads on ${site}`;
}

async function change(newValues) {
  const focused = document.activeElement;
  enabledBox.disabled = pauseButton.disabled = true;
  errorText.hidden = true;
  try {
    const next = { ...settings, ...newValues };
    await saveSettings(next);
    settings = next;
    if (site) await browser.tabs.reload(tab.id);
  } catch (error) {
    errorText.textContent = `Could not save: ${error.message}`;
    errorText.hidden = false;
  }
  show();
  focused.focus(); // disabling a button drops keyboard focus, so put it back
}

enabledBox.addEventListener("change", () => change({ enabled: enabledBox.checked }));

pauseButton.addEventListener("click", () => {
  const others = settings.pausedSites.filter((name) => !pausesThisSite(name));
  const paused = others.length !== settings.pausedSites.length;
  change({ pausedSites: paused ? others : [...others, site] });
});

async function start() {
  settings = await loadSettings();
  [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  site = siteFromUrl(tab?.url);
  show();
}

start();
