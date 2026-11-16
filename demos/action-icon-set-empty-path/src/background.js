'use strict';

chrome.runtime.onInstalled.addListener(() => {});
chrome.runtime.onStartup.addListener(() => {});
chrome.action.onClicked.addListener(() => {});

function setTabSpecificOverride (targetTabId) {
  try {
    chrome.action.setIcon({
      tabId: targetTabId,
      path: '',
    });
  } catch {
    // do nothing
  }
}

chrome.action.setIcon({
  path: 'override.png',
}, () => {
  chrome.tabs.query({}, (tabs) => {
    tabs.forEach((tabInfo) => {
      setTabSpecificOverride(tabInfo.id);
    });
  });
});

chrome.tabs.onUpdated.addListener(setTabSpecificOverride);
chrome.tabs.onCreated.addListener((tabInfo) => {
  setTabSpecificOverride(tabInfo.id);
});
chrome.tabs.onActivated.addListener((activeInfo) => {
  setTabSpecificOverride(activeInfo.tabId);
});
if (chrome.tabs.onReplaced) {
  chrome.tabs.onReplaced.addListener(setTabSpecificOverride);
}
