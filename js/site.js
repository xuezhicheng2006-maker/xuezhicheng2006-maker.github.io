import { root, t, el, link, icon, lang } from './ui.js';
import { loadContent, showContent } from './content.js';

const page = document.body.dataset.page;
const header = document.querySelector('header');
const footer = document.querySelector('footer');
const navigation = [
  ['index', '首页', 'Home'], ['about', '关于我', 'About'],
  ['projects', '作品', 'Projects'], ['insights', '洞察', 'Insights'],
  ['library', '书房', 'Library'], ['journey', '轨迹', 'Journey']
];
const brand = link('index.html', 'brand', 'Consting Xue');
const nav = el('nav');
nav.id = 'navigation';
const language = el('button', 'language');
const theme = el('button', 'theme');
const menu = el('button', 'menu');
menu.setAttribute('aria-controls', nav.id);
header.append(el('div', 'wrap bar', brand, el('div', 'controls', language, theme, menu), nav));
const topButton = el('a', 'top');
topButton.href = '#main';
footer.append(el('div', 'wrap foot', el('small', '', '© Consting Xue'), topButton));
document.querySelectorAll('[data-icon]').forEach(i => i.replaceWith(icon(i.dataset.icon)));
const labels = [...document.querySelectorAll('[data-en]')].map(node => [node, node.textContent]);

function save(key, value) {
  try { localStorage.setItem('cx-' + key, value); } catch {}
}

function setMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? t('关闭菜单', 'Close menu') : t('打开菜单', 'Open menu'));
  menu.replaceChildren(icon(open ? 'close' : 'menu'));
}

function updateTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.title = dark ? t('切换到浅色主题', 'Use light theme') : t('切换到深色主题', 'Use dark theme');
  theme.setAttribute('aria-label', theme.title);
  theme.replaceChildren(icon(dark ? 'sun' : 'moon'));
  document.querySelector('meta[name="theme-color"]').content = dark ? '#000000' : '#ffffff';
}

function translate() {
  labels.forEach(([node, zh]) => { node.textContent = t(zh, node.dataset.en); });
  nav.setAttribute('aria-label', t('主导航', 'Main'));
  nav.replaceChildren(...navigation.map(([key, zh, en]) => {
    const item = link(key + '.html', '', t(zh, en));
    if (key === ({ project: 'projects', article: 'insights' }[page] || page)) {
      item.setAttribute('aria-current', 'page');
    }
    return item;
  }));
  language.setAttribute('aria-label', t('EN · Switch to English', '中文 · 切换至中文'));
  language.lang = t('en', 'zh-CN');
  language.replaceChildren(t('EN', '中文'));
  topButton.replaceChildren(t('返回顶部', 'Back to top'), icon('up'));
  updateTheme();
  setMenu(header.classList.contains('open'));
  showContent(page);
}

theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save('theme', root.dataset.theme);
  updateTheme();
});

language.addEventListener('click', () => {
  // Anchor the visible content even if translated paragraphs wrap differently.
  const selector = 'main h1, main h2, main p, main figure, .project-card, .entry, .book, footer';
  const anchors = [...document.querySelectorAll(selector)];
  const index = anchors.findIndex(node => node.getBoundingClientRect().bottom > header.offsetHeight);
  const y = anchors[index]?.getBoundingClientRect().top;
  const position = scrollY;
  root.lang = t('en', 'zh-CN');
  save('language', lang());
  translate();
  const after = document.querySelectorAll(selector)[index];
  const shift = position && after ? after.getBoundingClientRect().top - y : 0;
  window.scrollBy({ top: shift, behavior: 'instant' });
});

menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
for (const type of ['click', 'focusin']) {
  document.addEventListener(type, event => {
    if (header.classList.contains('open') && !event.composedPath().includes(header)) setMenu(false);
  });
}
nav.addEventListener('click', () => setMenu(false));
window.matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));
topButton.addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('main').focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});

function updateHeader() {
  header.classList.toggle('scrolled', scrollY > 12);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
translate();
await loadContent(page);
showContent(page);

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 32px' });
  document.querySelectorAll('.activity section, .project-card, .about-list section, .entry, .book, .project-detail').forEach(node => {
    if (node.getBoundingClientRect().top > innerHeight) {
      node.classList.add('reveal');
      reveal.observe(node);
    }
  });
}
