chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed!");
});

// Listen for messages from popup or content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "HELLO") {
    sendResponse({ reply: "Hello from background!" });
  }
});
