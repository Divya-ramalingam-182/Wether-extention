const statusEl = document.getElementById("status");
const btn = document.getElementById("toggle");

function render(enabled) {
  statusEl.textContent = enabled ? "Notifications: ON (every 1 hour)" : "Notifications: OFF";
  btn.textContent = enabled ? "Turn OFF" : "Turn ON";
}

chrome.storage.local.get("enabled", ({ enabled }) => render(!!enabled));

btn.addEventListener("click", async () => {
  const { enabled } = await chrome.storage.local.get("enabled");
  const next = !enabled;
  await chrome.storage.local.set({ enabled: next });
  chrome.runtime.sendMessage({ action: next ? "start" : "stop" });
  render(next);
});