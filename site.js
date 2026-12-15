const papers = [...document.querySelectorAll('article')];
const filters = [...document.querySelectorAll('[data-filter]')];
function filter(kind) {
  for (const b of filters) b.setAttribute('aria-pressed', String(b.dataset.filter === kind));
  for (const p of papers) p.hidden = kind !== 'all' && p.dataset.kind !== kind;
  document.querySelector('.note').hidden = kind === '1';
  document.querySelector('[role=status]').textContent = papers.filter(p => !p.hidden).length + ' works shown';
}
filters.forEach(b => b.onclick = () => filter(b.dataset.filter));
document.querySelectorAll('.intro a[href^="#"]').forEach(a => a.addEventListener('click', () => filter('all')));
function reveal() {
  const target = document.getElementById(location.hash.slice(1));
  if(target?.matches('article[hidden]')) { filter('all'); target.scrollIntoView(); }
}
window.addEventListener('hashchange',reveal);
window.addEventListener('pageshow',reveal);
document.querySelectorAll('.expand').forEach(button => button.onclick = () => {
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  button.parentElement.querySelector('.short').hidden = !expanded;
  button.parentElement.querySelector('.long').hidden = expanded;
  button.textContent = expanded ? 'Show all '+button.dataset.total+' authors' : 'Show fewer authors';
});
const box = document.querySelector('dialog');
const nameLabel = box.querySelector('h2');
const large = box.querySelector('.large');
const cite = box.querySelector('.citation');
const text = box.querySelector('pre');
const copy = box.querySelector('.copy');
function openBox(title, picture, additional) {
  const second=box.querySelector('.secondary');
  second.hidden=!additional;
  if(additional){second.src=additional.src;second.alt=additional.alt;}
  nameLabel.textContent = title;
  large.hidden = !picture;
  cite.hidden = !!picture;
  box.classList.toggle('viewer',!!picture);
  if (picture) {large.src=picture.src; large.alt=picture.alt;}
  box.showModal();
}
document.querySelectorAll('.figure,.portrait').forEach(b => b.onclick = () => {
  openBox(b.closest('article')?.querySelector('h3').textContent || 'Chen Zhao', ...b.querySelectorAll('img'));
});
document.querySelectorAll('.cite').forEach(b => b.onclick = () => {
  text.textContent = b.closest('article').querySelector('template').content.textContent;
  copy.textContent = 'Copy BibTeX';
  openBox('BibTeX');
});
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(text.textContent);
    copy.textContent = 'Copied!';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(text);
    if (document.execCommand('copy')) copy.textContent='Copied!';
    else copy.textContent='Selected — use Ctrl/Cmd + C';
  }
};
box.querySelector('.close').onclick=()=>box.close();
box.onclick = e => { if(e.target === box) { const r=box.getBoundingClientRect(); if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) box.close(); }};
