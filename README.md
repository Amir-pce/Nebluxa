# NebulaX

A single-page site for a fictional digital studio, built as an exercise in editorial
pacing: one long scroll where each section arrives on its own beat.

**[Live demo](https://amir-pce.github.io/Nebluxa/)**

## The copy is the design

The section headings carry the whole argument, and they were written before the layout:

> Interfaces engineered to feel intelligent.
> From zero-to-one concepts to scalable digital ecosystems.
> Immersive launches for category-defining teams.
> **Measured outcomes, not decorative pixels.**
> Founders call it their unfair advantage.

A studio page that says "we are passionate about design" is interchangeable with every
other studio page. These lines are not, and the layout exists to deliver them.

## What is in it

```
js/
  cursor.js      custom cursor with contextual states
  carousel.js    work carousel
  modal.js       case-study overlay
  faq.js         accordion
  form.js        contact form with client-side validation
  main.js        scroll behaviour and section orchestration
```

Each behaviour is its own file rather than one script handling all of them — so the
cursor can be removed without touching the carousel.

## Built with

HTML · CSS · JavaScript

Static. No build step — open `index.html`.
