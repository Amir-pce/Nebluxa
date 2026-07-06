import { $$ } from './utils.js';

export function initFAQ() {
  $$('.accordion__item button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.accordion__item');
      const group = item.parentElement;
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      $$('.accordion__item button', group).forEach((other) => other.setAttribute('aria-expanded', 'false'));
      button.setAttribute('aria-expanded', String(!isOpen));
    });
  });
}
