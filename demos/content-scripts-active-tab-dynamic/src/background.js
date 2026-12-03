'use strict';

const baseUrl = 'https://www.example.com/webext-demos/content-scripts-active-tab-dynamic';

// trigger initial permission prompt in safari
fetch(baseUrl);

chrome.runtime.onInstalled.addListener(() => {});
chrome.runtime.onStartup.addListener(() => {});
chrome.action.onClicked.addListener(() => {});

chrome.tabs.create({
  url: baseUrl,
});

chrome.scripting.registerContentScripts([{
  id: 'start',
  matches: [baseUrl],
  js: ['/document-start.js'],
  runAt: 'document_start',
}, {
  id: 'idle',
  matches: [baseUrl],
  js: ['/document-idle.js'],
  runAt: 'document_idle',
}, {
  id: 'end',
  matches: [baseUrl],
  js: ['/document-end.js'],
  runAt: 'document_end',
}]);
