/* Simple Beekeeping — Homepage-only GSAP animations (index.html only) */

/* ─── HERO ENTRANCE ───────────────────────────── */
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTl
  .fromTo('.hero__tag',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6 })
  .fromTo('.hero__title',
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8 }, '-=0.3')
  .fromTo('.hero__sub',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7 }, '-=0.4')
  .fromTo('.hero__actions .btn',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, clearProps: 'transform,opacity' }, '-=0.3')
  .fromTo('.trust-bar .trust-item',
    { y: 16, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 }, '-=0.2');

/* ─── HERO PARALLAX ───────────────────────────── */
gsap.to('.hero__bg', {
  yPercent: 30,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
});

/* ─── PRODUCT CARDS STAGGER ───────────────────── */
gsap.fromTo('.product-card',
  { y: 50, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.products-grid',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  }
);

/* ─── STAT COUNTERS ───────────────────────────── */
document.querySelectorAll('.story__stat strong[data-count]').forEach(el => {
  const target = parseInt(el.dataset.count, 10);
  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 1.8,
        ease: 'power2.out',
        onUpdate: function () {
          el.textContent = Math.round(this.targets()[0].val) + (el.dataset.suffix || '');
        },
      });
    },
  });
});

/* ─── HOW-IT-WORKS STEPS ──────────────────────── */
gsap.fromTo('.how-step',
  { y: 40, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    duration: 0.7,
    stagger: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.how-grid',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  }
);

/* ─── ADOPT SECTION ───────────────────────────── */
gsap.fromTo('.adopt__content',
  { x: -40, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.adopt__inner',
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  }
);
gsap.fromTo('.adopt__visual',
  { x: 40, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.adopt__inner',
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  }
);

/* ─── INSTAGRAM TILES ─────────────────────────── */
gsap.fromTo('.instagram__tile',
  { scale: 0.9, opacity: 0 },
  {
    scale: 1,
    opacity: 1,
    duration: 0.5,
    stagger: 0.08,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.instagram__grid',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  }
);
