import { categories, topics, statuses } from './topics.js';
import { researchNotes, researchSources } from './research-notes.js';
import { collections, demonstrations, figures, guides, officialGuides, topicMaterials } from './research-resources.js';
import { sourceCode } from './source-code.js';
import { appendHighlightedLine, languageLabels } from './code-highlight.js';
import { makePresentationPreviewButton } from './presentation-preview.js';

const main = document.querySelector('#main');
const urlFor = topic => '/turtlebot-so101-lab-notes/research/' + topic.id;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function showTemplate(name) {
  main.append(document.querySelector('#' + name + '-template').content.cloneNode(true));
}

const categoryIcons = {
  research: '<path d="M4 7a8 8 0 0 1 8 1.5A8 8 0 0 1 20 7v11a8 8 0 0 0-8 1.5A8 8 0 0 0 4 18zM12 8.5v11"/>',
  software: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m7 10 3 2.5-3 2.5m6 0h4"/>',
  hardware: '<path d="M4 20h15m-13 0v-3h9v3m-5-3 3.5-6m-2-2L8 6m2 8-3.5-5m1-4 3.5-2 4 3-3 2m3-2 3 2v3m0-3 3-1"/><circle cx="12.5" cy="11" r="1.6"/>',
};

function categoryIcon(id) {
  const icon = element('span', 'category-icon');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + categoryIcons[id] + '</svg>';
  return icon;
}

function showMap() {
  showTemplate('home');
  const grid = main.querySelector('.category-grid');
  let current = null;
  let pinned = false;

  function open(node, pin = false) {
    if (current && current !== node) {
      current.querySelector('button').setAttribute('aria-expanded', 'false');
      current.querySelector('ul').hidden = true;
    }
    current = node;
    pinned = pin;
    if (node) {
      node.querySelector('button').setAttribute('aria-expanded', 'true');
      node.querySelector('ul').hidden = false;
    }
  }

  for (const category of categories) {
    const card = element('div', 'category-card');
    const trigger = element('button', 'category-toggle');
    const name = element('span', 'category-title', category.name);
    name.id = 'title-' + category.id;
    const description = element('span', 'category-description', category.summary);
    description.id = 'description-' + category.id;
    const copy = element('span', 'category-copy');
    copy.append(name, description);
    trigger.append(copy, categoryIcon(category.id));
    trigger.type = 'button';
    trigger.setAttribute('aria-labelledby', name.id);
    trigger.setAttribute('aria-describedby', description.id);
    trigger.setAttribute('aria-controls', 'menu-' + category.id);
    trigger.setAttribute('aria-expanded', 'false');

    const menu = element('ul', 'category-menu');
    menu.id = 'menu-' + category.id;
    menu.hidden = true;
    for (const topic of category.topics) {
      const link = element('a', '', topic.name);
      link.href = urlFor(topic);
      const item = element('li');
      item.append(link);
      menu.append(item);
    }

    card.append(trigger, menu);
    grid.append(card);

    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !grid.querySelector('.category-menu :focus-visible')) {
        if (current !== card) open(card);
      }
    });
    card.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse' && current === card && !pinned &&
          !card.querySelector(':focus-visible')) open(null);
    });
    card.addEventListener('focusout', event => {
      if (current === card && !card.contains(event.relatedTarget) && !card.matches(':hover')) open(null);
    });
    trigger.addEventListener('click', () => open(current === card && pinned ? null : card, true));
    card.addEventListener('keydown', event => {
      if (event.key === 'Escape' && current === card) {
        open(null);
        trigger.focus();
        event.stopPropagation();
      }
    });
  }

  document.addEventListener('click', event => {
    if (current && !current.contains(event.target)) open(null);
  });

  if (location.hash === '#research-areas') {
    requestAnimationFrame(() => document.getElementById('research-areas').scrollIntoView());
  }
}

function buildTopicNav(selected) {
  const nav = main.querySelector('.topic-nav');
  for (const category of categories) {
    const section = element('section');
    section.append(element('h2', '', category.name));
    for (const topic of category.topics) {
      const link = element('a', '', topic.name);
      link.href = urlFor(topic);
      if (topic.id === selected.id) link.setAttribute('aria-current', 'page');
      section.append(link);
    }
    nav.append(section);
  }
}

function codeExample(code, label, language) {
  const panel = element('div', 'code-example');
  const controls = element('div', 'code-toolbar');
  const title = element('div', 'code-title');
  title.append(element('span', 'code-language', languageLabels[language]), element('span', '', label));
  controls.append(title);

  const actions = element('div', 'code-actions');
  const wrap = element('button', 'copy-code', '줄바꿈');
  wrap.type = 'button';
  const defaultWrap = window.matchMedia('(max-width: 650px)').matches;
  panel.classList.toggle('code-wrapped', defaultWrap);
  wrap.setAttribute('aria-pressed', String(defaultWrap));
  wrap.addEventListener('click', () => {
    const wrapped = panel.classList.toggle('code-wrapped');
    wrap.setAttribute('aria-pressed', String(wrapped));
  });

  const button = element('button', 'copy-code', '복사');
  button.type = 'button';
  button.setAttribute('aria-label', label + ' 복사');
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = '복사됨';
      button.setAttribute('aria-label', label + ' 복사됨');
    } catch {
      button.textContent = '코드를 선택해 복사하세요';
    }
  });
  actions.append(wrap, button);
  controls.append(actions);

  const pre = element('pre', 'research-code');
  pre.tabIndex = 0;
  pre.setAttribute('aria-label', label);
  const listing = element('code', 'code-listing');
  for (const [index, line] of code.split(/\r?\n/).entries()) {
    const row = element('span', 'code-line');
    const number = element('span', 'line-number', String(index + 1));
    number.setAttribute('aria-hidden', 'true');
    const content = element('span', 'line-content');
    appendHighlightedLine(content, line, language);
    row.append(number, content);
    listing.append(row);
  }
  pre.append(listing);
  panel.append(controls, pre);
  return panel;
}

function showFigures(keys) {
  const gallery = element('div', 'research-gallery');
  for (const key of keys) {
    const { url, alt, caption } = figures[key];
    const figure = element('figure', 'research-figure');
    const image = element('img');
    image.src = url;
    image.alt = alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    const full = element('a');
    full.href = url;
    full.target = '_blank';
    full.rel = 'noopener';
    full.append(image);
    figure.append(full, element('figcaption', '', caption));
    gallery.append(figure);
  }
  return gallery;
}

function fileLink(url, title, format, action) {
  const link = element('a', 'file-action', action === 'open' ? format + ' 열기' : '다운로드');
  link.setAttribute('aria-label', title + ' ' + link.textContent);
  if (action === 'open') {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
  } else {
    link.href = url + '?download';
    link.download = url.split('/').at(-1);
  }
  return link;
}

function showDemonstration(demo) {
  const section = element('section', 'research-section-body research-video');
  section.id = demo.id;
  section.dataset.tocTitle = demo.title;
  const heading = element('h3', '', demo.title);
  heading.id = demo.id + '-title';
  const video = element('video', 'demonstration-player');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.poster = demo.poster;
  video.setAttribute('aria-labelledby', heading.id);
  const source = element('source');
  source.src = demo.url;
  source.type = 'video/mp4';
  video.append(source, fileLink(demo.url, demo.title, 'MP4', 'download'));
  const caption = element('div', 'demonstration-caption');
  caption.append(element('p', '', demo.caption), fileLink(demo.url, demo.title, 'MP4', 'download'));
  section.append(heading, video, caption);
  return section;
}

function fileCollection(key) {
  const collection = collections[key];
  const section = element('section', 'resource-collection');
  section.id = key;
  section.append(element('h3', '', collection.title));
  if (collection.note) section.append(element('p', '', collection.note));
  const list = element('ul', 'resource-files');
  for (const [title, url, format] of collection.files) {
    const item = element('li');
    const name = element('div', 'resource-name');
    name.append(element('span', 'file-format', format), element('span', '', title));
    const actions = element('div', 'file-actions');
    const preview = makePresentationPreviewButton(url, title);
    if (preview) actions.append(preview);
    if ((!preview && format === 'PDF') || format === 'MD' || format === 'JSON' || format === 'HTML 소스') {
      actions.append(fileLink(url, title, format === 'PDF' ? 'PDF' : '파일', 'open'));
    }
    actions.append(fileLink(url, title, format, 'download'));
    item.append(name, actions);
    list.append(item);
  }
  section.append(list);
  return section;
}

function installGuide(topicId) {
  const guide = element('section', 'topic-install');
  guide.id = 'install-guide';
  guide.dataset.tocTitle = '설치와 실행';
  guide.append(element('h2', '', '설치와 실행'));
  const steps = element('ol', 'install-steps');
  for (const [stepIndex, step] of guides[topicId].entries()) {
    const item = element('li');
    item.id = 'install-step-' + (stepIndex + 1);
    item.dataset.tocTitle = step.title;
    item.append(element('h3', '', step.title), element('p', 'install-shell', step.shell), element('p', '', step.text));
    const language = step.shell.startsWith('Windows') ? 'powershell' : 'bash';
    for (const [index, code] of step.code.split(/\n(?=# 터미널|# Pi의|# 지도 작성 종료 후)/).entries()) {
      const label = index ? code.split('\n')[0].replace(/^# /, '') : step.shell;
      item.append(codeExample(code.trim(), label, language));
    }
    steps.append(item);
  }
  guide.append(steps);
  const references = officialGuides[topicId];
  if (references) {
    const list = element('ul', 'official-guides');
    for (const [label, url] of references) {
      const item = element('li');
      const link = element('a', '', label);
      link.href = url;
      item.append(link);
      list.append(item);
    }
    guide.append(list);
  }
  return guide;
}

function codeArchive(topicId) {
  const archive = sourceCode[topicId];
  const section = element('section', 'code-archive');
  section.id = 'source-code';
  section.dataset.tocTitle = '원본 코드';
  const intro = element('div', 'archive-intro');
  const copy = element('div');
  copy.append(element('h3', '', archive.label), element('p', '', archive.count + '개 코드·터미널 예시. 단계별로 펼쳐서 확인할 수 있습니다.'));
  intro.append(copy, fileLink('/turtlebot-so101-lab-notes/files/code/' + archive.file, archive.label, 'Markdown', 'download'));
  section.append(intro);
  for (const group of archive.groups) {
    const details = element('details', 'archive-group');
    const summary = element('summary', '', group.title);
    summary.append(element('span', '', group.blocks.length + '개'));
    details.append(summary);
    const entries = element('div', 'archive-blocks');
    details.addEventListener('toggle', () => {
      if (details.open && !entries.childElementCount) {
        for (const block of group.blocks) entries.append(codeExample(block.code, block.title, block.language));
      }
    });
    details.append(entries);
    section.append(details);
  }
  return section;
}

function topicDownloads(topicId) {
  const materials = topicMaterials[topicId];
  const section = element('section', 'topic-materials');
  section.id = 'materials';
  section.dataset.tocTitle = '자료와 전체 코드';
  section.append(element('h2', '', '자료와 전체 코드'));
  for (const key of materials.files) section.append(fileCollection(key));
  if (sourceCode[topicId]) section.append(codeArchive(topicId));
  const hub = element('a', 'all-resources', '자료실에서 모든 자료 보기');
  hub.href = '/turtlebot-so101-lab-notes/resources';
  section.append(hub);
  return section;
}

function jumpToFragment() {
  if (location.hash) {
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
}

function buildTopicContents() {
  const details = main.querySelector('.topic-toc');
  const nav = details.querySelector('nav');
  const list = element('ol', 'toc-links');
  const items = [];
  let parentItem = null;
  let children = null;

  for (const target of main.querySelectorAll('[data-toc-title]')) {
    const link = element('a', '', target.dataset.tocTitle);
    link.href = '#' + target.id;
    const item = element('li');
    item.append(link);
    if (parentItem && target.matches('.research-section-body, .research-sources, .install-steps > li, .code-archive')) {
      if (!children) {
        children = element('ol');
        parentItem.append(children);
      }
      children.append(item);
    } else {
      list.append(item);
      parentItem = item;
      children = null;
    }
    items.push({ target, link });
  }
  nav.append(list);
  details.open = !window.matchMedia('(max-width: 650px)').matches;

  let currentLink;
  let pending = false;
  function markCurrent() {
    pending = false;
    const viewport = document.documentElement.clientHeight;
    const nearBottom = window.scrollY > 0 && window.scrollY + viewport >= document.documentElement.scrollHeight - 4;
    let active = items[0];
    for (const item of items) {
      if (item.target.getBoundingClientRect().top > Math.min(130, viewport * .25) && !nearBottom) break;
      active = item;
    }
    if (currentLink !== active?.link) {
      currentLink?.removeAttribute('aria-current');
      active?.link.setAttribute('aria-current', 'location');
      currentLink = active?.link;
    }
  }
  function scheduleUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(markCurrent);
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  scheduleUpdate();
}

function showResources() {
  document.title = '자료실 | 로봇 연구 노트';
  const header = element('header', 'topic-header');
  const inner = element('div', 'shell');
  inner.append(element('h1', '', '자료실'), element('p', 'topic-description', '프로젝트 발표자료와 원본 코드, 실험 사진을 확인하고 내려받을 수 있습니다.'));
  header.append(inner);
  main.append(header);

  const page = element('div', 'shell resource-page');
  for (const id of Object.keys(collections)) page.append(fileCollection(id));
  const sources = element('section', 'resource-collection');
  sources.id = 'code-files';
  sources.append(element('h3', '', '터미널 명령과 원본 코드'));
  const list = element('ul', 'resource-files');
  for (const [id, archive] of Object.entries(sourceCode)) {
    const item = element('li');
    const name = element('div', 'resource-name');
    name.append(element('span', 'file-format', archive.count + '개'), element('span', '', archive.label));
    const actions = element('div', 'file-actions');
    const open = element('a', 'file-action', '웹에서 보기');
    open.href = '/turtlebot-so101-lab-notes/research/' + id + '#source-code';
    open.setAttribute('aria-label', archive.label + ' 웹에서 보기');
    const guide = element('a', 'file-action', '설치 안내');
    guide.href = '/turtlebot-so101-lab-notes/research/' + id + '#install-guide';
    guide.setAttribute('aria-label', archive.label + ' 설치 안내');
    actions.append(guide, open, fileLink('/turtlebot-so101-lab-notes/files/code/' + archive.file, archive.label, 'Markdown', 'download'));
    item.append(name, actions);
    list.append(item);
  }
  sources.append(list);
  page.append(sources);

  const gallery = element('section', 'resource-collection');
  gallery.id = 'experiment-images';
  gallery.append(element('h3', '', '실험 화면과 차체 사진'), showFigures(Object.keys(figures)));
  page.append(gallery);
  main.append(page);
  jumpToFragment();
}

function showResearchNotes(topicId) {
  const note = researchNotes[topicId];
  const materials = topicMaterials[topicId];
  const demonstration = demonstrations[topicId];
  const section = main.querySelector('#research-notes');
  section.dataset.tocTitle = '연구 기록';
  const headline = element('h2', '', '연구 기록');
  headline.id = 'research-notes-title';
  section.append(headline, element('p', 'research-lead', note.summary));

  for (const block of note.sections) {
    const article = element('section', 'research-section-body');
    article.id = block.id;
    article.dataset.tocTitle = block.title;
    article.append(element('h3', '', block.title));
    for (const paragraph of block.paragraphs ?? []) article.append(element('p', '', paragraph));

    if (block.items) {
      const list = element('ul', 'research-points');
      for (const item of block.items) list.append(element('li', '', item));
      article.append(list);
    }

    if (block.table) {
      const wrapper = element('div', 'research-table-wrap');
      wrapper.tabIndex = 0;
      wrapper.setAttribute('role', 'region');
      wrapper.setAttribute('aria-label', block.table.label);
      const table = element('table');
      const head = table.createTHead().insertRow();
      for (const name of block.table.columns) {
        const cell = element('th', '', name);
        cell.scope = 'col';
        head.append(cell);
      }
      const body = table.createTBody();
      for (const metrics of block.table.rows) {
        const row = body.insertRow();
        const cell = element('th', '', metrics[0]);
        cell.scope = 'row';
        row.append(cell);
        for (const metric of metrics.slice(1)) row.insertCell().textContent = metric;
      }
      wrapper.append(table);
      article.append(wrapper);
    }

    if (block.code) article.append(codeExample(block.code, block.title, 'bash'));
    if (block.context) article.append(element('p', 'research-context', block.context));
    if (block.link) {
      const [label, url] = block.link;
      const link = element('a', 'experiment-link', label);
      link.href = url;
      const citation = element('p');
      citation.append(link);
      article.append(citation);
    }
    const blockFigures = materials.figures?.[block.id];
    if (blockFigures) article.append(showFigures(blockFigures));
    section.append(article);
    if (demonstration?.after === block.id) section.append(showDemonstration(demonstration));
  }

  const sources = element('div', 'research-sources');
  sources.id = 'related-research';
  sources.dataset.tocTitle = '관련 연구와 자료';
  sources.append(element('h3', '', '관련 연구와 자료'));
  const sourceList = element('ul');
  for (const key of note.sources) {
    const [label, url] = researchSources[key];
    const link = element('a', '', label);
    link.href = url;
    const item = element('li');
    item.append(link);
    sourceList.append(item);
  }
  sources.append(sourceList);
  section.append(sources);
  if (guides[topicId]) section.after(installGuide(topicId), topicDownloads(topicId));
  else section.after(topicDownloads(topicId));
}

async function showTopic(topic) {
  showTemplate('topic');
  document.title = topic.name + ' | 로봇 연구 노트';
  main.querySelector('.category-name').textContent = topic.category.name;
  main.querySelector('h1').textContent = topic.name;
  main.querySelector('.topic-description').textContent = topic.description;
  buildTopicNav(topic);
  showResearchNotes(topic.id);
  buildTopicContents();
  jumpToFragment();

  const list = main.querySelector('#entries');
  main.querySelector('#owner-sign-in').href = 'https://turtlebot-so101-lab-notes.sasa-4185.chatgpt.site/research/' + topic.id + '#journal';
  main.querySelector('.entry-count').textContent = '0';
  list.append(element('p', 'empty-state', '추가 진행 기록이 없습니다.'));
  list.setAttribute('aria-busy', 'false');
}

const route = location.pathname.slice('/turtlebot-so101-lab-notes'.length).replace(/index\.html$/, '');
const slug = route.match(/^\/research\/([^/]+)\/?$/)?.[1];
const topic = topics.get(slug);
if (topic) {
  showTopic(topic);
} else if (route === '/') {
  showMap();
} else if (/^\/resources\/?$/.test(route)) {
  showResources();
} else {
  const intro = element('section', 'shell not-found');
  const back = element('a', 'home-link', '연구 진행 지도로 돌아가기');
  intro.append(element('h1', '', '연구 항목을 찾을 수 없습니다'), element('p', '', '주소를 확인하거나 연구 진행 지도에서 항목을 선택하세요.'));
  back.href = '/turtlebot-so101-lab-notes/';
  intro.append(back);
  main.append(intro);
}
