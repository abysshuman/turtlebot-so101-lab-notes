import { presentationPreviews } from './presentation-preview-data.js';

const dialog = document.getElementById('presentation-preview');
const titleElement = document.getElementById('presentation-preview-title');
const image = document.getElementById('presentation-preview-image');
const feedback = document.getElementById('presentation-preview-feedback');
const select = document.getElementById('presentation-preview-select');
const count = document.getElementById('presentation-preview-count');
const prev = document.getElementById('presentation-preview-prev');
const next = document.getElementById('presentation-preview-next');
const close = document.getElementById('presentation-preview-close');
const enlarge = document.getElementById('presentation-preview-large');
const download = document.getElementById('presentation-preview-download');

let current;
let activeRequest = 0;

function showPage(page) {
  const last = current.pages.length - 1;
  current.page = Math.min(Math.max(page, 0), last);
  const pageInfo = current.pages[current.page];
  const pageNumber = current.page + 1;
  const request = ++activeRequest;

  select.value = String(pageNumber);
  prev.disabled = current.page === 0;
  next.disabled = current.page === last;
  enlarge.href = pageInfo.url;
  enlarge.setAttribute('aria-label', current.title + ' ' + pageNumber + '번 ' + current.unit + ' 크게 보기');

  image.hidden = true;
  feedback.textContent = '미리보기 불러오는 중…';
  feedback.hidden = false;
  image.alt = current.title + ' ' + pageNumber + '번 ' + current.unit;
  image.width = pageInfo.width;
  image.height = pageInfo.height;
  image.src = pageInfo.url;
  image.decode().then(() => {
    if (request !== activeRequest) return;
    feedback.hidden = true;
    image.hidden = false;
  }).catch(() => {
    if (request !== activeRequest) return;
    feedback.textContent = '미리보기를 불러오지 못했습니다. 원본을 내려받아 확인할 수 있습니다.';
  });
}

function openPreview(url, title, preview) {
  current = { page: 0, title, pages: preview.pages, unit: preview.unit };
  titleElement.textContent = title;
  count.textContent = '/ ' + preview.pages.length + ' ' + preview.unit;
  select.setAttribute('aria-label', '볼 ' + preview.unit + ' 선택');
  select.replaceChildren(...preview.pages.map((_, index) => {
    const option = document.createElement('option');
    option.value = String(index + 1);
    option.textContent = String(index + 1);
    return option;
  }));
  download.href = url + '?download';
  download.download = url.split('/').at(-1);
  download.setAttribute('aria-label', title + ' 원본 다운로드');
  showPage(0);
  dialog.showModal();
}

export function makePresentationPreviewButton(url, title) {
  if (!Object.hasOwn(presentationPreviews, url)) return null;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'file-action presentation-preview-action';
  button.textContent = '미리보기';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-label', title + ' 미리보기');
  button.addEventListener('click', () => openPreview(url, title, presentationPreviews[url]));
  return button;
}

select.addEventListener('change', () => showPage(Number(select.value) - 1));
prev.addEventListener('click', () => showPage(current.page - 1));
next.addEventListener('click', () => showPage(current.page + 1));
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('keydown', event => {
  if (event.target === select || event.altKey || event.ctrlKey || event.metaKey) return;
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  if (direction === -1 ? !prev.disabled : !next.disabled) showPage(current.page + direction);
});
dialog.addEventListener('close', () => {
  ++activeRequest;
  image.removeAttribute('src');
  image.hidden = true;
  current = null;
});
