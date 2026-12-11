import { $, $$, prefersReducedMotion } from './utils.js';
import { initTheme } from './theme.js';
import { initCursor, initMagnetic, initTiltCards } from './cursor.js';
import { initParticles } from './particles.js';
import { initScrollSystems, initCounters } from './scroll.js';
import { initFAQ } from './faq.js';
import { initCarousel } from './carousel.js';
import { initModals } from './modal.js';
import { initForm } from './form.js';
import { initSearch } from './search.js';
import { initNavigation } from './navigation.js';

function initLoader() {
  const loader = $('#loader');
  if (!loader) return;
  const hide = () => {
    loader.classList.add('is-hidden');
    setTimeout(() => loader.remove(), 800);
  };
  if (document.readyState === 'complete') hide();
  else window.addEventListener('load', hide, { once: true });
  setTimeout(hide, 1800);
}

function initButtonRipples() {
  $$('.button').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      button.style.setProperty('--x', `${event.clientX - rect.left}px`);
      button.style.setProperty('--y', `${event.clientY - rect.top}px`);
    });
    button.addEventListener('click', (event) => {
      const rect = button.getBoundingClientRect();
      button.style.setProperty('--x', `${event.clientX - rect.left}px`);
      button.style.setProperty('--y', `${event.clientY - rect.top}px`);
      button.classList.remove('is-rippling');
      void button.offsetWidth;
      button.classList.add('is-rippling');
    });
  });
}

function initLazyImageState() {
  $$('img[loading="lazy"]').forEach((image) => {
    image.decoding = 'async';
    if (image.complete) image.classList.add('is-loaded');
    image.addEventListener('load', () => image.classList.add('is-loaded'), { once: true });
  });
}

function initKeyboardShortcutsHint() {
  let shown = false;
  const showOnce = () => {
    if (shown) return;
    shown = true;
    const event = new CustomEvent('nebulax:hint', { detail: 'Press Ctrl/⌘ + K to jump between sections.' });
    document.dispatchEvent(event);
  };
  window.addEventListener('keydown', showOnce, { once: true });
}

function initToastEvents() {
  document.addEventListener('nebulax:hint', async (event) => {
    const { createToast } = await import('./utils.js');
    createToast(event.detail, 'default');
  });
}

function initPerformanceGuards() {
  if (prefersReducedMotion()) document.documentElement.classList.add('reduced-motion');
  document.addEventListener('visibilitychange', () => {
    document.documentElement.classList.toggle('is-hidden-tab', document.hidden);
  });
}

function boot() {
  initPerformanceGuards();
  initLoader();
  initTheme();
  initNavigation();
  initSearch();
  initScrollSystems();
  initCounters();
  initFAQ();
  initCarousel();
  initModals();
  initForm();
  initButtonRipples();
  initLazyImageState();
  initCursor();
  initMagnetic();
  initTiltCards();
  initParticles();
  initToastEvents();
  initKeyboardShortcutsHint();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
