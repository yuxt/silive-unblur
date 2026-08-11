(() => {
  "use strict";

  const ROOT_CLASS = "silive-unblur-enabled";
  const STATE_KEY = "siliveUnblurEnabled";

  let enabled = true;

  function countBlurredParagraphs() {
    return document.querySelectorAll(".article__paragraph--blur").length;
  }

  function setEnabled(nextEnabled) {
    enabled = Boolean(nextEnabled);
    document.documentElement?.classList.toggle(ROOT_CLASS, enabled);
    return { enabled, modified: enabled ? countBlurredParagraphs() : 0 };
  }

  function start() {
    // Let the browser perform its normal selection and copy actions even when
    // the page registers handlers that try to intercept them.
    document.addEventListener("selectstart", stopPageInterception, true);
    document.addEventListener("copy", stopPageInterception, true);

    chrome.storage.local.get({ [STATE_KEY]: true }, (result) => {
      setEnabled(result[STATE_KEY]);
    });
  }

  function stopPageInterception(event) {
    if (enabled && event.target.closest?.(".article__paragraph--blur")) {
      event.stopImmediatePropagation();
    }
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === "SILIVE_UNBLUR_GET_STATE") {
      sendResponse({ enabled, modified: enabled ? countBlurredParagraphs() : 0 });
      return;
    }

    if (message?.type === "SILIVE_UNBLUR_SET_ENABLED") {
      const state = setEnabled(message.enabled);
      chrome.storage.local.set({ [STATE_KEY]: enabled });
      sendResponse(state);
    }
  });

  if (document.documentElement) start();
})();
