let rightClickedElement = null;

document.addEventListener('contextmenu', (event) => {
  rightClickedElement = event.target;
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "getXPath" && rightClickedElement) {
    const xpath = getXPath(rightClickedElement);
    chrome.runtime.sendMessage({
      action: "copyToClipboard",
      xpath: xpath
    });
  }
});

function getXPath(element) {
  if (!element || element.nodeType !== Node.ELEMENT_NODE) {
    return '';
  }
  
  if (element.id) {
    return `//*[@id="${element.id}"]`;
  }
  
  const parts = [];
  
  while (element && element.nodeType === Node.ELEMENT_NODE) {
    let tagName = element.tagName.toLowerCase();
    
    if (element.parentNode) {
      const siblings = Array.from(element.parentNode.children);
      const sameTagSiblings = siblings.filter(sibling => 
        sibling.tagName.toLowerCase() === tagName
      );
      
      if (sameTagSiblings.length > 1) {
        const index = sameTagSiblings.indexOf(element) + 1;
        tagName += `[${index}]`;
      }
    }
    
    parts.unshift(tagName);
    element = element.parentNode;
    
    if (element && element.nodeType === Node.DOCUMENT_NODE) {
      break;
    }
  }
  
  return '/' + parts.join('/');
}