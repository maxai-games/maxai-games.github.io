const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const menu = $('.menu');
const modal = $('dialog');
const video = $('video');
let english = false;
let ruins = false;

function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('nav').classList.toggle('open', open);
}
menu.onclick = () => toggleNav(!$('nav').classList.contains('open'));
$('nav').onclick = () => toggleNav(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('nav').classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
});
function showScene() {
  if (!$('.hero')) return;
  $('.hero').classList.toggle('after', ruins);
  $('.index strong').textContent = ruins ? '02' : '01';
  $('#scene').textContent = english ? (ruins ? 'Aftermath' : 'Coastal Front') : (ruins ? '폭격 이후' : '해안 전선');
}
all('.controls button').forEach(button => button.onclick = () => {
  ruins = !ruins;
  showScene();
});
function translate(en) {
  english = en;
  document.documentElement.lang = en ? 'en' : 'ko';
  all('[data-en]').forEach(el => {
    el.dataset.ko ??= el.innerHTML;
    el.innerHTML = en ? el.dataset.en : el.dataset.ko;
  });
  all('.language button').forEach(btn => btn.setAttribute('aria-pressed', String(btn.lang === document.documentElement.lang)));
  all('.links a').forEach(a => {
    a.dataset.path ??= a.getAttribute('href');
    a.href = a.dataset.path + (en ? 'en/' : '');
  });
  all('[aria-label]').forEach((el,i) => {
    el.dataset.koLabel ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', en ? ['Menu','Previous landscape','Next landscape','Watch gameplay','Close'][i] : el.dataset.koLabel);
  });
  document.title = $('.board') ? (en ? 'News | MAXAI' : '소식 게시판 | 맥사이') : (en ? 'MAXAI Games' : '맥사이 | MAXAI');
  all('a[href^="news.html"],a[href^="index.html"],a[href="./"]').forEach(a => {
    a.dataset.original ??= a.getAttribute('href');
    const [path, hash] = a.dataset.original.split('#');
    a.href = path + (en ? '?lang=en' : '') + (hash ? '#' + hash : '');
  });
  showScene();
}
translate(new URLSearchParams(location.search).get('lang') === 'en');
all('.language button').forEach(btn => btn.onclick = () => {
  translate(btn.lang === 'en');
  const url = new URL(location.href);
  if (english) url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
});
all('.launch').forEach(btn => btn.onclick = () => {
  modal.showModal();
  video.play().catch(() => {});
});
if (modal) {
$('dialog button').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.onclose = () => video.pause();
}
all('details').forEach(post => post.addEventListener('toggle', () => {
  if (!post.open) post.querySelector('video')?.pause();
}));
