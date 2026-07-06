import { $, $$ } from './utils.js';

const searchable = [
  { label: 'Hero — cinematic introduction', href: '#hero' },
  { label: 'Trusted Companies — client signal', href: '#trusted' },
  { label: 'Features — motion and glass systems', href: '#features' },
  { label: 'Services — strategic product craft', href: '#services' },
  { label: 'Portfolio — selected immersive launches', href: '#portfolio' },
  { label: 'Statistics — outcome telemetry', href: '#stats' },
  { label: 'Testimonials — client quotes', href: '#testimonials' },
  { label: 'Pricing — engagement models', href: '#pricing' },
  { label: 'FAQ — launch questions', href: '#faq' },
  { label: 'Contact — transmit your brief', href: '#contact' }
];

export function initSearch() {
  const panel = $('#search-panel');
  const openButton = $('#search-open');
  const input = $('#site-search');
  const results = $('#search-results');
  if (!panel || !openButton || !input || !results) return;

  const render = (query = '') => {
    const normalized = query.trim().toLowerCase();
    const matches = searchable.filter((item) => item.label.toLowerCase().includes(normalized));
    results.innerHTML = matches.map((item) => `<li><a href="${item.href}" data-search-link>${item.label}</a></li>`).join('') || '<li><span>No matching section found.</span></li>';
  };

  const open = () => {
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('search-open');
    render();
    requestAnimationFrame(() => input.focus());
  };
  const close = () => {
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('search-open');
    input.value = '';
    openButton.focus();
  };

  openButton.addEventListener('click', open);
  input.addEventListener('input', () => render(input.value));
  panel.addEventListener('click', (event) => {
    if (event.target.matches('[data-close-search]')) close();
    if (event.target.matches('[data-search-link]')) close();
  });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open();
    }
    if (event.key === 'Escape' && panel.classList.contains('is-open')) close();
  });
}
