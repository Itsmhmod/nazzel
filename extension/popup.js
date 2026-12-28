const NAZZEL_ENDPOINT = 'http://127.0.0.1:47821/api/extension/send';
let currentUrl = '';

const urlEl = document.getElementById('tabUrl');
const statusEl = document.getElementById('status');

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  currentUrl = tabs?.[0]?.url || '';
  urlEl.textContent = currentUrl || 'No active URL';
});

async function sendToNazzel(mode) {
  if (!/^https?:\/\//i.test(currentUrl)) {
    statusEl.className = 'status err';
    statusEl.textContent = 'Open a video or playlist page first.';
    return;
  }
  statusEl.className = 'status';
  statusEl.textContent = 'Sending to Nazzel...';
  try {
    const res = await fetch(NAZZEL_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: currentUrl, mode }),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    statusEl.className = 'status ok';
    statusEl.textContent = 'Sent to Nazzel Desktop App!';
  } catch {
    statusEl.className = 'status err';
    statusEl.textContent = 'Start Nazzel Desktop App first.';
  }
}

document.getElementById('btnAnalyze').addEventListener('click', () => sendToNazzel('analyze'));
document.getElementById('btnBest').addEventListener('click', () => sendToNazzel('best'));
document.getElementById('btnAudio').addEventListener('click', () => sendToNazzel('audio'));
