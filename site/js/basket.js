/* Simple Beekeeping — Basket System (front-end demo, no backend) */
(function () {
  'use strict';

  var STORAGE_KEY = 'sb_basket';

  /* ── State engine ─────────────────────────────────────────── */
  function load() {
    try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || []; }
    catch (e) { return []; }
  }

  function save(items) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    document.dispatchEvent(new CustomEvent('basket:updated', { detail: { items: items } }));
  }

  window.basket = {
    add: function (id, name, price, qty, img) {
      qty = qty || 1;
      var items = load();
      var found = items.filter(function (i) { return i.id === id; })[0];
      if (found) {
        found.qty += qty;
        if (img) found.img = img;
      } else {
        items.push({ id: id, name: name, price: parseFloat(price), qty: qty, img: img });
      }
      save(items);
    },
    remove: function (id) {
      save(load().filter(function (i) { return i.id !== id; }));
    },
    updateQty: function (id, qty) {
      var items = load();
      if (qty <= 0) { save(items.filter(function (i) { return i.id !== id; })); return; }
      var found = items.filter(function (i) { return i.id === id; })[0];
      if (found) { found.qty = qty; save(items); }
    },
    getItems: function () { return load(); },
    getTotal: function () {
      var t = load().reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      return '£' + t.toFixed(2);
    },
    getCount: function () { return load().reduce(function (s, i) { return s + i.qty; }, 0); },
    clear: function () { save([]); },
  };

  /* ── UI ───────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    var drawer        = document.getElementById('basket-drawer');
    var drawerOverlay = document.getElementById('basket-overlay');
    var closeBtn      = document.getElementById('basket-close');
    var itemsEl       = document.getElementById('basket-items');
    var totalEl       = document.getElementById('basket-total');
    var footerEl      = document.getElementById('basket-footer');
    var checkoutBtn   = document.getElementById('basket-checkout');
    var navBtn        = document.getElementById('nav-basket');
    var countBadge    = document.getElementById('basket-count');
    var modal         = document.getElementById('checkout-modal');
    var modalOverlay  = document.getElementById('checkout-overlay');
    var modalClose    = document.getElementById('checkout-close');
    var modalContent  = document.getElementById('checkout-content');

    if (!drawer) return;

    function fmt(n) { return '£' + parseFloat(n).toFixed(2); }

    /* ── Drawer open / close ───────────────────────────────── */
    function openDrawer() {
      render();
      drawer.classList.add('open');
      drawerOverlay.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      drawerOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(function () { if (closeBtn) closeBtn.focus(); }, 60);
    }

    function closeDrawer() {
      drawer.classList.remove('open');
      drawerOverlay.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(function () {
        drawer.setAttribute('aria-hidden', 'true');
        drawerOverlay.setAttribute('aria-hidden', 'true');
      }, 360);
      if (navBtn) navBtn.focus();
    }

    navBtn        && navBtn.addEventListener('click', openDrawer);
    closeBtn      && closeBtn.addEventListener('click', closeDrawer);
    drawerOverlay && drawerOverlay.addEventListener('click', closeDrawer);

    /* ── Focus trap helper ────────────────────────────────── */
    function focusable(container) {
      return Array.from(container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(function (el) { return !el.closest('[aria-hidden="true"]'); });
    }

    function trapTab(e, container) {
      if (e.key !== 'Tab') return;
      var els = focusable(container);
      if (!els.length) return;
      var first = els[0], last = els[els.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }

    /* ── Escape key closes whichever layer is open ─────────── */
    document.addEventListener('keydown', function (e) {
      if (modal && modal.classList.contains('open')) {
        if (e.key === 'Escape') { closeModal(); return; }
        trapTab(e, modal);
        return;
      }
      if (drawer.classList.contains('open')) {
        if (e.key === 'Escape') { closeDrawer(); return; }
        trapTab(e, drawer);
      }
    });

    /* ── Render basket contents ────────────────────────────── */
    function render() {
      var items = basket.getItems();
      var count = basket.getCount();

      if (countBadge) {
        countBadge.textContent = count;
        countBadge.style.display = count === 0 ? 'none' : '';
      }
      if (navBtn) {
        navBtn.setAttribute('aria-label', 'Open basket (' + count + ' item' + (count !== 1 ? 's' : '') + ')');
      }
      if (!itemsEl) return;

      if (items.length === 0) {
        itemsEl.innerHTML =
          '<div class="basket-empty">' +
          '<p>Your basket is empty.</p>' +
          '<p>Browse our <a href="honey.html">honey</a>, ' +
          '<a href="live-bees.html">live bees</a>, or ' +
          '<a href="adopt-a-hive.html">adopt a hive</a>.</p>' +
          '</div>' +
          '<div style="margin-top:24px; padding:16px; background:var(--cream); border-radius:var(--radius-md); display:flex; align-items:center; gap:12px; text-align:left;">' +
          '<img src="assets/images/products/bee-pollen.avif" alt="Bee Pollen" style="width:48px; height:48px; border-radius:4px; object-fit:cover; flex-shrink:0;">' +
          '<div style="flex:1;"><h4 style="margin:0 0 4px 0; font-size:14px; color:var(--text);">Beekeeper\'s Choice</h4>' +
          '<p style="font-size:12px; color:var(--muted); margin:0;">Add our famous Bee Pollen</p></div>' +
          '<button class="btn btn--outline-dark btn--sm add-to-basket" data-id="bee-pollen" data-name="Bee Pollen" data-price="6.00" style="flex-shrink:0;">Add £6</button>' +
          '</div>';
        if (footerEl) footerEl.style.display = 'none';
        return;
      }

      if (footerEl) footerEl.style.display = '';
      if (totalEl) totalEl.textContent = basket.getTotal();

      var subtotal = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      var progressHtml = '';
      if (subtotal < 35) {
        var diff = 35 - subtotal;
        var pct = (subtotal / 35) * 100;
        progressHtml = '<div style="padding:16px; background:var(--cream); margin-bottom:16px; border-radius:var(--radius-md); font-size:13px; text-align:center; color:var(--text);">You are <strong>£' + diff.toFixed(2) + '</strong> away from FREE shipping!<div style="height:4px; background:rgba(0,0,0,0.1); border-radius:2px; margin-top:8px; overflow:hidden;"><div style="height:100%; background:var(--amber); width:' + pct + '%;"></div></div></div>';
      } else {
        progressHtml = '<div style="padding:16px; background:var(--forest-dk); color:var(--white); margin-bottom:16px; border-radius:var(--radius-md); font-size:13px; text-align:center;"><strong>✓ You have unlocked FREE shipping!</strong></div>';
      }

      var hasCandle = items.filter(function(i) { return i.id === 'beeswax-candles'; }).length > 0;
      var upsellHtml = '';
      if (!hasCandle) {
        upsellHtml = '<div style="margin-top:16px; padding:16px; border:1px solid rgba(0,0,0,0.08); border-radius:var(--radius-md); display:flex; justify-content:space-between; align-items:center; gap:12px;">' +
          '<img src="assets/images/products/beeswax-candles.avif" alt="Beeswax Candles" style="width:48px; height:48px; border-radius:4px; object-fit:cover; flex-shrink:0;">' +
          '<div style="flex:1; padding-right:12px;"><h4 style="font-size:14px; margin:0 0 4px 0; color:var(--text);">Beeswax Candles</h4><p style="font-size:12px; color:var(--muted); margin:0;">Purify your air</p></div>' +
          '<button class="btn btn--outline-dark btn--sm add-to-basket" data-id="beeswax-candles" data-name="Beeswax Candles" data-price="12.00" style="flex-shrink:0;">Add £12</button>' +
          '</div>';
      }

      itemsEl.innerHTML = progressHtml + items.map(function (item) {
        var imgUrl = item.img || ('assets/images/products/' + item.id + '.avif');
        var imgHtml = '<div style="width:52px;height:52px;border-radius:4px;overflow:hidden;background:#f4f4f4;flex-shrink:0;"><img src="' + imgUrl + '" style="width:100%;height:100%;object-fit:cover;" alt=""></div>';
        return '<div class="basket-item" data-id="' + item.id + '">' +
          imgHtml +
          '<div class="basket-item__info">' +
          '<p class="basket-item__name">' + item.name + '</p>' +
          '<p class="basket-item__unit">' + fmt(item.price) + ' each</p>' +
          '</div>' +
          '<div class="basket-item__controls">' +
          '<div class="basket-item__qty">' +
          '<button class="basket-item__qty-btn" data-action="dec" data-id="' + item.id + '" aria-label="Decrease quantity of ' + item.name + '">−</button>' +
          '<span class="basket-item__qty-num" aria-live="polite">' + item.qty + '</span>' +
          '<button class="basket-item__qty-btn" data-action="inc" data-id="' + item.id + '" aria-label="Increase quantity of ' + item.name + '">+</button>' +
          '</div>' +
          '<p class="basket-item__line">' + fmt(item.price * item.qty) + '</p>' +
          '<button class="basket-item__remove" data-id="' + item.id + '" aria-label="Remove ' + item.name + ' from basket">×</button>' +
          '</div></div>';
      }).join('') + upsellHtml;
    }

    /* ── Item interaction (quantity + remove) ──────────────── */
    itemsEl && itemsEl.addEventListener('click', function (e) {
      var qtyBtn = e.target.closest('[data-action]');
      var remBtn = e.target.closest('.basket-item__remove');
      if (qtyBtn) {
        var id = qtyBtn.dataset.id;
        var found = basket.getItems().filter(function (i) { return i.id === id; })[0];
        if (found) basket.updateQty(id, found.qty + (qtyBtn.dataset.action === 'inc' ? 1 : -1));
      }
      if (remBtn) basket.remove(remBtn.dataset.id);
    });

    /* ── Add to Basket buttons (page-wide delegation) ──────── */
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.add-to-basket');
      if (!btn) return;
      var id    = btn.dataset.id;
      var name  = btn.dataset.name;
      var price = btn.dataset.price;
      if (!id || !name || !price) return;
      var img = btn.dataset.img || ('assets/images/products/' + id + '.avif');
      var qty = parseInt(btn.dataset.qty, 10) || 1;
      basket.add(id, name, parseFloat(price), qty, img);
      var orig = btn.textContent;
      btn.textContent = 'Added ✓';
      btn.disabled = true;
      setTimeout(function () { btn.textContent = orig; btn.disabled = false; }, 1500);
      if (typeof gsap !== 'undefined' && navBtn) {
        gsap.fromTo(navBtn, { scale: 1.15 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' });
      }
      openDrawer();
    });

    /* ── Multi-step checkout ────────────────────────────────── */
    var coState = {
      step: 1,
      coupon: null,
      delivery: { method: 'standard', firstName: '', lastName: '', email: '', phone: '', address1: '', address2: '', town: '', county: '', postcode: '' },
      orderNum: null
    };

    function coDeliveryCost() {
      var items    = basket.getItems();
      var subtotal = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      var disc     = coState.coupon ? subtotal * coState.coupon.discount : 0;
      var m        = coState.delivery.method;
      if (m === 'collect') return 0;
      if (m === 'express') return 6.99;
      return (subtotal - disc) >= 35 ? 0 : 3.99;
    }

    function coTotals() {
      var items    = basket.getItems();
      var subtotal = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      var disc     = coState.coupon ? subtotal * coState.coupon.discount : 0;
      var del      = coDeliveryCost();
      return { subtotal: subtotal, disc: disc, del: del, total: subtotal - disc + del };
    }

    function buildProgress(current) {
      var labels = ['Order', 'Delivery', 'Payment', 'Confirm'];
      var html = '<div class="co-progress">';
      labels.forEach(function (label, i) {
        var n   = i + 1;
        var cls = n < current ? 'co-progress__step co-progress__step--done'
                : n === current ? 'co-progress__step co-progress__step--active'
                : 'co-progress__step';
        var dot = n < current ? '✓' : String(n);
        var nav = n < current ? ' data-go="' + n + '"' : '';
        html += '<div class="' + cls + '"' + nav + '>' +
                  '<span class="co-progress__dot">' + dot + '</span>' +
                  '<span class="co-progress__label">' + label + '</span>' +
                '</div>';
        if (i < 3) html += '<div class="co-progress__sep"></div>';
      });
      return html + '</div>';
    }

    function buildSummaryPanel(showTrust) {
      var items = basket.getItems();
      var t     = coTotals();
      var mLabel = { standard: 'Standard delivery', express: 'Express delivery', collect: 'Click & Collect' };
      var html  = '<div class="co-summary">' +
        '<p class="co-summary__heading">Order Summary</p>' +
        '<ul class="co-summary__items">';
      items.forEach(function (item) {
        html += '<li><span>' + item.name + ' ×' + item.qty + '</span><span>' + fmt(item.price * item.qty) + '</span></li>';
      });
      html += '</ul>';
      if (t.disc > 0) html += '<div class="co-summary__line co-summary__line--discount"><span>Discount (HONEY10)</span><span>−' + fmt(t.disc) + '</span></div>';
      html += '<div class="co-summary__line"><span>Subtotal</span><span>' + fmt(t.subtotal) + '</span></div>';
      html += '<div class="co-summary__line"><span>' + (mLabel[coState.delivery.method] || 'Delivery') + '</span><span>' + (t.del === 0 ? 'Free' : fmt(t.del)) + '</span></div>';
      html += '<div class="co-summary__total"><span>Total</span><span>' + fmt(t.total) + '</span></div>';
      if (showTrust) {
        html += '<div class="co-trust">' +
          '<div class="co-trust__item"><div class="co-trust__icon">🔒</div>256-bit SSL Encrypted</div>' +
          '<div class="co-trust__item"><div class="co-trust__icon">↩</div>Free returns within 30 days</div>' +
          '<div class="co-trust__item"><div class="co-trust__icon">✓</div>Satisfaction guaranteed</div>' +
        '</div>';
      }
      return html + '</div>';
    }

    function buildMethodCard(value, name, time, price, checked) {
      return '<label class="co-method" for="co-method-' + value + '">' +
        '<input type="radio" id="co-method-' + value + '" name="co-method" value="' + value + '"' + (checked ? ' checked' : '') + ' />' +
        '<div class="co-method__card">' +
          '<span class="co-method__name">' + name + '</span>' +
          '<span class="co-method__time">' + time + '</span>' +
          '<span class="co-method__price">' + price + '</span>' +
        '</div>' +
      '</label>';
    }

    function buildStep1() {
      var items = basket.getItems();
      var couponVal = coState.coupon ? coState.coupon.code : '';
      var itemsHtml = '<div class="co-cart-items">' + items.map(function (item) {
        return '<div class="co-cart-item" data-id="' + item.id + '">' +
          '<div><div class="co-cart-item__name">' + item.name + '</div>' +
          '<div class="co-cart-item__unit">' + fmt(item.price) + ' each</div></div>' +
          '<div class="co-cart-item__qty">' +
            '<button data-action="dec" data-id="' + item.id + '" aria-label="Decrease quantity">−</button>' +
            '<span aria-live="polite">' + item.qty + '</span>' +
            '<button data-action="inc" data-id="' + item.id + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<div class="co-cart-item__line">' + fmt(item.price * item.qty) + '</div>' +
          '<button class="co-cart-item__remove" data-id="' + item.id + '" aria-label="Remove ' + item.name + '">×</button>' +
        '</div>';
      }).join('') + '</div>';

      return buildProgress(1) +
        '<h2 class="co-title" id="checkout-heading">Your Order</h2>' +
        '<div class="co-cols">' +
          '<div class="co-cols__main">' +
            itemsHtml +
            '<div class="co-coupon"><div class="co-coupon__row">' +
              '<input class="co-input" id="co-coupon-input" placeholder="Gift card or discount code" value="' + couponVal + '" />' +
              '<button class="btn btn--outline-dark" id="co-coupon-apply" style="height:44px;white-space:nowrap;flex-shrink:0;">Apply</button>' +
            '</div>' +
            '<p class="co-coupon__msg' + (coState.coupon ? ' co-coupon__msg--ok' : '') + '" id="co-coupon-msg">' +
              (coState.coupon ? '✓ HONEY10 applied — 10% off your order' : '') +
            '</p></div>' +
          '</div>' +
          '<div class="co-cols__aside">' + buildSummaryPanel(false) + '</div>' +
        '</div>' +
        '<div class="co-actions"><button class="btn btn--primary co-btn-full" id="co-step1-next">Continue to Delivery →</button></div>';
    }

    function saveDeliveryFields() {
      var ids  = ['co-fn','co-ln','co-email','co-phone','co-addr1','co-addr2','co-town','co-county','co-postcode'];
      var keys = ['firstName','lastName','email','phone','address1','address2','town','county','postcode'];
      ids.forEach(function (id, i) { var el = document.getElementById(id); if (el) coState.delivery[keys[i]] = el.value.trim(); });
      var m = document.querySelector('input[name="co-method"]:checked');
      if (m) coState.delivery.method = m.value;
    }

    function validateDelivery() {
      var required = ['co-fn','co-ln','co-email','co-phone','co-addr1','co-town','co-postcode'];
      var ok = true;
      required.forEach(function (id) {
        var el  = document.getElementById(id);
        if (!el) return;
        var bad = !el.value.trim() || (id === 'co-email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
        if (bad) {
          el.classList.add('co-input--error');
          el.addEventListener('input', function () { el.classList.remove('co-input--error'); }, { once: true });
          ok = false;
        }
      });
      return ok;
    }

    function fi(id, type, label, ac, req, val, ph) {
      return '<div class="co-field"><label for="' + id + '">' + label + (req ? ' *' : '') + '</label>' +
        '<input type="' + type + '" id="' + id + '" class="co-input" autocomplete="' + ac + '"' +
        (req ? ' required' : '') + ' value="' + (val || '') + '"' + (ph ? ' placeholder="' + ph + '"' : '') + ' /></div>';
    }

    function buildStep2() {
      var d = coState.delivery;
      var t = coTotals();
      var stdPrice = (t.subtotal - t.disc) >= 35 ? 'Free' : '£3.99';
      return buildProgress(2) +
        '<h2 class="co-title" id="checkout-heading">Delivery Details</h2>' +
        '<div class="co-cols"><div class="co-cols__main">' +
          '<form class="co-form" id="co-delivery-form" novalidate>' +
            '<div class="co-form-row co-form-row--2">' + fi('co-fn','text','First name','given-name',true,d.firstName,'') + fi('co-ln','text','Last name','family-name',true,d.lastName,'') + '</div>' +
            '<div class="co-form-row co-form-row--2">' + fi('co-email','email','Email','email',true,d.email,'') + fi('co-phone','tel','Phone','tel',true,d.phone,'') + '</div>' +
            fi('co-addr1','text','Address line 1','address-line1',true,d.address1,'') +
            fi('co-addr2','text','Address line 2','address-line2',false,d.address2,'Flat, unit, building (optional)') +
            '<div class="co-form-row co-form-row--3">' +
              fi('co-town','text','Town / City','address-level2',true,d.town,'') +
              fi('co-county','text','County','address-level1',false,d.county,'') +
              fi('co-postcode','text','Postcode','postal-code',true,d.postcode,'') +
            '</div>' +
            '<div class="co-methods"><p class="co-methods__label">Delivery method</p>' +
              buildMethodCard('standard','Standard Delivery','3–5 working days', stdPrice, d.method === 'standard') +
              buildMethodCard('express','Express Delivery','Next working day','£6.99', d.method === 'express') +
              buildMethodCard('collect','Click &amp; Collect','Nuneaton apiary · CV10 8NS','Free', d.method === 'collect') +
            '</div>' +
          '</form>' +
        '</div><div class="co-cols__aside">' + buildSummaryPanel(false) + '</div></div>' +
        '<div class="co-actions"><button class="btn btn--ghost" id="co-step2-back">← Back</button><button class="btn btn--primary" id="co-step2-next">Continue to Payment →</button></div>';
    }

    function buildStep3() {
      var t = coTotals();
      return buildProgress(3) +
        '<h2 class="co-title" id="checkout-heading">Payment</h2>' +
        '<div class="co-cols"><div class="co-cols__main">' +
          '<div class="co-card-icons">' +
            '<svg width="36" height="24" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg" style="border:1px solid #ddd; border-radius:3px; background:#fff; padding:2px;"><text x="12" y="11" font-family="Arial" font-weight="bold" font-size="8" fill="#1434CB" text-anchor="middle">VISA</text></svg><svg width="36" height="24" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg" style="border:1px solid #ddd; border-radius:3px; background:#fff; padding:2px;"><circle cx="9" cy="8" r="5" fill="#EB001B" fill-opacity="0.8"/><circle cx="15" cy="8" r="5" fill="#F79E1B" fill-opacity="0.8"/></svg><svg width="36" height="24" viewBox="0 0 384 512" fill="none" xmlns="http://www.w3.org/2000/svg" style="border:1px solid #ddd; border-radius:3px; background:#fff; padding:4px;"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47-41-84.7-44.6-35.5-2.8-74.3 20.7-93.6 20.7-21.4 0-51.6-21.7-81.9-21.7-43.7 0-85.1 26.2-108.3 67.2-46.7 82.2-16.7 205.6 30 274.6 23.3 34.5 50.4 72 87.2 70.8 34.5-1.3 48.6-22 89.2-22 40.2 0 52.8 22 89.2 22 37.3-.2 61.2-34.9 84.1-68.5 27.2-40 37.9-78.7 38.6-80.8-1-1-39.7-14.8-40.2-52.9zM263.1 82.5c20.4-24.8 34.2-59.2 30.5-93.5-29.2 1.2-64.6 19.6-85.8 44.4-18.8 22.2-34.5 57.5-30.1 90.9 32.7 2.5 65-17 85.4-41.8z" fill="#000"/></svg>' +
          '</div>' +
          '<form class="co-form" id="co-payment-form" novalidate>' +
            '<div class="co-field"><label for="co-cardholder">Cardholder name *</label><input type="text" id="co-cardholder" class="co-input" autocomplete="cc-name" placeholder="Name on card" /></div>' +
            '<div class="co-field"><label for="co-cardnum">Card number *</label><input type="text" id="co-cardnum" class="co-input" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" maxlength="19" /></div>' +
            '<div class="co-form-row co-form-row--2">' +
              '<div class="co-field"><label for="co-expiry">Expiry (MM / YY) *</label><input type="text" id="co-expiry" class="co-input" inputmode="numeric" placeholder="MM / YY" maxlength="7" /></div>' +
              '<div class="co-field"><label for="co-cvv">CVV *</label><input type="text" id="co-cvv" class="co-input" inputmode="numeric" placeholder="3 digits" maxlength="4" /></div>' +
            '</div>' +
          '</form>' +
          '<p class="co-demo-note">Demo mode — no payment will be taken. Enter any card details to proceed.</p>' +
        '</div><div class="co-cols__aside">' + buildSummaryPanel(true) + '</div></div>' +
        '<div class="co-actions"><button class="btn btn--ghost" id="co-step3-back">← Back</button><button class="btn btn--primary" id="co-pay-btn">🔒 Pay ' + fmt(t.total) + ' securely</button></div>';
    }

    function buildStep4() {
      var snap  = coState._snapshot || { items: [], totals: { subtotal: 0, disc: 0, del: 0, total: 0 } };
      var t     = snap.totals;
      var items = snap.items;
      var d     = coState.delivery;
      var mDesc = { standard: 'Dispatched within 2 working days', express: 'Next working day delivery', collect: 'Click & Collect — we\'ll be in touch to confirm a pickup time' };
      var rows = items.map(function (i) {
        return '<div class="co-confirm__summary-row"><span>' + i.name + ' ×' + i.qty + '</span><span>' + fmt(i.price * i.qty) + '</span></div>';
      }).join('');
      if (t.disc > 0) rows += '<div class="co-confirm__summary-row"><span>Discount</span><span>−' + fmt(t.disc) + '</span></div>';
      rows += '<div class="co-confirm__summary-row"><span>Delivery</span><span>' + (t.del === 0 ? 'Free' : fmt(t.del)) + '</span></div>';
      rows += '<div class="co-confirm__summary-row"><span><strong>Total paid</strong></span><span><strong>' + fmt(t.total) + '</strong></span></div>';
      if (d.address1) rows += '<div class="co-confirm__summary-row"><span>Delivering to</span><span>' + [d.address1, d.town, d.postcode].filter(Boolean).join(', ') + '</span></div>';

      return '<div class="co-confirm">' +
          '<div class="co-confirm__icon">' +
            '<svg class="co-checkmark" viewBox="0 0 52 52" aria-hidden="true">' +
              '<circle class="co-checkmark__circle" cx="26" cy="26" r="25" fill="none"/>' +
              '<path class="co-checkmark__path" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>' +
            '</svg>' +
          '</div>' +
          '<h2 class="co-confirm__heading" id="checkout-heading">Order Confirmed</h2>' +
          '<p class="co-confirm__ref">Reference <strong>' + coState.orderNum + '</strong></p>' +
          '<div class="co-confirm__summary">' + rows + '</div>' +
          '<div class="co-confirm__next"><h3>What happens next</h3><ol>' +
            '<li>A confirmation email is on its way to <strong>' + (d.email || 'your inbox') + '</strong></li>' +
            '<li>' + (mDesc[d.method || 'standard']) + '</li>' +
            '<li>Call us on <a href="tel:+447768961581" style="color:var(--forest-dk);font-weight:600;">07768 961 581</a> if you need anything — you\'ll reach the actual beekeeper</li>' +
          '</ol></div>' +
          '<div class="co-confirm__actions">' +
            '<a href="honey.html" class="btn btn--primary" id="co-continue">Continue Shopping</a>' +
            '<a href="our-story.html" class="btn btn--outline-dark">Meet the Beekeeper</a>' +
          '</div>' +
          '<p class="co-demo-note">This is a showcase demo — no real payment or order has been placed.</p>' +
        '</div>';
    }

    function renderModal(step) {
      modal.classList.toggle('checkout-modal--wide', step < 4);
      var builders = [null, buildStep1, buildStep2, buildStep3, buildStep4];
      modalContent.innerHTML = builders[step]();
      bindStepEvents(step);
      modal.scrollTop = 0;
    }

    function bindStepEvents(step) {
      modalContent.querySelectorAll('.co-progress__step--done[data-go]').forEach(function (el) {
        el.addEventListener('click', function () {
          if (coState.step === 2) saveDeliveryFields();
          coState.step = parseInt(el.dataset.go, 10);
          renderModal(coState.step);
        });
      });

      if (step === 1) {
        var cartEl = document.querySelector('.co-cart-items');
        if (cartEl) {
          cartEl.addEventListener('click', function (e) {
            var qb = e.target.closest('[data-action]');
            var rb = e.target.closest('.co-cart-item__remove');
            if (qb) {
              var found = basket.getItems().filter(function (i) { return i.id === qb.dataset.id; })[0];
              if (found) basket.updateQty(qb.dataset.id, found.qty + (qb.dataset.action === 'inc' ? 1 : -1));
              renderModal(1);
            }
            if (rb) { basket.remove(rb.dataset.id); if (basket.getCount() === 0) closeModal(); else renderModal(1); }
          });
        }
        var applyBtn  = document.getElementById('co-coupon-apply');
        var couponMsg = document.getElementById('co-coupon-msg');
        var couponIn  = document.getElementById('co-coupon-input');
        if (applyBtn) {
          applyBtn.addEventListener('click', function () {
            var code = couponIn.value.trim().toUpperCase();
            if (code === 'HONEY10') {
              coState.coupon = { code: 'HONEY10', discount: 0.10 };
              couponMsg.className = 'co-coupon__msg co-coupon__msg--ok';
              couponMsg.textContent = '✓ HONEY10 applied — 10% off your order';
              renderModal(1);
            } else {
              coState.coupon = null;
              couponMsg.className = 'co-coupon__msg co-coupon__msg--err';
              couponMsg.textContent = 'Code not recognised. Try HONEY10 for 10% off.';
            }
          });
          couponIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); applyBtn.click(); } });
        }
        var next1 = document.getElementById('co-step1-next');
        if (next1) next1.addEventListener('click', function () { if (basket.getCount() > 0) { coState.step = 2; renderModal(2); } });
      }

      if (step === 2) {
        modalContent.querySelectorAll('input[name="co-method"]').forEach(function (radio) {
          radio.addEventListener('change', function () {
            coState.delivery.method = radio.value;
            var aside = document.querySelector('.co-cols__aside');
            if (aside) aside.innerHTML = buildSummaryPanel(false);
          });
        });
        var back2 = document.getElementById('co-step2-back');
        var next2 = document.getElementById('co-step2-next');
        if (back2) back2.addEventListener('click', function () { saveDeliveryFields(); coState.step = 1; renderModal(1); });
        if (next2) next2.addEventListener('click', function () { saveDeliveryFields(); if (validateDelivery()) { coState.step = 3; renderModal(3); } });
      }

      if (step === 3) {
        var cardNum = document.getElementById('co-cardnum');
        var expiry  = document.getElementById('co-expiry');
        if (cardNum) cardNum.addEventListener('input', function () {
          var d = cardNum.value.replace(/\D/g, '').slice(0, 16);
          cardNum.value = d.replace(/(.{4})/g, '$1 ').trim();
        });
        if (expiry) expiry.addEventListener('input', function () {
          var d = expiry.value.replace(/\D/g, '').slice(0, 4);
          expiry.value = d.length > 2 ? d.slice(0, 2) + ' / ' + d.slice(2) : d;
        });
        var back3  = document.getElementById('co-step3-back');
        var payBtn = document.getElementById('co-pay-btn');
        if (back3) back3.addEventListener('click', function () { coState.step = 2; renderModal(2); });
        if (payBtn) {
          payBtn.addEventListener('click', function () {
            var fields = ['co-cardholder','co-cardnum','co-expiry','co-cvv'];
            var ok = true;
            fields.forEach(function (id) {
              var el = document.getElementById(id);
              if (!el || !el.value.trim()) {
                if (el) { el.classList.add('co-input--error'); el.addEventListener('input', function () { el.classList.remove('co-input--error'); }, { once: true }); }
                ok = false;
              }
            });
            if (!ok) return;
            payBtn.disabled = true;
            payBtn.innerHTML = '<span class="co-spinner"></span> Processing…';
            setTimeout(function () {
              coState.orderNum  = '#SB-' + (10000 + Math.floor(Math.random() * 90000));
              coState._snapshot = { items: basket.getItems().slice(), totals: coTotals() };
              basket.clear();
              coState.step = 4;
              renderModal(4);
            }, 1400);
          });
        }
      }

      if (step === 4) {
        var cont = document.getElementById('co-continue');
        if (cont) cont.addEventListener('click', closeModal);
      }
    }

    function openModal() {
      closeDrawer();
      coState.step    = 1;
      coState.orderNum = null;
      setTimeout(function () {
        renderModal(1);
        modal.classList.add('open');
        modalOverlay.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        modalOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(function () { if (modalClose) modalClose.focus(); }, 60);
      }, 380);
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.classList.remove('checkout-modal--wide');
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(function () {
        modal.setAttribute('aria-hidden', 'true');
        modalOverlay.setAttribute('aria-hidden', 'true');
      }, 360);
      if (navBtn) navBtn.focus();
    }

    checkoutBtn  && checkoutBtn.addEventListener('click', function () { if (basket.getCount() > 0) openModal(); });
    modalClose   && modalClose.addEventListener('click', closeModal);
    modalOverlay && modalOverlay.addEventListener('click', closeModal);

    /* ── React to state changes ────────────────────────────── */
    document.addEventListener('basket:updated', render);
    render();
  });
}());
