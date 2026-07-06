import { $, $$, prefersReducedMotion } from './utils.js';

export function initCursor() {
  if (prefersReducedMotion() || matchMedia('(pointer: coarse)').matches) return;
  const dot = $('#cursor-dot');
  const ring = $('#cursor-ring');
  const glow = $('#mouse-glow');
  if (!dot || !ring || !glow) return;

  let mouseX = innerWidth / 2;
  let mouseY = innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('pointermove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    glow.style.setProperty('--mx', `${mouseX}px`);
    glow.style.setProperty('--my', `${mouseY}px`);
  }, { passive: true });

  const animate = () => {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  };
  animate();

  const interactive = 'a, button, input, textarea, select, .work-card, .tilt-card';
  $$(interactive).forEach((element) => {
    element.addEventListener('pointerenter', () => ring.classList.add('is-active'));
    element.addEventListener('pointerleave', () => ring.classList.remove('is-active'));
  });
}

export function initMagnetic() {
  if (prefersReducedMotion() || matchMedia('(pointer: coarse)').matches) return;
  $$('.magnetic').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      element.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });
    element.addEventListener('pointerleave', () => {
      element.style.transform = 'translate(0, 0)';
    });
  });
}

export function initTiltCards() {
  if (prefersReducedMotion() || matchMedia('(pointer: coarse)').matches) return;
  $$('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}
