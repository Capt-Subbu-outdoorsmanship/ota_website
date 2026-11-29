'use strict';
// Every ACTORS panel remains available when JavaScript is off.
const actorTabs = [...document.querySelectorAll('[data-actor]')];
const actorPanels = [...document.querySelectorAll('.actor-panel')];
function chooseActor(index, focus = false) {
  actorTabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
  actorPanels.forEach((panel, i) => { panel.hidden = i !== index; });
  if (focus) actorTabs[index].focus();
}
if (actorTabs.length) {
  document.documentElement.classList.add('actors-ready');
  chooseActor(0);
  actorTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => chooseActor(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % actorTabs.length;
      if (event.key === 'ArrowLeft') next = (index + actorTabs.length - 1) % actorTabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = actorTabs.length - 1;
      if (next !== undefined) { event.preventDefault(); chooseActor(next, true); }
    });
  });
}
const progress = document.querySelector('.reading-progress');
let progressPending = false;
function updateProgress() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${distance > 0 ? Math.min(100, scrollY / distance * 100) : 0}%`;
  const header = document.querySelector('header');
  progress.style.top = `${header.getBoundingClientRect().height}px`;
  progressPending = false;
}
window.addEventListener('scroll', () => { if (!progressPending) { progressPending = true; requestAnimationFrame(updateProgress); } }, {passive:true});
window.addEventListener('resize', updateProgress);
updateProgress();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), {threshold:0.08});
  document.querySelectorAll('.section-heading, .program, .captain-copy, .books-grid, .enquiry').forEach(element => { element.classList.add('reveal'); observer.observe(element); });
}
