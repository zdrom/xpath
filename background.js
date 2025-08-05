chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "copyXPath",
    title: "Copy XPath",
    contexts: ["all"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "copyXPath") {
    chrome.tabs.sendMessage(tab.id, {
      action: "getXPath"
    });
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "copyToClipboard") {
    chrome.scripting.executeScript({
      target: { tabId: sender.tab.id },
      func: (xpath) => {
        navigator.clipboard.writeText(xpath).then(() => {
          console.log("XPath copied to clipboard:", xpath);
        });
      },
      args: [message.xpath]
    });
  }
});