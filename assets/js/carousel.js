import { $, $$ } from './utils.js';

export function initCarousel() {
  const track = $('#testimonial-track');
  const prev = $('#testimonial-prev');
  const next = $('#testimonial-next');
  const dots = $('#testimonial-dots');
  if (!track || !prev || !next || !dots) return;
  const slides = $$('.testimonial', track);
  let index = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    dot.addEventListener('click', () => update(i, true));
    dots.appendChild(dot);
  });

  const update = (nextIndex, userInitiated = false) => {
    index = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translateX(${-index * 100}%)`;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
    $$('.carousel__dots button', dots).forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    if (userInitiated) restart();
  };

  const restart = () => {
    clearInterval(timer);
    timer = setInterval(() => update(index + 1), 6200);
  };

  prev.addEventListener('click', () => update(index - 1, true));
  next.addEventListener('click', () => update(index + 1, true));
  update(0);
  restart();
}
