// Apply saved preferences before first paint. Private browsing may disable storage.
try {
  const root = document.documentElement;
  if (localStorage.getItem('cx-language') === 'en') root.lang = 'en';
  if (localStorage.getItem('cx-theme') === 'dark') root.dataset.theme = 'dark';
} catch {}
