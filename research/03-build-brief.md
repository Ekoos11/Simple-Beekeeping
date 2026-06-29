# Phase 3: Website Build Brief — Simple Beekeeping

**Date:** 2026-06-28
**Positioning:** Premium Artisan Farm-Direct Beekeeping — Nuneaton, UK
**Target audience:** Aspiring beekeepers, raw honey buyers, gift-givers, existing beekeepers seeking live bees

---

## Positioning Statement

> "Simple Beekeeping is England's most personal beekeeper — raw honey and live bees, raised with care on our Nuneaton farm. No middlemen. No compromise. Just bees."

---

## Design Direction

### Color Palette

| Role | Hex | Name | Usage |
|------|-----|------|-------|
| Primary | `#C47B0C` | Amber Honey | Headlines, CTAs, accents |
| Secondary | `#1E3D0F` | Deep Forest | Nav, footers, contrast sections |
| Accent | `#F0C060` | Golden Light | Hover states, highlights |
| Background | `#FAF7F2` | Beeswax Cream | Page background |
| Dark Section | `#0F1F08` | Deep Night | Dark alternating sections |
| Text | `#1A1A1A` | Near-Black | Body copy |
| Muted | `#6B6B5A` | Warm Grey | Secondary text, captions |
| White | `#FFFFFF` | Pure White | Text on dark sections |

**Rationale:** Gwenyn Gruffydd (top competitor) uses green + gold and leads the market. Simple Beekeeping should use AMBER (their actual product) as primary, with green as secondary — differentiating while staying thematically authentic.

### Typography

- **Headings:** Playfair Display (serif) — premium, artisan, editorial. Justifies higher price points.
- **Body:** Inter (sans-serif) — clean, modern, highly readable on mobile.
- **Accent/Labels:** Inter 700, uppercase, wide tracking — for product badges, section labels.

**Load via Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Photography Style Guide
- Real bees on comb — macro shots preferred
- Golden-hour outdoor light — never studio white
- Hands holding honey jars or frames — personal, human
- NO stock photos. Use YouTube channel stills if needed.
- Image treatment: warm temperature (+10), slight saturation boost

### Animation Recommendations
- **Hero:** Text fades up on load (GSAP from Y:40px, opacity 0 → 1)
- **Section entries:** Every section slides in from bottom on scroll (ScrollTrigger)
- **Product cards:** Lift + amber glow on hover (`transform: translateY(-6px)`, `box-shadow`)
- **Nav:** Shrinks on scroll (changes from transparent to opaque forest green)
- **Honey jar:** Parallax drift — slower scroll than page on hero image
- **CTA buttons:** Subtle pulse animation on idle to draw attention
- **Number counters:** Animate up when stats section enters viewport

### What to AVOID
- ❌ Blue color palette (Beekeeping Supplies UK owns that space — no differentiation)
- ❌ Flat product-grid-first homepage (Maisemore's weakness)
- ❌ Generic stock photography
- ❌ "SHOP NOW" as the only CTA (too transactional — needs warmth)
- ❌ White/clinical design (this is a farm, not a pharmacy)
- ❌ Hotmail email visible anywhere

---

## Site Architecture

### Pages to Build

| Page | URL | Purpose |
|------|-----|---------|
| Homepage | `/` | Brand story, hero product, trust signals, CTA |
| Raw Honey | `/honey` | Full honey range — product focus with storytelling |
| Live Bees | `/live-bees` | Nucs + queens — seasonal availability, expert guidance |
| Equipment | `/equipment` | Frames, boxes, foundation — practical tools |
| Adopt a Hive | `/adopt-a-hive` | Unique product page — gift/experiential angle |
| Our Story | `/our-story` | Farm, beekeeper profile, values — trust builder |
| Contact | `/contact` | Professional form + map + email (NOT klaudiao95) |

### Navigation Structure
```
[Logo]  Honey  Live Bees  Equipment  Adopt a Hive  Our Story  [Contact CTA button]
```

Mobile: Hamburger → full-screen overlay menu with amber accent

### Content Hierarchy Per Page

**Homepage:**
1. Hero — headline + subheadline + primary CTA + hero image
2. Trust bar — 3 stats (e.g., "Own hives", "Raw unfiltered", "Nuneaton farm")
3. Featured products — Honey, Live Bees, Adopt a Hive (3 cards)
4. Story section — "Real beekeepers. Real honey." with farm photo
5. How it works — 3 steps (Order → We harvest → You receive)
6. Social proof — Instagram feed embed + YouTube preview
7. Newsletter/contact CTA — email capture

### CTA Strategy Per Page

| Page | Primary CTA | Secondary CTA |
|------|------------|--------------|
| Homepage | "Shop Our Honey" | "Adopt a Beehive" |
| Raw Honey | "Add to Basket" | "Learn How We Extract" |
| Live Bees | "Check Availability" | "Ask a Question" |
| Equipment | "Add to Basket" | "Bundle & Save" |
| Adopt a Hive | "Adopt Now — £200" | "Give as a Gift" |
| Our Story | "Meet the Bees" (→ YouTube) | "Shop Now" |
| Contact | "Send Message" | "Call Us" |

---

## Content Framework

### Homepage Headline Options (3)

**Option A — Benefit-led:**
> "Raw British Honey, Straight From Our Hives"
> *Subheadline: Farm-direct from our Nuneaton apiary. Cold-extracted, unfiltered, untouched.*

**Option B — Identity-led:**
> "We Don't Just Sell Honey. We Keep the Bees."
> *Subheadline: Everything in our shop comes from our own hives — or our hands.*

**Option C — Accessibility-led (closest to their current message):**
> "Beekeeping Shouldn't Be Complicated — Or Expensive"
> *Subheadline: Raw honey, live nucleus colonies, and everything you need to start keeping bees.*

**Recommendation: Option B.** It immediately differentiates from resellers and creates curiosity. The subheadline handles the "what" so the headline can handle the "who".

### Value Proposition Structure (Homepage)
```
[Icon] Farm-Direct Honey
Cold-extracted from our own hives in Nuneaton. 
No middlemen. Raw, unfiltered, unpasteurised.

[Icon] Live Bees & Queens
Nucleus colonies and mated queens, raised on our apiary. 
Seasonal availability — order early.

[Icon] Real Beekeepers
We don't resell. We keep 20+ hives ourselves. 
When you ask us a question, you're talking to the beekeeper.
```

### Section-by-Section Copy Direction

**Hero:**
- Headline: Option B (above)
- Subheadline: "Farm-direct from Nuneaton, Warwickshire. Raw honey, live bees, and beeswax products — made with care by people who actually keep bees."
- CTA: "Shop Our Honey →"

**Trust Bar (below hero):**
- "🐝 From Our Own Hives" | "🍯 Raw & Unfiltered" | "📍 Nuneaton, Warwickshire"

**Product Highlights:**
- Lead with honey (highest volume, lowest friction)
- Follow with Adopt-a-Hive (£200, viral/gift potential)
- Then live bees (higher value, seasonal)

**Story Section:**
- "We started Simple Beekeeping to make this hobby accessible to everyone..."
- Include: how long they've been keeping bees, number of hives, why they started
- Photo: beekeeper in suit at hive — real, not stock

**SEO Keyword Targets** (based on competitor analysis):
- "raw honey UK" (high volume)
- "nucleus colonies for sale UK" (commercial intent)
- "buy queen bees UK"
- "Langstroth nucleus UK"
- "adopt a beehive UK"
- "beekeeping supplies Nuneaton"
- "unfiltered honey UK"
- "cold extracted honey UK"

---

## Conversion Playbook

### Primary Conversion Goal
**Add to basket / Contact to purchase** — moving people from "browse" to "buy" despite current lack of full checkout.

### Lead Capture Strategy
- Email list via newsletter signup: "Get notified when new nucs are available" — this is GOLD because nucleus colonies sell out seasonally
- Exit intent: "Before you go — get 10% off your first honey order"
- Adopt-a-Hive enquiry form — creates lead even before purchase

### Social Proof Plan

| Social Proof Type | Where to Place | Source |
|------------------|----------------|--------|
| Google review stars + count | Hero section trust bar | Ask 10 customers to leave reviews ASAP |
| Instagram photo grid | Homepage bottom section | @simple_beekeeping_uk |
| YouTube video embed | Story section | @SimpleBeekeepingUK |
| "X satisfied customers" | Nav bar or trust bar | Estimate conservatively |
| "As featured in" | Footer | Get 1 local press mention |

### Trust Signal Checklist
- [ ] Professional email: hello@simplebeekeeping.co.uk (set up on existing domain)
- [ ] Phone number formatted properly (not just 07768...)
- [ ] Physical location shown on contact page (builds local trust)
- [ ] SSL certificate (https — already present)
- [ ] Clear returns/refund policy page
- [ ] Privacy policy page
- [ ] GDPR-compliant newsletter form

---

## Technical Notes for Build

- Platform: Static HTML (per skill spec) — recommend Netlify or Vercel for hosting
- No Shopify/WooCommerce in this build — use Snipcart or simple "enquire to buy" form for live bees/equipment; Stripe payment links for honey
- Analytics: Add Google Analytics 4 tag
- Schema: LocalBusiness + Product schema for all products
