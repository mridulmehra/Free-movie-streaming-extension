const input = document.getElementById('apiKey');
const status = document.getElementById('status');

chrome.storage.sync.get('omdbApiKey', ({ omdbApiKey }) => {
  if (omdbApiKey) input.value = omdbApiKey;
});

document.getElementById('save').addEventListener('click', () => {
  const key = input.value.trim();
  chrome.storage.sync.set({ omdbApiKey: key }, () => {
    status.textContent = key ? 'Saved ✓' : 'Cleared';
    setTimeout(() => (status.textContent = ''), 1500);
  });
});
