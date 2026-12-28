const NAZZEL_ENDPOINT = 'http://127.0.0.1:47821/api/extension/send';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'nazzel-analyze',
    title: 'Download with Nazzel',
    contexts: ['page', 'link', 'video'],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== 'nazzel-analyze') return;
  const targetUrl = info.linkUrl || info.srcUrl || info.pageUrl || tab?.url || '';
  if (!/^https?:\/\//i.test(targetUrl)) return;
  try {
    await fetch(NAZZEL_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: targetUrl, mode: 'analyze' }),
    });
  } catch {
    // Nazzel desktop app is not running
  }
});
