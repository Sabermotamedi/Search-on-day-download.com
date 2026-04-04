const MENU_ID = "search-eric-george-lucas";
const SEARCH_URL = "https://eric.george-lucas.net/search/?s=";

function createContextMenu() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_ID,
      title: 'Search on movies for "%s"',
      contexts: ["selection"]
    });
  });
}

chrome.runtime.onInstalled.addListener(() => {
  createContextMenu();
});

chrome.runtime.onStartup.addListener(() => {
  createContextMenu();
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId !== MENU_ID || !info.selectionText) {
    return;
  }

  const query = encodeURIComponent(info.selectionText.trim());
  chrome.tabs.create({
    url: `${SEARCH_URL}${query}`
  });
});
