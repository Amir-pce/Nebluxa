import { $, $$, prefersReducedMotion } from './utils.js';

export function initScrollSystems() {
  const progress = $('#scroll-progress');
  const header = $('#site-header');
  const topButton = $('#scroll-top');
  const sections = $$('main section[id]');
  const links = $$('.nav-link');
  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    header?.classList.toggle('is-scrolled', scrollY > 24);
    topButton?.classList.toggle('is-visible', scrollY > 700);

    if (!prefersReducedMotion()) {
      $$('.parallax-layer').forEach((layer) => {
        const speed = Number(layer.dataset.speed || 0.12);
        const rect = layer.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          layer.style.translate = `0 ${scrollY * speed * 0.18}px`;
        }
      });
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();

  topButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  $$('.reveal-up').forEach((element) => revealObserver.observe(element));

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { threshold: 0.45 });
  sections.forEach((section) => navObserver.observe(section));
}

export function initCounters() {
  const counters = $$('[data-counter]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const target = Number(element.dataset.target || 0);
      const decimals = Number(element.dataset.decimal || 0);
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.unobserve(element);
    });
  }, { threshold: 0.55 });
  counters.forEach((counter) => observer.observe(counter));
}
