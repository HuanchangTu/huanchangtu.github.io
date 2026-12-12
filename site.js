const $ = selector => document.querySelector(selector);
const theme = $('#theme');
const root = document.documentElement;
function themeLabel() {
  theme.setAttribute('aria-label',root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
themeLabel();
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme',root.dataset.theme); } catch {}
  themeLabel();
};
const menu = $('#menu'), nav = $('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open',open);
  menu.querySelector('path').setAttribute('d',open?'M5 5l14 14M5 19 19 5':'M2 6h20M2 12h20M2 18h20');
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => {if (!menu.contains(e.target)) setMenu(false)});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && nav.classList.contains('open')) {setMenu(false);menu.focus()}
});
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => $(link.hash));
function indicateSection() {
  let index = sections.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight*.28);
  if (scrollY+innerHeight >= root.scrollHeight-3) index = links.length-1;
  links.forEach((link,i) => {
    if(i===Math.max(0,index)) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',indicateSection,{passive:true});
window.addEventListener('resize',indicateSection);
indicateSection();
const dialog = $('dialog');
document.querySelectorAll('.projects button').forEach(button => {
  button.onclick = () => {
    $('#dialog-title').textContent = button.textContent;
    $('#details').replaceChildren(button.closest('article').querySelector('template').content.cloneNode(true));
    dialog.showModal();
    dialog.scrollTop = 0;
  };
});
$('#dismiss').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target===dialog) dialog.close() };
