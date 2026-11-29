'use strict';
document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
toggle.hidden = false;
function closeMenu() { navigation.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
toggle.addEventListener('click', () => { const opened = navigation.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(opened)); });
navigation.addEventListener('click', e => { if(e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
// Load third-party embeds and the full archive only when requested.
document.querySelectorAll('details').forEach(details => details.addEventListener('toggle', () => {
  if (!details.open) return;
  details.querySelectorAll('[data-src]').forEach(element => { element.src = element.dataset.src; delete element.dataset.src; });
}));
const viewer = document.querySelector('.lightbox');
const photo = viewer.querySelector('img');
const caption = viewer.querySelector('figcaption');
const original = viewer.querySelector('.original');
let activeLinks = [], activeIndex = 0;
function displayPhoto() { const link = activeLinks[activeIndex]; photo.src = link.href; photo.alt = link.dataset.caption; caption.textContent = `${activeIndex + 1} / ${activeLinks.length} · ${link.dataset.caption}`; original.href = link.href; }
document.querySelectorAll('[data-lightbox]').forEach(link => link.addEventListener('click', event => {
  if (typeof viewer.showModal !== 'function') return;
  event.preventDefault();
  activeLinks = [...link.parentElement.querySelectorAll('[data-lightbox]')];
  activeIndex = activeLinks.indexOf(link);
  displayPhoto(); viewer.showModal(); document.body.classList.add('lightbox-open');
}));
function stepPhoto(direction) { activeIndex = (activeIndex + direction + activeLinks.length) % activeLinks.length; displayPhoto(); }
viewer.querySelector('.lightbox-close').addEventListener('click', () => viewer.close());
viewer.querySelectorAll('[data-direction]').forEach(button => button.addEventListener('click', () => stepPhoto(Number(button.dataset.direction))));
viewer.addEventListener('keydown', event => { if(event.key === 'ArrowRight') stepPhoto(1); if(event.key === 'ArrowLeft') stepPhoto(-1); });
viewer.addEventListener('click', event => { if(event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { document.body.classList.remove('lightbox-open'); photo.removeAttribute('src'); });
// Preserve section bookmarks from the original public site.
const legacySections = {What_we_do:'programs',Why_we_do:'why',how_we_do:'experiences',where_we_do:'campsites'};
function followLegacySection() { const target = legacySections[location.hash.slice(1)]; if(target) document.getElementById(target)?.scrollIntoView(); }
followLegacySection();
window.addEventListener('hashchange', followLegacySection);
