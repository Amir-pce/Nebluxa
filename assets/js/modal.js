import { $, $$ } from './utils.js';

let lastFocus = null;

function openModal(modal) {
  if (!modal) return;
  lastFocus = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const focusable = $('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])', modal);
  focusable?.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  lastFocus?.focus?.();
}

export function initModals() {
  $$('[data-modal-open]').forEach((trigger) => {
    const activate = () => {
      const modal = document.getElementById(trigger.dataset.modalOpen);
      if (trigger.dataset.case) {
        $('#case-title').textContent = trigger.querySelector('h3')?.textContent || 'Selected project';
        $('#case-description').textContent = trigger.dataset.case;
      }
      openModal(modal);
    };
    trigger.addEventListener('click', activate);
    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
  });

  $$('.modal').forEach((modal) => {
    $$('[data-modal-close]', modal).forEach((control) => control.addEventListener('click', () => closeModal(modal)));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') $$('.modal.is-open').forEach(closeModal);
  });
}
