import { t, lang, el, link, icon } from './ui.js';

const data = {};
const params = new URLSearchParams(location.search);
const byId = id => document.getElementById(id);
const local = field => typeof field === 'string' ? field : field?.[lang()] ?? field?.zh ?? field?.en ?? '';
const detail = (type, id) => type + '.html?id=' + encodeURIComponent(id);
const photo = (src, alt) => {
  const image = new Image();
  image.loading = 'lazy';
  image.decoding = 'async';
  image.alt = alt;
  image.src = src;
  return image;
};

function date(value) {
  const time = el('time');
  time.dateTime = value;
  time.textContent = new Intl.DateTimeFormat(t('zh-CN', 'en-US'), {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
  }).format(new Date(value));
  return time;
}

function metadata(title, summary) {
  document.title = title + ' · Consting Xue';
  document.querySelector('meta[name="description"]').content = summary;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = summary;
  const url = new URL(detail(document.body.dataset.page, params.get('id')), document.querySelector('link[rel="canonical"]').href);
  document.querySelector('link[rel="canonical"]').href = url.href;
  document.querySelector('meta[property="og:url"]').content = url.href;
}

function projectCard(project, index) {
  const cover = project.images[0];
  return link(detail('project', project.id), 'project-card',
    el('div', 'art', photo(cover.src, local(cover.alt))),
    el('div', 'card-copy',
      el('span', 'number', String(index + 1).padStart(2, '0')),
      el('span', 'status', local(project.status)),
      el(byId('motto') ? 'h3' : 'h2', '', local(project.title), icon('arrow')),
      el('p', '', local(project.description))
    )
  );
}

function projectPage(project) {
  if (!project) return el('h1', '', t('未找到作品', 'Project not found'));
  metadata(local(project.title), local(project.description));
  const intro = el('div', 'detail-intro',
    el('span', 'status', local(project.status)),
    el('h1', '', local(project.title)),
    el('p', '', local(project.description))
  );
  if (project.demo && /^https:\/\//i.test(project.demo)) {
    intro.append(link(project.demo, 'button', t('查看演示', 'View demo'), icon('arrow')));
  }
  const gallery = project.images.map(image => el('figure', '',
    photo(image.src, local(image.alt)), el('figcaption', '', local(image.caption))));
  const info = el('div', 'about-list project-detail');
  for (const [heading, text] of [
    [t('创作动机', 'Motivation'), [project.motivation]],
    [t('开发过程', 'Development log'), project.process]
  ]) {
    const paragraphs = text.filter(Boolean).map(item => el('p', '', local(item)));
    if (!paragraphs.length) paragraphs.push(el('p', 'subtle', t('待补充', 'No notes yet.')));
    info.append(el('section', '', el('h2', '', heading), el('div', '', ...paragraphs)));
  }
  return el('div', '', intro, ...gallery, info);
}

const categories = {
  all: ['全部', 'All'],
  ai: ['人工智能', 'Artificial Intelligence'],
  web3: ['区块链与 Web3', 'Blockchain & Web3'],
  computing: ['去中心化算力', 'Decentralized Computing'],
  business: ['商业与战略', 'Business & Strategy'],
  personal: ['个人思考', 'Personal Thoughts']
};
const categoryName = key => t(...categories[key]);
const articleLang = item => item[lang()] ? lang() : item.original;
const articleText = item => item[articleLang(item)];
const bodyLang = item => articleLang(item) === 'zh' ? 'zh-CN' : 'en';

function articleInfo(item) {
  const meta = el('div', 'meta', el('span', '', categoryName(item.category)), date(item.date),
    el('span', '', item.minutes + t(' 分钟阅读', ' min read')));
  if (articleLang(item) !== lang()) {
    meta.append(el('span', 'status', t('英文原文', 'Original in Chinese')));
  }
  return meta;
}

function articlePage(item) {
  if (!item) return el('h1', '', t('未找到文章', 'Article not found'));
  const { title, summary, body } = articleText(item);
  metadata(title, summary);
  const content = el('div', 'prose', el('h1', '', title), el('p', 'summary', summary));
  content.lang = bodyLang(item);
  for (const paragraph of body) {
    content.append(paragraph.startsWith('## ') ? el('h2', '', paragraph.slice(3)) : el('p', '', paragraph));
  }
  return el('div', '', articleInfo(item), content);
}

const search = byId('search');
let category = Object.hasOwn(categories, params.get('category')) ? params.get('category') : 'all';
if (search) {
  search.value = params.get('q') || '';
  search.addEventListener('input', updateFilters);
}

function updateFilters() {
  const url = new URL(location.href);
  if (search.value) url.searchParams.set('q', search.value);
  else url.searchParams.delete('q');
  if (category !== 'all') url.searchParams.set('category', category);
  else url.searchParams.delete('category');
  history.replaceState(null, '', url);
  for (const button of byId('filters').children) {
    button.setAttribute('aria-pressed', String(button.value === category));
  }
  if (data.articles) showArticles(data.articles);
}

function filters() {
  search.placeholder = t('搜索文章', 'Search articles');
  search.setAttribute('aria-label', search.placeholder);
  const group = byId('filters');
  group.setAttribute('aria-label', t('文章分类', 'Categories'));
  group.replaceChildren(...Object.keys(categories).map(key => {
    const button = el('button', '', categoryName(key));
    button.value = key;
    button.setAttribute('aria-pressed', String(category === key));
    button.onclick = () => { category = key; updateFilters(); };
    return button;
  }));
}

function showArticles(items) {
  const query = search?.value.trim().toLowerCase() || '';
  const matches = items.filter(item => {
    if (category !== 'all' && item.category !== category) return false;
    const { title, summary, body } = articleText(item);
    return [title, summary, ...body].join(' ').toLowerCase().includes(query);
  });
  if (!matches.length) {
    const message = el('div', 'empty');
    if (query || category !== 'all') {
      message.append(el('p', '', query ? t('没有找到匹配的文章', 'No matching articles') :
        t('这个分类还没有文章', 'No articles in this category yet')));
      const reset = el('button', 'text-link', t('清除筛选', 'Clear filters'));
      reset.onclick = () => {
        search.value = '';
        category = 'all';
        updateFilters();
        search.focus();
      };
      message.append(reset);
    } else {
      message.append(el('p', '', t('文章待发布', 'No articles published yet')));
    }
    byId('articles').replaceChildren(message);
    return;
  }
  byId('articles').replaceChildren(...matches.slice(0, search ? matches.length : 1).map(item => {
    const text = articleText(item);
    const copy = el('div', '', el('h2', '', text.title), el('p', '', text.summary));
    copy.lang = bodyLang(item);
    return link(detail('article', item.id), 'article-item', articleInfo(item), copy);
  }));
}

function bookCard(book, home) {
  const states = { planned: t('准备阅读', 'To read'), reading: t('在读', 'Reading'), finished: t('已读', 'Finished') };
  const title = local(book.title);
  const cover = book.cover ? photo(book.cover, title) :
    el('div', 'type-cover', el('span', '', title), el('small', '', local(book.author)));
  const info = el('div', 'book-info',
    el('div', 'meta', el('span', 'status', states[book.status]), book.date ? date(book.date) : ''),
    el(home ? 'h3' : 'h2', '', title),
    el('p', '', local(book.author) + ' · ' + local(book.publisher)));
  if (!book.cover) cover.setAttribute('aria-hidden', 'true');
  if (home) return link('library.html', 'book', cover, info);
  for (const [label, paragraphs] of [
    [t('个人书评', 'Review'), [book.review].filter(Boolean)],
    [t('学习笔记', 'Notes'), book.notes]
  ]) {
    info.append(el('h3', '', label));
    if (!paragraphs.length) info.append(el('p', 'subtle', t('暂无', 'None yet')));
    for (const text of paragraphs) info.append(el('p', '', local(text)));
  }
  return el('section', 'book', cover, info);
}

function entry(item) {
  const types = {
    project: t('项目开发', 'Development'), learning: t('学习', 'Learning'),
    reading: t('阅读', 'Reading'), creative: t('创作', 'Creation')
  };
  const row = el('li', 'entry',
    el('div', 'meta', item.date ? date(item.date) : t('进行中', 'Ongoing'), el('span', '', types[item.type])),
    el('h2', '', local(item.title)), el('p', '', local(item.text)));
  if (item.project) row.append(link(detail('project', item.project), 'text-link', t('查看作品', 'View project'), icon('arrow')));
  return row;
}

const sources = {
  index: ['projects', 'articles', 'books'], projects: ['projects'], project: ['projects'],
  insights: ['articles'], article: ['articles'], library: ['books'], journey: ['journey']
};

export async function loadContent(page) {
  await Promise.all((sources[page] || []).map(async key => {
    try {
      const response = await fetch('content/' + key + '.json');
      if (!response.ok) throw new Error(response.statusText);
      const records = await response.json();
      if (key === 'articles') records.sort((a, b) => b.date.localeCompare(a.date));
      data[key] = records;
    } catch (error) {
      console.error(key, error);
      data[key] = null;
    }
  }));
}

export function showContent(page) {
  if (search) filters();
  for (const [key, records] of Object.entries(data)) {
    const target = byId(key) || byId(page);
    if (!records) {
      target.textContent = t('内容加载失败，请刷新页面。', 'Unable to load content. Please reload.');
    } else if (page === 'project' || page === 'article') {
      const record = records.find(item => item.id === params.get('id'));
      target.replaceChildren(page === 'project' ? projectPage(record) : articlePage(record));
    } else if (key === 'articles') {
      showArticles(records);
    } else if (key === 'projects') {
      const cards = records.slice(0, page === 'index' ? 2 : records.length).map(projectCard);
      target.replaceChildren(...cards);
    } else if (key === 'books') {
      const items = page === 'index' ? records.slice(0, 1) : records;
      target.replaceChildren(...items.map(book => bookCard(book, page === 'index')));
    } else if (key === 'journey') {
      target.replaceChildren(...records.map(entry));
    }
  }
}
