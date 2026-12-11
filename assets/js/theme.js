import { $ } from './utils.js';

export function initTheme() {
  const toggle = $('#theme-toggle');
  if (!toggle) return;

  const setLabel = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    toggle.setAttribute('aria-pressed', String(isLight));
    toggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  };

  if (!localStorage.getItem('nebulax-theme')) {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    document.documentElement.dataset.theme = prefersLight ? 'light' : 'dark';
  }
  setLabel();

  toggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('nebulax-theme', next);
    setLabel();
  });
}
