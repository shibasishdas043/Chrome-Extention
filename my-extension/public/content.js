// This runs on every webpage
console.log("Content script loaded on:", window.location.href);

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_TITLE") {
    sendResponse({ title: document.title });
  }
});
