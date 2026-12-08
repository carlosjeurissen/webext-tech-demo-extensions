'use strict';

const resultEl = document.getElementById('ref-result');

function loadResult (result) {
  console.log("loadResult", result);
  resultEl.style.color = '';
  resultEl.textContent = JSON.stringify(result);
}

function loadError (error) {
  resultEl.style.color = 'red';
  console.log("loadError", error);
  resultEl.textContent = error && error.message;
}

document.getElementById('ref-request').addEventListener('click', () => {
  try {
    chrome.permissions.request({
      permissions: ['storage'],
    }, (result) => {
      const error = chrome.runtime.lastError;
      if (error) {
        loadError(error);
      } else {
        loadResult(result);
      }
    });
  } catch (e) {
    loadError(e);
  }
});
