'use strict';

const baseUrl = 'https://www.example.com/webext-demos/content-scripts-active-tab-declarative-idle';

// trigger initial permission prompt in safari
fetch(baseUrl);

chrome.runtime.onInstalled.addListener(() => {});
chrome.runtime.onStartup.addListener(() => {});
chrome.action.onClicked.addListener(() => {});

chrome.tabs.create({
  url: baseUrl,
});
