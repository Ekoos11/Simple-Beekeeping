/* Simple Beekeeping — Shared JS (all pages) */

gsap.registerPlugin(ScrollTrigger);

/* ─── NAV ─────────────────────────────────────── */
const nav       = document.querySelector('.nav');
const burger    = document.querySelector('.nav__burger');
const mobileNav = document.querySelector('.nav__mobile');
const mobileClose = document.querySelector('.nav__mobile-close');

var isPDP = !!document.querySelector('.pdp-wrapper');
if (isPDP) nav.classList.add('scrolled');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', isPDP || window.scrollY > 60);
}, { passive: true });

burger?.addEventListener('click', () => {
  mobileNav.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
});

const closeMobileNav = () => {
  mobileNav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
};

mobileClose?.addEventListener('click', closeMobileNav);
mobileNav?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', closeMobileNav)
);

/* ─── SECTION REVEALS ─────────────────────────── */
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.fromTo(el,
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    }
  );
});

/* ─── REVIEW CARDS ────────────────────────────── */
const reviewsGrid = document.querySelector('.reviews-grid');
if (reviewsGrid) {
  gsap.fromTo('.review-card',
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.reviews-grid',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    }
  );
}

/* ─── NEWSLETTER ──────────────────────────────── */
document.querySelectorAll('.newsletter__form').forEach(form => {
  const liveEl = document.createElement('p');
  liveEl.setAttribute('aria-live', 'polite');
  liveEl.setAttribute('aria-atomic', 'true');
  liveEl.className = 'sr-only';
  form.appendChild(liveEl);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const input    = form.querySelector('.newsletter__input');
    const consent  = form.querySelector('[type="checkbox"]');
    const btn      = form.querySelector('.newsletter__btn');
    const emailRe  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!input.value.trim() || !emailRe.test(input.value.trim())) {
      input.focus();
      input.style.outline = '2px solid #c0392b';
      liveEl.textContent = 'Please enter a valid email address.';
      setTimeout(() => { input.style.outline = ''; liveEl.textContent = ''; }, 3000);
      return;
    }
    if (consent && !consent.checked) {
      consent.focus();
      liveEl.textContent = 'Please tick the consent box to continue.';
      setTimeout(() => { liveEl.textContent = ''; }, 3000);
      return;
    }

    const originalText = btn.textContent;
    btn.textContent = "You're in! 🐝";
    btn.style.background = 'var(--forest-dk)';
    input.value = '';
    input.placeholder = 'Thanks — check your inbox!';
    if (consent) consent.checked = false;
    liveEl.textContent = "You're subscribed! Check your inbox.";
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      input.placeholder = 'Your email address';
      liveEl.textContent = '';
    }, 4000);
  });
});

/* ─── PDP GALLERY THUMBNAILS ──────────────────── */
(function () {
  var thumbs = document.querySelectorAll('.product-gallery-thumb');
  if (!thumbs.length) return;
  var mainImg = document.querySelector('.product-gallery-frame img');
  if (!mainImg) return;

  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      mainImg.src = thumb.dataset.src;
      thumbs.forEach(function (t) { t.classList.remove('active'); });
      thumb.classList.add('active');
    });
  });
}());

/* ─── PDP BULK DISCOUNT DROPDOWN ──────────────── */
(function () {
  var select = document.querySelector('.pdp-qty-select');
  if (!select) return;

  var mainBtn = document.querySelector('.product-actions .add-to-basket');
  if (!mainBtn) return;

  var basePrice = parseFloat(mainBtn.dataset.price);
  if (!basePrice) return;

  var stickyBtn      = document.querySelector('.pdp-sticky-cta .add-to-basket');
  var savingEl       = document.getElementById('pdp-saving');
  var savingTxt      = document.getElementById('pdp-saving-text');
  var priceEl        = document.querySelector('.product-info__price');
  var stickyPriceEl  = document.querySelector('.pdp-sticky-cta__price');

  var tiers = [
    { qty: 1,  discount: 0    },
    { qty: 3,  discount: 0.05 },
    { qty: 6,  discount: 0.08 },
    { qty: 10, discount: 0.10 },
  ];

  select.innerHTML = '';
  tiers.forEach(function (tier) {
    var unit = (basePrice * (1 - tier.discount)).toFixed(2);
    var opt  = document.createElement('option');
    opt.value = String(tier.qty);
    opt.dataset.discount = String(tier.discount * 100);
    opt.textContent = tier.discount > 0
      ? 'Qty ' + tier.qty + '  —  £' + unit + ' each  (Save ' + Math.round(tier.discount * 100) + '%)'
      : 'Qty 1  —  £' + unit + ' each';
    select.appendChild(opt);
  });

  function update() {
    var opt       = select.options[select.selectedIndex];
    var qty       = parseInt(opt.value, 10);
    var disc      = parseFloat(opt.dataset.discount) / 100;
    var unitPrice = parseFloat((basePrice * (1 - disc)).toFixed(2));
    var total     = parseFloat((unitPrice * qty).toFixed(2));
    var saving    = parseFloat(((basePrice - unitPrice) * qty).toFixed(2));

    if (priceEl) {
      priceEl.innerHTML = '&pound;' + unitPrice.toFixed(2) +
        (disc > 0 ? ' <span class="pdp-price-orig" aria-label="was">&pound;' + basePrice.toFixed(2) + '</span>' : '');
    }

    if (savingEl) {
      if (saving > 0.009) {
        savingEl.style.display = '';
        if (savingTxt) savingTxt.textContent = 'You save £' + saving.toFixed(2) + ' on this order';
      } else {
        savingEl.style.display = 'none';
      }
    }

    var mainText = qty > 1
      ? 'Add ' + qty + ' to Basket — £' + total.toFixed(2)
      : 'Add to Basket';

    mainBtn.dataset.price = String(unitPrice.toFixed(2));
    mainBtn.dataset.qty   = String(qty);
    mainBtn.textContent   = mainText;

    if (stickyBtn) {
      stickyBtn.dataset.price = String(unitPrice.toFixed(2));
      stickyBtn.dataset.qty   = String(qty);
      stickyBtn.textContent   = qty > 1 ? 'Add ' + qty + ' →' : 'Add to Basket';
    }

    if (stickyPriceEl) {
      stickyPriceEl.innerHTML = '&pound;' + unitPrice.toFixed(2);
    }
  }

  select.addEventListener('change', update);
  update();
}());

/* ─── CTA PULSE ───────────────────────────────── */
gsap.to('.btn--primary', {
  boxShadow: '0 0 0 8px rgba(196,123,12,0)',
  delay: 2.5,
  duration: 1.4,
  repeat: -1,
  ease: 'power2.out',
  yoyo: true,
});
