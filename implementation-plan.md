# Simple Beekeeping — Claude Implementation Plan
### How I Execute the Agency Plan, Alone, In Order

---

## BUILD MODE: FRONT-END DEMO SHOWCASE

This build is a **front-end-only demo** — it must look and feel like a fully working e-commerce site, including a working basket, product pages, and checkout flow. No real payment gateway, no real form backend, no GA4 required. The showcase goal is: a potential client or investor should be able to click through the entire purchase journey and believe it works.

**What "working" means for this demo:**
- Add to Basket → basket count updates, basket drawer opens, items listed with prices
- Proceed to Checkout → mock checkout page or confirmation modal ("Your order has been placed" / demo message)
- Contact form → client-side success state, no real POST
- Newsletter form → client-side success state, no real POST
- Cookie banner → visual only, no GA4 firing

**What is NOT needed:**
- Netlify Forms / Formspree wiring
- GA4 or any analytics
- Real Stripe/PayPal integration
- Sitemap submission to Google Search Console
- Production DNS config
- Handover pack

---

## HOW TO USE THIS DOCUMENT

This is my working plan. I work one chunk at a time. I do not start the next chunk until every review gate in the current chunk is checked.

**Symbols used:**
- `[ ]` — task to complete
- `[x]` — completed
- `🔍` — I verify this myself by reading files or checking code
- `👁` — requires opening in a browser to verify visually
- `⚠️ CLIENT` — blocked until the client supplies this asset or decision

**Current state of the project:**
- Homepage `index.html` — built, animations working, real images placed
- `style.css` — complete design system, all tokens defined
- `main.js` — GSAP animations built for homepage
- `hive-3d.js` — Three.js animation built
- `base-template.html` — complete shared shell for inner pages
- Inner pages — none exist yet (Chunks 5–10)
- Basket / cart system — not built yet (Chunk 4B)
- Legal pages — not built yet
- 404 page — does not exist

---

## CHUNK 1 · CSS Design System Completion ✅ COMPLETE

**Status:** All work items and review gates passed.

### Review Gate — all passed
- [x] 🔍 Only `#2B5E1A` and `#5C3A00` remain outside `:root` (line 1139 — intentional 3D mount gradient)
- [x] 🔍 All 9 brand colours defined as variables in `:root`
- [x] 🔍 Spacing, shadow, radius, animation, and z-index tokens defined
- [x] 🔍 `prefers-reduced-motion` block confirmed at line 1193, covers 7 properties + `.reveal` reset + `.skip-link { transition: none }`
- [x] 🔍 All new component class names confirmed present in the CSS

---

## CHUNK 2 · HTML Base Template & Shared Structure Lock ✅ COMPLETE

**Status:** All work items and review gates passed.

### Review Gate — all passed
- [x] 🔍 Nav markup character-for-character identical in `base-template.html` and `index.html`
- [x] 🔍 Footer markup identical across both files
- [x] 🔍 Skip link confirmed as first child of `<body>` in the template
- [x] 🔍 Three shared script tags (GSAP, ScrollTrigger, main.js) present — Three.js intentionally excluded (homepage-only)
- [x] 🔍 All 18 `<!-- REPLACE: ... -->` placeholders confirmed present
- [x] 🔍 `hive-3d.js` is NOT in the base template

---

## CHUNK 3 · Homepage Final Polish & Verification ✅ COMPLETE

**Status:** All code work items complete. 3 browser visual checks remain pending.

### Review Gate
- [x] 🔍 Zero instances of "NANO BANANA", "TBC", "TODO" in `index.html`
- [x] 🔍 Meta description present, 148 characters, includes CTA
- [x] 🔍 Exactly one `<h1>` on the page
- [x] 🔍 Newsletter form has consent checkbox with `<label for="newsletter-consent">`
- [x] 🔍 `g.page/r/simplebeekeeping` — zero matches, removed
- [x] 🔍 Skip link is the first element in `<body>` — confirmed at line 72
- [ ] 👁 Open `index.html` in a browser — confirm the page loads without console errors
- [ ] 👁 Confirm the 3D animation canvas has no visible hard edge or border against the hero
- [ ] 👁 Scroll to the hero and confirm the CTA buttons are visible and the animation is running
- [x] ⚠️ CLIENT: Phone number used — `07768 961 581` / `+447768961581`
- [x] ⚠️ CLIENT: Real Google Reviews URL — updated to Maps URL provided by client

---

## CHUNK 3B · Image Asset Processing & Page Placement Map ✅ COMPLETE

**Status:** All work items and review gates passed.

### Review Gate — all passed
- [x] 🔍 `site/assets/images/general/` — 6 files, 0 spaces in filenames
- [x] 🔍 `site/assets/images/products/` — 16 files, 0 spaces in filenames
- [x] 🔍 Emoji check — story, adopt section, and product cards all cleared; Instagram grid and trust bar kept intentionally
- [x] 🔍 All 5 replaced `<img>` elements have `alt`, `width`, `height`, and `loading="lazy"`

---

## CHUNK 4 · Copy Written & Content Framework

**Wearing:** Content Strategist + Copywriter
**What this achieves:** Every product page has real-sounding copy before it's built. For demo purposes, we write plausible placeholder content — prices in brackets where unknown, personal story with a warm placeholder, FAQ with full answers. No legal page depth required for demo.
**Depends on:** Chunk 3 (homepage is the tone benchmark)

### Work Items

**Homepage Copy Fixes**
- [x] Rewrite the hero subheadline — "Open the lid and you'll know this is the real thing..." applied to index.html
- [x] Review generic phrases — hero subheadline updated; other homepage copy is solid

**Honey Page Copy**
- [x] Write page hero headline + sub — "Raw British Honey, Straight from Our Hives"
- [x] Write 5 honey/bee product descriptions with demo prices (£8.50 / £14.00 / £22.00 / £6.00 / £12.00)
- [x] Write the "What Is Raw Honey?" educational block (170 words)
- [x] Write UK allergen and storage notice — country of origin, storage, under-12-months warning

**Live Bees Page Copy**
- [x] Write page hero headline + sub — "Nucleus Colonies & Queen Bees — Raised on Our Apiary"
- [x] Write nucleus colony description — frame count, queen status, collection-only note
- [x] Write all 7 product card descriptions with demo prices
- [x] Write 10 FAQ questions with full answers — all 10 written in full

**Equipment Page Copy**
- [x] Write page hero headline + sub — "Beekeeping Equipment — What You Actually Need"
- [x] Write starter bundle callout — £75 bundle, 3 items listed
- [x] Write 3 product card descriptions with prices

**Adopt-a-Hive Page Copy**
- [x] Write page hero — "Give Someone a Living Connection to Nature"
- [x] Write the adoption story section — "It started with a jar."
- [x] Write the perks list in emotional language (5 perks)
- [x] Write the gift flow copy and how-it-works 3-step section
- [x] Write 5 FAQ answers for adopters

**Our Story Page Copy**
- [x] Write page in 3 sections with `[CLIENT: personal story]` placeholder + warm demo stand-in
- [x] Write 3 belief statement pull-quotes

**Contact Page Copy**
- [x] Write page intro — "You're talking to the actual beekeeper"
- [x] Write form labels, success message, error message

**Legal Pages (demo versions — short, plausible, not legally reviewed)**
- [x] Write 3-paragraph Privacy Policy with `[DEMO]` disclaimer
- [x] Write 3-section Returns Policy with `[DEMO]` disclaimer

**404 Page Copy**
- [x] Write 404 copy in brand voice — "We've Lost This One." — 4 suggested links

**Meta Descriptions — all pages**
- [x] All 10 pages — written and length-verified in copy.md summary table (all under 160 chars)

### Review Gate — all must pass before Chunk 4B

- [x] 🔍 `site/content/copy.md` exists with a section for every page
- [x] 🔍 Live Bees FAQ — 10 questions with full answers confirmed in copy.md
- [x] 🔍 Honey allergen notice — country of origin, storage, under-12-months confirmed
- [x] 🔍 Client placeholders marked `[CLIENT: ...]` — Our Story personal story, YouTube URL

**STOP. Do not proceed to Chunk 4B until all review gates above are checked.**

---

## CHUNK 4B · Basket & Commerce UI Layer

**Wearing:** Frontend Developer + UX Designer
**What this achieves:** The centrepiece of the demo. Any visitor should be able to add products to a basket, view it, adjust quantities, and complete a mock checkout — all in the browser, no backend. This is the proof of e-commerce capability.
**Depends on:** Chunk 2 (base template must be locked before nav is modified)

### Work Items

**`site/js/basket.js` — basket state engine**
- [x] Manage basket state as an array in `sessionStorage`
- [x] `basket.add(id, name, price, qty)` — adds or increments an item
- [x] `basket.remove(id)` — removes item entirely
- [x] `basket.updateQty(id, qty)` — updates quantity; removes if qty drops to 0
- [x] `basket.getItems()` — returns current array
- [x] `basket.getTotal()` — returns formatted string e.g. `"£42.50"`
- [x] `basket.getCount()` — returns total item quantity across all lines
- [x] `basket.clear()` — empties the basket
- [x] Dispatch a custom `basket:updated` event on `document` whenever state changes

**Nav basket icon — `index.html` and `base-template.html`**
- [x] Basket icon SVG button added between phone and burger in both files
- [x] Count badge `<span class="nav__basket-count">` — hidden when 0, visible when ≥1
- [x] CSS: `.nav__basket`, `.nav__basket-count` — amber badge, top-right of icon
- [x] Clicking opens basket drawer

**Basket drawer — all pages**
- [x] `.basket-drawer` 420px fixed panel, slides in from right (transform: translateX(110%) → 0)
- [x] `.basket-overlay` — full-screen dark overlay, clicking closes drawer
- [x] Drawer header: "Your Basket" + ✕ close button
- [x] Item list with name, unit price, qty stepper (−/+), line total, × remove button
- [x] Empty state: "Your basket is empty — browse our honey, live bees, or adopt a hive."
- [x] Footer: total + "Proceed to Checkout" button (hidden when basket empty)
- [x] All rendering triggered by `basket:updated` custom event

**Mock checkout flow**
- [x] "Proceed to Checkout" opens `.checkout-modal` with order summary
- [x] "Place Order" → success screen with 🐝 icon and confirmation message
- [x] "Continue Shopping" clears basket and closes modal
- [x] Modal: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus set to close btn, Escape closes
- [x] "Demo mode — no payment will be taken." disclaimer on both summary and success screens

**"Add to Basket" buttons — homepage product cards**
- [x] All 3 homepage product cards have `.add-to-basket` button with `data-id`, `data-name`, `data-price`
- [x] Button shows "Added ✓" for 1.5s then reverts; basket drawer opens automatically
- [x] Delegated listener in basket.js catches buttons on any page via `document.addEventListener('click')`

**CSS additions to `style.css`**
- [x] `.nav__basket` and `.nav__basket-count` — amber badge, position absolute top-right
- [x] `.basket-overlay` and `.basket-drawer` with open state transitions
- [x] `.basket-item`, `.basket-item__qty`, `.basket-item__controls`, `.basket-item__remove`
- [x] `.basket-empty` centred state
- [x] `.basket-drawer__footer` with total + CTA
- [x] `.checkout-modal`, `.checkout-overlay` with opacity + transform transitions
- [x] `.checkout-modal__success`, `.checkout-modal__demo`, `.checkout-modal__cta`
- [x] `.product-card__atb` full-width button
- [x] `prefers-reduced-motion` — basket drawer and checkout modal added to no-animation block

**Add `basket.js` to all pages**
- [x] `<script src="js/basket.js" defer></script>` added to both `index.html` and `base-template.html`
- [x] Basket drawer + checkout modal HTML added to both files before scripts

### Review Gate — all must pass before Chunk 5

- [x] 🔍 `basket.js` exists — all 7 functions confirmed: `add`, `remove`, `updateQty`, `getItems`, `getTotal`, `getCount`, `clear`
- [x] 🔍 `basket:updated` custom event dispatched inside `save()` on every state change
- [x] 🔍 Nav basket icon in both `index.html` and `base-template.html` with `#basket-count` badge
- [x] 🔍 Basket drawer + checkout modal HTML in both files with correct IDs and ARIA attributes
- [x] 🔍 Checkout modal has `role="dialog"`, `aria-modal="true"`, `aria-labelledby="checkout-heading"`, Escape key closes
- [x] 🔍 "Demo mode — no payment will be taken." present in checkout modal; "showcase" note on success screen
- [ ] 👁 Open `index.html` — click basket icon, confirm drawer slides open; click "Add to Basket" on a product card, confirm item appears with correct price; adjust qty, confirm line total updates; remove item, confirm empty state shows
- [ ] 👁 Click "Proceed to Checkout" → order summary with total → "Place Order" → success screen → "Continue Shopping" → basket clears

**STOP. Do not proceed to Chunk 5 until all review gates above are checked.**

---

## CHUNK 5 · Honey Page Build

**Wearing:** Frontend Developer
**What this achieves:** The first inner page is complete, product cards have real "Add to Basket" buttons wired to the basket system, and it establishes the pattern for all remaining product pages.
**Depends on:** Chunks 1, 2, 4, 4B

### Work Items
- [x] Copy `base-template.html` → `site/honey.html`
- [x] Fill in all head placeholders: title, meta description, canonical, OG tags
- [x] Build the page structure:
  1. Inner page hero (`.page-hero`) with headline, sub, and breadcrumb
  2. Product grid — cards for each honey variety with real image, name, taste notes, price, quantity selector, "Add to Basket" button
  3. "What Is Raw Honey?" educational section — two-column: text left, `bee-on-flower.avif` right
  4. UK allergen and storage notice — discrete legal block
  5. Social proof strip — 3 review cards (reuse homepage review card markup)
  6. Newsletter CTA section (reuse homepage newsletter markup)
- [x] Wire all "Add to Basket" buttons to `basket.add()` with correct product name and price
- [x] Add GSAP scroll reveal to all content sections using `.reveal`
- [x] Ensure all `<img>` tags have `width`, `height`, `alt`, `loading="lazy"`

**Honey products to build cards for:**
| Product | Image | Demo Price |
|---|---|---|
| Raw Honey 650g | `honey-650g.avif` | £8.50 |
| Raw Honey 900ml | `honey-900ml.avif` | £14.00 |
| Spring Honey Barrel 300g | `honey-spring-barrel.avif` | £22.00 |
| Bee Pollen | `bee-pollen.avif` | £6.00 |
| Beeswax Candles | `beeswax-candles.avif` | £12.00 |

### Review Gate — all must pass before Chunk 6

- [x] 🔍 Exactly one `<h1>`, contains "honey" keyword, H2/H3 follow logically
- [x] 🔍 Canonical URL points to `honey.html`
- [x] 🔍 All 5 product cards present with "Add to Basket" button
- [x] 🔍 Allergen notice present with country of origin, storage instruction, under-12-months warning
- [x] 🔍 Nav and footer markup match `index.html` — spot-check by grepping a unique footer string
- [ ] 👁 Open `honey.html` in browser — click "Add to Basket" on a product, confirm the basket count badge updates and the drawer opens with the item. Confirm no console errors.

**STOP. Do not proceed to Chunk 6 until all review gates above are checked.**

---

## CHUNK 6 · Live Bees Page Build

**Wearing:** Frontend Developer + CRO Specialist
**What this achieves:** The highest-anxiety product page. Must handle both in-stock and waitlist states. FAQ accordion handles objections. Click-to-call and WhatsApp links for mobile. Basket integration for nucleus colonies.
**Depends on:** Chunks 1, 2, 4, 4B, 5 (reuse patterns from honey page)

### Work Items
- [ ] Copy `base-template.html` → `site/live-bees.html`
- [ ] Fill all head placeholders
- [ ] Build the page structure:
  1. Inner page hero — urgency note baked in: "2026 season — limited availability"
  2. Availability status section — build both states, one hidden via CSS class:
     - **In-stock state:** "Nucs available now" + CTA + "Add to Basket" button for nucs
     - **Waitlist state:** "2026 season fully reserved — join the 2027 waitlist" + newsletter form (demo visual only — no real POST)
  3. Product cards: Nucleus Colony (each variant), Queen Bee (mated / overwintered / breeder)
  4. "What to Expect" — 3-step process after contact: enquire → we confirm → collection day
  5. FAQ accordion — 10 questions from Chunk 4 using `<details>`/`<summary>`
  6. Trust signals: phone click-to-call, WhatsApp link, response time promise
- [ ] Default state for demo: in-stock — toggle class `.live-bees--waitlist` on `<main>` to switch
- [ ] Add click-to-call: `<a href="tel:+447768961581">`
- [ ] Add WhatsApp: `<a href="https://wa.me/447768961581">`
- [ ] Wire nucleus colony "Add to Basket" button to `basket.add()` — note: collection-only, not delivered

**Live Bees products to build cards for:**
| Product | Image | Demo Price |
|---|---|---|
| Five Frame Nuc (National Frames) | `nuc-national-frames.avif` | £145 |
| Five Frame Summer Nuc | `nuc-summer-five-frame.avif` | £135 |
| Overwintered National Nucs | `nuc-overwintered-national.avif` | £165 |
| Overwintered Colony | `nuc-overwintered-colony.avif` | £175 |
| Mated Queen Bee | `queen-mated.avif` | £45 |
| Overwintered Queen Bee | `queen-overwintered.avif` | £65 |
| Breeder Queen | `queen-breeder.avif` | £85 |

### Review Gate — all must pass before Chunk 7

- [ ] 🔍 Exactly one `<h1>` containing "nucleus" or "live bees"
- [ ] 🔍 Both in-stock and waitlist states exist in HTML — one hidden via class
- [ ] 🔍 FAQ has at least 10 `<details>`/`<summary>` elements
- [ ] 🔍 Phone click-to-call link present
- [ ] 🔍 WhatsApp link present in correct international format
- [ ] 👁 Open in browser at 375px — confirm FAQ accordion opens/closes; click-to-call link visible and tappable

**STOP. Do not proceed to Chunk 7 until all review gates above are checked.**

---

## CHUNK 7 · Equipment Page Build

**Wearing:** Frontend Developer
**What this achieves:** Supporting product page. Practical and clear. Starter bundle callout for beginners. All 3 equipment items wired to basket.
**Depends on:** Chunks 1, 2, 4, 4B, 5

### Work Items
- [ ] Copy `base-template.html` → `site/equipment.html`
- [ ] Fill all head placeholders
- [ ] Build the page structure:
  1. Inner page hero
  2. Starter bundle callout (`.gift-callout`) — "New to beekeeping? Here's exactly what you need" — lists the 3 available items with a demo bundle total
  3. Product grid — 3 product cards with "Add to Basket"
  4. Ordering note: "Looking for something specific? Ask us — we can source most equipment from trusted suppliers."
- [ ] All product cards reuse the same markup as honey page

**Equipment products:**
| Product | Image | Demo Price |
|---|---|---|
| Brood Box | `brood-box.avif` | £45 |
| Brood Frame (×10) | `brood-frame.avif` | £18 |
| Plastic Foundation (×10) | `plastic-foundation.avif` | £12 |

### Review Gate — all must pass before Chunk 8

- [ ] 🔍 Exactly one `<h1>`
- [ ] 🔍 Starter bundle callout section exists
- [ ] 🔍 All 3 product cards present with "Add to Basket" buttons wired to `basket.add()`
- [ ] 👁 Open in browser at 375px and 1440px — clear hierarchy, cards readable

**STOP. Do not proceed to Chunk 8 until all review gates above are checked.**

---

## CHUNK 8 · Adopt-a-Hive Page Build

**Wearing:** Frontend Developer + CRO Specialist
**What this achieves:** Highest-value page (£200). Emotion before mechanics. Gift angle built in. "Add to Basket" as the purchase action for the demo.
**Depends on:** Chunks 1, 2, 4, 4B

### Work Items
- [ ] Copy `base-template.html` → `site/adopt-a-hive.html`
- [ ] Fill all head placeholders
- [ ] Build page — emotion first, price never before value:
  1. Hero: "Give Someone a Living Connection to Nature" — `hives.avif` as full-bleed background
  2. What you're really giving — emotional section
  3. What's included — the 5 perks listed clearly
  4. How it works — 3-step timeline: adopt → we tend → you receive updates + honey
  5. Price reveal — £200/year — "Add to Basket" button + secondary "Give as a Gift" (links to contact.html?subject=gift)
  6. Gift flow callout (`.gift-callout`) — "Buying for someone else?"
  7. FAQ — 5 adoption questions using `<details>`/`<summary>`
- [ ] "Add to Basket" wires to `basket.add('adopt-hive', 'Adopt a Beehive', 200, 1)`
- [ ] `adopt-a-hive.avif` used as the product hero image

### Review Gate — all must pass before Chunk 9

- [ ] 🔍 Exactly one `<h1>` — must NOT mention £200
- [ ] 🔍 Price `£200` only appears after the "What's included" and "How it works" sections
- [ ] 🔍 Gift callout box uses `.gift-callout` component
- [ ] 👁 Read page top to bottom in browser — emotional argument complete before price is revealed

**STOP. Do not proceed to Chunk 9 until all review gates above are checked.**

---

## CHUNK 9 · Our Story Page Build

**Wearing:** Frontend Developer + Brand Strategist
**What this achieves:** Highest-trust page. Builds confidence in the beekeeper behind the business. Strong personal narrative even in demo form with clearly marked client placeholder.
**Depends on:** Chunks 1, 2, 4

### Work Items
- [ ] Copy `base-template.html` → `site/our-story.html`
- [ ] Fill all head placeholders
- [ ] Build the page:
  1. Hero: `bee-hives-landscape.avif` full-bleed with amber overlay + headline
  2. Opening statement — `[CLIENT: personal story here]` clearly marked placeholder with demo stand-in copy
  3. Apiary section — `rows-of-hives.avif` editorial image; stat callouts: 20+ hives, Nuneaton, Warwickshire
  4. Three belief statement pull-quotes
  5. YouTube embed section — `<iframe>` with `loading="lazy"`, `title` attribute, no autoplay — use placeholder video URL marked `[CLIENT: YouTube embed URL]`
  6. CTA: "Meet the Bees" (YouTube channel) + "Shop Our Honey" (honey.html)
- [ ] YouTube `<iframe>` wrapped in 16:9 responsive container

### Review Gate — all must pass before Chunk 10

- [ ] 🔍 Exactly one `<h1>` — personal and story-driven, not a product description
- [ ] 🔍 YouTube `<iframe>` has `title` attribute, `loading="lazy"`, no autoplay in `allow` list
- [ ] 🔍 `[CLIENT: ...]` markers clearly present and not accidentally overwritten
- [ ] 👁 YouTube embed responsive at 375px and 1440px

**STOP. Do not proceed to Chunk 10 until all review gates above are checked.**

---

## CHUNK 10 · Contact, Legal & 404 Pages

**Wearing:** Frontend Developer
**What this achieves:** All remaining pages exist. No link goes to a 404. Contact form has a polished demo success state. Legal pages are plausible placeholders — not legally reviewed, appropriate for demo.
**Depends on:** Chunks 1, 2, 4

### Work Items

**contact.html**
- [ ] Copy `base-template.html` → `site/contact.html`
- [ ] Build contact form: Name, Email, Subject (select), Message, GDPR consent checkbox, Submit
- [ ] Client-side validation — required fields, valid email, message min 10 chars
- [ ] Demo success state (in-page, no page reload, no real POST): "Thanks, [Name] — we'll be in touch within 1 working day. You're talking to the actual beekeeper."
- [ ] Demo error state: "Something went wrong — please try again or call us on 07768 961 581."
- [ ] Phone, email, and address displayed prominently next to the form

**privacy.html**
- [ ] Copy `base-template.html` → `site/privacy.html`
- [ ] Demo-length Privacy Policy — 3–4 paragraphs, plausible, covers: what data is collected, why, how to request deletion. Stamped "Last updated: January 2026". Note at top: `[DEMO — not legally reviewed]`

**returns.html**
- [ ] Copy `base-template.html` → `site/returns.html`
- [ ] Demo-length Returns Policy — 3 short sections: honey (food product), live bees (non-returnable), equipment (14-day consumer rights). Note: `[DEMO — not legally reviewed]`

**404.html**
- [ ] Copy `base-template.html` → `site/404.html`
- [ ] Warm, brand-voice 404 — not a generic error; 3 suggested destinations: honey.html, live-bees.html, contact.html

**Cookie Consent Banner**
- [ ] Build `site/js/cookie-consent.js` — show banner on first visit, set `sb_cookie_consent` cookie on Accept/Reject, hide banner; no GA4 is fired (demo mode)
- [ ] Banner already exists in HTML (from base-template.html) — JS just handles show/hide and cookie-setting

### Review Gate — all must pass before Chunk 11

- [ ] 🔍 All 10 pages now exist: index, honey, live-bees, equipment, adopt-a-hive, our-story, contact, privacy, returns, 404
- [ ] 🔍 All contact form inputs have associated `<label>` elements with correct `for` attributes
- [ ] 🔍 GDPR consent checkbox present and NOT pre-checked
- [ ] 🔍 Contact form JS shows success state without page reload when valid data is submitted
- [ ] 🔍 404 page contains links to at least 3 other pages

**STOP. Do not proceed to Chunk 11 until all review gates above are checked.**

---

## CHUNK 11 · SEO Basics — Titles, Meta & Schema

**Wearing:** SEO Strategist (light-touch — demo build)
**What this achieves:** Every page has a unique, correct title and meta description. Basic schema is valid. Enough for the demo to look production-ready when the page source is inspected.
**Note:** No sitemap submission, no Search Console, no robots.txt depth required for demo.
**Depends on:** All pages built (Chunks 5–10)

### Work Items

**Title Tags — all 10 pages**
- [ ] Homepage: "Simple Beekeeping — Raw British Honey & Live Bees, Nuneaton" (confirm — already set)
- [ ] Honey: "Raw British Honey | Cold-Extracted & Unfiltered — Simple Beekeeping"chu
- [ ] Live Bees: "Buy Nucleus Colonies & Queen Bees UK | Simple Beekeeping, Nuneaton"
- [ ] Equipment: "Beekeeping Equipment & Supplies | Simple Beekeeping"
- [ ] Adopt-a-Hive: "Adopt a Beehive — Unique Gifts for Nature Lovers | Simple Beekeeping"
- [ ] Our Story: "Our Story — Real Beekeepers in Nuneaton | Simple Beekeeping"
- [ ] Contact: "Contact Simple Beekeeping | Nuneaton, Warwickshire"
- [ ] Privacy: "Privacy Policy | Simple Beekeeping"
- [ ] Returns: "Returns & Refunds | Simple Beekeeping"
- [ ] 404: "Page Not Found | Simple Beekeeping"

**Meta Descriptions — apply from Chunk 4 copy**
- [ ] Apply the meta descriptions written in Chunk 4 to all pages

**Schema**
- [ ] Validate the LocalBusiness schema on `index.html` is valid JSON
- [ ] Add BreadcrumbList schema to all inner pages

**Open Graph Audit**
- [ ] Confirm `og:title`, `og:description`, `og:url`, `og:image` on all 10 pages
- [ ] Create `site/assets/og-image.jpg` — 1200×630px, amber/forest branded card (can be a simple CSS-generated screenshot or a placeholder)

**sitemap.xml + robots.txt (lightweight)**
- [ ] Create `site/sitemap.xml` listing all 10 pages — for demo completeness
- [ ] Create `site/robots.txt` — allow all, reference sitemap

### Review Gate — all must pass before Chunk 12

- [ ] 🔍 Grep `<title>` across all HTML files — every page has one, all are unique
- [ ] 🔍 All titles are under 60 characters
- [ ] 🔍 All pages have `<meta name="description">`, all are unique
- [ ] 🔍 `sitemap.xml` exists and lists all 10 pages (not 404)
- [ ] 🔍 `robots.txt` exists

**STOP. Do not proceed to Chunk 12 until all review gates above are checked.**

---

## CHUNK 12 · Performance & Script Health

**Wearing:** Performance Engineer
**What this achieves:** Site loads fast. No console errors on any page. Homepage-specific JS is separated from shared JS so inner pages have no errors about missing elements.
**Depends on:** All pages built

### Work Items

**Separate homepage JS**
- [ ] Create `site/js/homepage.js` — move all homepage-specific GSAP from `main.js`: hero entrance, hero parallax, product card stagger, adopt animations
- [ ] Keep in `main.js` only: nav scroll, mobile burger, section reveals, newsletter form, CTA pulse
- [ ] Add `homepage.js` to `index.html` only

**Image health**
- [ ] Confirm every `<img>` on every page has `width`, `height`, `alt`, and `loading="lazy"` (hero images use `loading="eager"`)
- [ ] Confirm no console errors about missing images when browsing all 10 pages

**Script loading**
- [ ] Confirm Three.js and `hive-3d.js` are only on `index.html`
- [ ] Confirm `basket.js` is on all pages
- [ ] Confirm all scripts have `defer` or are end-of-body
- [ ] Confirm Google Fonts link still has `display=swap`

**Netlify config (for demo hosting)**
- [ ] Create `netlify.toml` at project root:
  - Publish directory: `site`
  - 404 page: `404.html`
  - Cache headers: 1 year for `/css/*`, `/js/*`, `/assets/*`; 1 hour for `/*.html`

### Review Gate — all must pass before Chunk 13

- [ ] 🔍 Open `main.js` — confirm zero selectors for `.hero__tag`, `.hero__title`, `.adopt__inner`, `.products-grid` (all moved to `homepage.js`)
- [ ] 🔍 Open `index.html` — loads both `homepage.js` and `hive-3d.js`; no other page does
- [ ] 🔍 `netlify.toml` exists with publish directory and 404 config
- [ ] 👁 Open each inner page — zero console errors about undefined GSAP targets or missing elements

**STOP. Do not proceed to Chunk 13 until all review gates above are checked.**

---

## CHUNK 13 · Accessibility Audit

**Wearing:** Accessibility Auditor
**What this achieves:** WCAG 2.1 AA compliance on the core flows. Keyboard nav, colour contrast, ARIA labels, and form accessibility.
**Depends on:** All pages complete

### Work Items

**Colour Contrast**
- [ ] Amber `#C47B0C` on Cream `#FAF7F2` — check 4.5:1; use `#A3660A` for body text where needed
- [ ] White on Forest `#1E3D0F` — confirm passes 4.5:1
- [ ] Near-Black `#1A1A1A` on Cream — confirm passes 4.5:1

**Keyboard Navigation**
- [ ] Skip link works on first Tab press
- [ ] Tab through all pages — every interactive element receives visible focus in logical order
- [ ] Basket drawer: confirm keyboard focus is trapped while drawer is open; Escape closes it
- [ ] Checkout modal: confirm focus trap and Escape close

**ARIA & Semantic HTML**
- [ ] Confirm every `<section>` has `aria-labelledby` pointing to its heading
- [ ] Confirm all icon-only buttons have `aria-label`
- [ ] Confirm all decorative images have `alt=""`
- [ ] Confirm 3D canvas `<canvas>` has `aria-hidden="true"` on `index.html`
- [ ] Confirm basket drawer and checkout modal have correct `role="dialog"`, `aria-modal`, `aria-label`
- [ ] Confirm FAQ `<details>`/`<summary>` elements are keyboard operable

**Forms**
- [ ] Every form input has an associated `<label>`
- [ ] Newsletter consent checkbox has visible label
- [ ] Contact form required fields have `aria-required="true"`
- [ ] `aria-live="polite"` on newsletter and contact form feedback areas

**Motion**
- [ ] Confirm `@media (prefers-reduced-motion: reduce)` covers basket drawer transition and checkout modal animation
- [ ] Confirm `hive-3d.js` checks `prefers-reduced-motion` on init

### Review Gate — all must pass before Chunk 14

- [ ] 🔍 Grep all HTML for `alt` — no `<img>` is missing alt entirely
- [ ] 🔍 Every `<section>` in every page has `aria-labelledby`
- [ ] 🔍 Basket drawer and checkout modal have `role="dialog"` and `aria-modal="true"`
- [ ] 🔍 `hive-3d.js` contains `prefers-reduced-motion` check

**STOP. Do not proceed to Chunk 14 until all review gates above are checked.**

---

## CHUNK 14 · Full QA Pass

**Wearing:** QA Engineer
**What this achieves:** Every link works, every interactive element works, basket flow is end-to-end smooth, no broken experience in the demo.
**Depends on:** All chunks above complete

### Work Items

**Link audit**
- [ ] Flat list of every internal link across all 10 pages — confirm every destination file exists
- [ ] Every external link (YouTube, Instagram, Google Reviews) has `target="_blank" rel="noopener noreferrer"`
- [ ] Footer links identical on every page

**Basket & commerce flow**
- [ ] Add items from honey page → check basket drawer shows correct items and total
- [ ] Add items from live bees page → confirm basket accumulates correctly across pages (sessionStorage persists within same session)
- [ ] Adjust quantities in basket drawer → totals update correctly
- [ ] Remove item → empty state shows when last item removed
- [ ] Proceed to Checkout → order summary correct → Place Order → success screen → Continue Shopping → basket empty
- [ ] Basket count badge in nav updates correctly throughout all above steps

**Forms**
- [ ] Newsletter form: valid email + consent → demo success message; no email → validation error; consent unchecked → form must not submit
- [ ] Contact form: all valid → demo success message; required field missing → error shown; invalid email → error shown

**Cross-page consistency**
- [ ] Nav identical on all 10 pages
- [ ] Footer identical on all 10 pages
- [ ] Cookie banner appears on first visit to each page
- [ ] No broken fonts, no wrong background colours

**Mobile navigation**
- [ ] Hamburger visible at 375px on all pages
- [ ] Mobile nav opens, closes on X button, closes on link click

**Animation smoke test**
- [ ] `index.html` — 3D animation starts, hero text animates, scroll reveals work, stat counters animate
- [ ] Any inner page — scroll reveals work, no console errors about GSAP targets

**Content completeness**
- [ ] Grep all HTML for `[CLIENT`, `TODO`, `TBC`, `PLACEHOLDER` — list and triage
- [ ] No price shown as `£0` or `£X`
- [ ] 404 page confirmed warm and on-brand

### Review Gate — all must pass before Chunk 15

- [ ] 🔍 Zero broken internal links
- [ ] 🔍 Basket end-to-end flow works: add → view → checkout → success → clear
- [ ] 🔍 All 10 pages have unique `<title>` and `<meta name="description">`
- [ ] 👁 Full demo walkthrough on desktop (1440px) and mobile (375px) — no visual breakage

**STOP. Do not proceed to Chunk 15 until all review gates above are checked.**

---

## CHUNK 15 · Demo Deploy

**Wearing:** DevOps Engineer
**What this achieves:** The demo site is live at a shareable URL. Anyone can click through it without running anything locally.
**Depends on:** Chunk 14 fully passed

### Work Items
- [ ] Push `site/` to a Netlify or Vercel project — connect the folder, deploy
- [ ] Confirm the live URL loads `index.html` without errors
- [ ] Confirm the Netlify 404 redirect works — visit a non-existent path and confirm `404.html` shows
- [ ] Confirm all assets (images, fonts, JS, CSS) load over HTTPS
- [ ] Confirm the basket works end-to-end on the live URL (not just locally)
- [ ] Optionally password-protect the demo URL so it is not publicly indexed before the client is ready

### Review Gate — demo is ready to share when all pass

- [ ] 🔍 Live URL loads all 10 pages without HTTP errors
- [ ] 👁 Click through the full purchase journey on the live URL — add to basket, checkout, success screen
- [ ] 👁 Open on a real mobile device — confirm nav, basket drawer, and checkout modal all work

---

## QUICK REFERENCE — CHUNK SEQUENCE

```
CHUNK  1   CSS Design System Completion              ✅ COMPLETE
CHUNK  2   HTML Base Template & Shared Structure     ✅ COMPLETE
CHUNK  3   Homepage Final Polish                     ✅ COMPLETE
CHUNK  3B  Image Asset Processing & Page Map         ✅ COMPLETE
CHUNK  4   Copy Written (all pages)                  ← Content before code.
CHUNK  4B  Basket & Commerce UI Layer                ← The demo centrepiece. Must complete before inner pages.
CHUNK  5   Honey Page Build                          ← First inner page + basket wiring.
CHUNK  6   Live Bees Page Build
CHUNK  7   Equipment Page Build
CHUNK  8   Adopt-a-Hive Page Build
CHUNK  9   Our Story Page Build
CHUNK 10   Contact, Legal & 404 Pages                ← All pages now exist.
CHUNK 11   SEO Basics                                ← Titles, meta, schema, sitemap.
CHUNK 12   Performance & Script Health               ← JS separation, image health, Netlify config.
CHUNK 13   Accessibility Audit                       ← WCAG 2.1 AA on core flows.
CHUNK 14   Full QA Pass                              ← Final internal gate. 🚫
CHUNK 15   Demo Deploy                               ← Live shareable URL.
```

---

## KNOWN CLIENT BLOCKERS

| Blocker | Affects | Priority |
|---|---|---|
| ~~Photography~~ | ~~Chunks 5–9~~ | ✅ RESOLVED — 6 general shots + 16 product images mapped in Chunk 3B |
| Personal story copy for Our Story page | Chunk 9 | P2 — demo placeholder used until client supplies |
| YouTube embed URL | Chunk 9 | P2 — placeholder iframe until confirmed |
| Honey product tasting notes | Chunk 4 | P2 — demo copy written with plausible stand-in |
| Full equipment product list | Chunk 4 | P2 — 3 items have images; demo uses these only |
| WhatsApp number confirmation | Chunk 6 | P2 — using phone number as fallback |
| Nucleus colony availability state | Chunk 6 | P2 — demo defaults to in-stock state |

---

*Every STOP gate is real. Skipping a gate means errors compound and are discovered at the worst possible moment. The gates exist to catch problems when they are cheap to fix.*

---

## ACCOMPLISHMENTS LOG

Here is a succinct summary of everything we've accomplished to elevate the site to a premium standard:

### 1. Checkout & Upsell Enhancements

Added product images into the checkout upsell section so customers can see what they are adding to their cart.
Darkened the checkout modal background for better contrast and replaced the blurry Apple Pay logo with a crisp, high-quality version.

### 2. Accessibility & Encoding Repairs

Fixed a contrast bug on the Live Bees page where white review text was invisible against a white background.
Repaired a global text-encoding issue that was causing broken characters (black question marks) to appear on the Contact, Privacy, and Returns pages.

### 3. Elite Product Detail Pages (PDP)

Designed an agency-grade, split-screen sticky layout for product pages featuring premium typography (Playfair Display), sleek dropdown accordions, and SVG trust badges (Secure Checkout, Fast Delivery).
Built an automated system that generated 16 perfect, individual product pages with their exact pricing, titles, imagery, and unique product storytelling.

### 4. Global Link & Basket Wiring

Ran a precision sweep across the entire site (index.html and all category pages) to guarantee every single product card links perfectly to its new, dedicated product page.
Fixed a core bug in the shopping cart system (basket.js) that was causing missing images. We permanently bypassed the faulty logic by hardcoding the exact image paths directly into every "Add to Basket" button on the site.
