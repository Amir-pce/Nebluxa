# NebulaX — Premium Interactive Landing Page

## Project goal
NebulaX is a handcrafted, Awwwards-inspired static landing page for an international technology experience studio. The goal is to demonstrate senior-level front-end engineering, creative development, motion design, interaction design, and premium UI/UX craft using only HTML5, CSS3, and vanilla JavaScript.

## Folder structure

```txt
index.html
assets/
  css/
    base.css
    layout.css
    components.css
    animations.css
    responsive.css
  js/
    main.js
    utils.js
    theme.js
    navigation.js
    scroll.js
    cursor.js
    particles.js
    carousel.js
    faq.js
    modal.js
    search.js
    form.js
  images/
    portfolio-astra.svg
    portfolio-lumina.svg
    portfolio-vanta.svg
  icons/
    logo.svg
    favicon.svg
  fonts/
    .gitkeep
```

## Design system

### Visual identity
- Futuristic luxury interface with cinematic spacing and minimal composition.
- Glassmorphism cards with adaptive blur, illuminated borders, and soft shadows.
- Aurora gradient background with animated atmospheric fields.
- Neon highlights across cyan, violet, magenta, lime, and gold accents.
- Floating holographic UI elements and portfolio imagery created as optimized SVG assets.

### Color palette
- Background: `#080914`, `#0d1022`
- Primary text: `#f6f7ff`
- Muted text: `#a9afc8`
- Cyan highlight: `#75f7ff`
- Violet highlight: `#9d7dff`
- Magenta highlight: `#ff75d8`
- Success: `#6dffbf`
- Light mode background: `#f7f8ff`

### Typography
- Native system sans-serif stack for high performance and no external dependency.
- Fluid type with `clamp()` for responsive scaling.
- Tight display letter spacing for premium editorial headings.

## Currently completed features

### Page sections
1. Hero with animated headline reveal, subtitle, CTA buttons, floating illustration, metrics, aurora and particle background.
2. Trusted Companies logo cloud.
3. Features cards with hover glow and tilt behavior.
4. Services stack with sticky section heading on desktop.
5. Portfolio showcase with lazy-loaded SVG visuals, image zoom, keyboard-accessible modal triggers.
6. Interactive Statistics with animated counters.
7. Testimonials carousel with controls and dots.
8. Pricing cards with featured plan treatment.
9. FAQ accordion with accessible expanded states.
10. Contact form with validation and toast feedback.
11. Premium footer with navigation and studio ping interaction.

### Interactive and motion features
- Loading screen animation.
- Scroll progress indicator.
- Sticky navigation with active section highlighting.
- Mobile navigation menu.
- Dark/light mode with animated switch and local persistence.
- Search overlay with animated dialog and Ctrl/⌘ + K shortcut.
- Custom cursor, trailing ring, and mouse-follow glow.
- Particle canvas background.
- Aurora animated gradient fields.
- Scroll reveal animations and staggered section choreography.
- Parallax layers in hero/visual elements.
- Magnetic buttons and controls.
- Button ripple effects.
- Tilt cards and hover glow transformations.
- Portfolio image zoom effects.
- Testimonial carousel.
- Modal windows.
- Toast notifications.
- Form validation.
- Scroll-to-top button.
- Custom scrollbar.
- Reduced-motion guard through `prefers-reduced-motion`.

## Functional entry URIs

The project is a static site. Primary entry path:

- `/index.html`

Anchor routes / in-page sections:

- `/index.html#hero`
- `/index.html#trusted`
- `/index.html#features`
- `/index.html#services`
- `/index.html#portfolio`
- `/index.html#stats`
- `/index.html#testimonials`
- `/index.html#pricing`
- `/index.html#faq`
- `/index.html#contact`

No query parameters are required.

## Public URLs

- Production URL: Not published yet. Use the Publish tab to make the site live.
- API endpoints: None. This project does not use external APIs or persistent data services.

## Data models, structures, and storage services

- No database or REST table storage is used.
- Theme preference is stored client-side in `localStorage` under `nebulax-theme`.
- Search data is a static array in `assets/js/search.js`.
- Testimonial data is defined in semantic HTML and controlled by `assets/js/carousel.js`.

## Accessibility notes

- Semantic HTML5 regions and headings.
- Skip link for keyboard users.
- ARIA labels and expanded states for menus, search, modals, carousel controls, and accordion items.
- Keyboard-accessible portfolio cards and modal close behavior.
- Visible focus styles.
- Reduced-motion handling for animation-sensitive users.
- Form fields use native validation and `aria-invalid` updates.

## Performance notes

- No frameworks, no jQuery, no CSS libraries, and no external font/CDN dependency.
- SVG imagery is local and lightweight.
- Images use native lazy loading and async decoding.
- Motion favors `transform` and `opacity` for smooth GPU-friendly animation.
- Canvas particle count is responsive and capped.
- JavaScript is split into focused ES modules.

## Features not yet implemented

- Real CMS/content editing integration.
- Real contact form submission to a backend or email service.
- Real video showreel file; the showreel modal currently uses a custom animated placeholder to remain dependency-free.
- Analytics instrumentation.

## Recommended next steps

1. Add real brand copy and production case studies.
2. Connect the contact form to a static-form provider or backend service if server-side processing becomes available.
3. Add production analytics and conversion event tracking.
4. Run Lighthouse/accessibility audits after publication.
5. Replace placeholder showreel panel with optimized MP4/WebM media if desired.

## Development constraints satisfied

- Built with HTML5, CSS3, and vanilla JavaScript ES6 modules only.
- No Bootstrap, Tailwind, React, Vue, Angular, jQuery, or third-party frontend libraries.
- Responsive layouts use CSS Grid, Flexbox, `clamp()`, and media queries.
