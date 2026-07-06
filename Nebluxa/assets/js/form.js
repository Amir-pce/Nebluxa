import { $, createToast } from './utils.js';

export function initForm() {
  const form = $('#contact-form');
  if (!form) return;
  const fields = [...form.elements].filter((element) => ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName));

  const validateField = (field) => {
    const valid = field.checkValidity();
    field.classList.toggle('is-invalid', !valid);
    field.setAttribute('aria-invalid', String(!valid));
    return valid;
  };

  fields.forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => field.classList.remove('is-invalid'));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const valid = fields.every(validateField);
    if (!valid) {
      createToast('Please complete the highlighted fields before transmission.', 'error');
      fields.find((field) => !field.checkValidity())?.focus();
      return;
    }
    form.reset();
    fields.forEach((field) => field.setAttribute('aria-invalid', 'false'));
    createToast('Brief transmitted. NebulaX will respond within one orbit.', 'success');
  });

  $('#toast-demo')?.addEventListener('click', () => createToast('Studio ping received — signal is crystal clear.', 'success'));
}
