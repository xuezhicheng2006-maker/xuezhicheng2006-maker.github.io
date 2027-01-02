// Apply saved preferences before first paint. Private browsing may disable storage.
const root = document.documentElement;
root.dataset.theme = 'dark';
try {
  if (localStorage.getItem('cx-language') === 'en') root.lang = 'en';
  if (localStorage.getItem('cx-theme') === 'light') root.dataset.theme = 'light';
} catch {}
