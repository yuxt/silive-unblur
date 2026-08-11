"use strict";

const toggle = document.querySelector("#enabled");
const status = document.querySelector("#status");

function setStatus(state) {
  toggle.checked = state.enabled;
  status.textContent = state.enabled
    ? `On · ${state.modified || 0} element${state.modified === 1 ? "" : "s"} adjusted`
    : "Off";
}

async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function send(message) {
  const tab = await activeTab();
  if (!tab?.id || !/^https:\/\/(?:www\.)?silive\.com\//i.test(tab.url || "")) {
    throw new Error("Open a silive.com article to use this extension.");
  }
  return chrome.tabs.sendMessage(tab.id, message);
}

toggle.addEventListener("change", async () => {
  toggle.disabled = true;
  try {
    setStatus(await send({
      type: "SILIVE_UNBLUR_SET_ENABLED",
      enabled: toggle.checked
    }));
  } catch (error) {
    status.textContent = error.message;
    toggle.checked = !toggle.checked;
  } finally {
    toggle.disabled = false;
  }
});

send({ type: "SILIVE_UNBLUR_GET_STATE" })
  .then(setStatus)
  .catch((error) => {
    toggle.disabled = true;
    status.textContent = error.message;
  });
