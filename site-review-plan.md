# Simple Beekeeping — Agency Site Review & Action Plan
### $12K Premium Website Build · Full Team Playbook

> This is a living document. Every item must be assigned to a named person before work begins.
> Nothing moves to the next phase without the sign-off gate for the current phase being checked.
> Tick items off as completed. Flag blockers in red. Never skip a gate.

---

## PROJECT PHASE STRUCTURE

A $12K build runs in seven locked phases. Work in the next phase cannot begin until the current phase gate is signed off by both the Creative Director and the client Account Manager.

```
Phase 1 · Discovery & Scoping         → Gate: Signed SOW + Creative Brief
Phase 2 · Strategy & Architecture     → Gate: Approved Sitemap + Content Plan
Phase 3 · Design System & Wireframes  → Gate: Signed Wireframe Approval
Phase 4 · Visual Design               → Gate: Signed Mockup Approval (Desktop + Mobile)
Phase 5 · Build & Integration         → Gate: Internal QA Pass + Staging Deploy
Phase 6 · QA, UAT & Pre-Launch        → Gate: Client UAT Sign-Off
Phase 7 · Launch & Handover           → Gate: Go-Live Confirmation + Handover Session
```

Post-launch: 30-day bug-fix window included. Anything outside scope triggers a Change Request.

---

## TEAM STRUCTURE & OWNERSHIP

| Role | Phase Involvement | Primary Output |
|---|---|---|
| Account Manager | All phases | Client relationship, scope protection, CR management |
| Project Manager | All phases | Timeline, budget, internal coordination |
| Creative Director | 1, 2, 3, 4, 7 | Final creative sign-off on all visual decisions |
| Brand Strategist | 1, 2 | Brand brief, voice document, positioning |
| UX Designer | 2, 3 | User journeys, wireframes, prototype |
| UI / Visual Designer | 4 | Mockups, design system, component library |
| Motion Designer | 4, 5 | Animations, 3D assets, micro-interactions |
| Technical Lead | 2, 5 | Architecture, code review, performance standards |
| Frontend Developer | 5 | Build, responsive, JS, accessibility |
| DevOps Engineer | 5, 6, 7 | Hosting, CI/CD, domain, security headers |
| Content Strategist | 2, 3, 5 | Site copy, page strategy, SEO alignment |
| Copywriter | 4, 5 | All written content across all pages |
| SEO Strategist | 2, 6, 7 | Keyword map, schema, GSC, sitemap |
| CRO Specialist | 3, 6 | Funnel audit, analytics event map, recommendations |
| Photography Director | 2, 4 | Photo brief, asset specification, shoot coordination |
| Legal & Compliance | 6 | GDPR, cookie consent, food labelling law, T&Cs |
| QA Engineer | 6 | Test plan, bug logging, regression, device matrix |
| Accessibility Auditor | 6 | WCAG 2.1 AA audit report |

---

## CHANGE REQUEST PROTOCOL

Any item not in the original SOW must go through a Change Request before work begins.
- Client or team member identifies out-of-scope request
- Account Manager raises a CR form: description, estimated hours, cost, impact on timeline
- Client approves or declines in writing
- No work begins on a CR until written approval is received
- CRs are logged in the project tracker with date, status, and approval reference

---

---

## 1. ACCOUNT MANAGER

### How They Review
Never looks at the website itself first. Looks at the Statement of Work. Asks: is what we have built exactly what we agreed to build? Then acts as the client's translator — ensuring the client understands what they're seeing, why decisions were made, and what they need to provide. Protects both the client relationship and the agency's margin.

### Phase 1 — Discovery & Scoping
- [ ] Send the client a pre-kickoff questionnaire: target audience, competitors they admire, functionality requirements, content supply timeline, existing assets (logo, photos, copy), go-live date
- [ ] Run a 90-minute kickoff call: record it, circulate notes within 24 hours
- [ ] Write and send the Statement of Work (SOW): scope, deliverables, exclusions, timeline, payment schedule, change request process
- [ ] Obtain written SOW sign-off before any work begins
- [ ] Confirm all client-supplied assets are received or scheduled: photography, copy, product prices, logo files, brand guidelines
- [ ] Set up a shared project communication channel (email thread, Slack, or client portal) — all decisions documented in writing

### Ongoing — Scope Protection
- [ ] Log every client request that arrives outside the original SOW
- [ ] Issue a Change Request form for any out-of-scope item before discussing timeline or cost
- [ ] Send a weekly status email to the client: what was completed, what is in progress, what is blocked, what is needed from them
- [ ] Confirm client availability for sign-off gates at least one week in advance
- [ ] Never allow verbal approval to substitute for written sign-off at any gate

### Phase 7 — Handover & Retention
- [ ] Schedule a formal handover call: walk through the live site, hosting dashboard, analytics, and anything the client can update
- [ ] Deliver the handover pack: login credentials (securely), hosting details, DNS records, support contact, what is included in the 30-day window
- [ ] Send a satisfaction survey 7 days after launch
- [ ] Schedule a 60-day check-in call to present the first Analytics and Search Console data
- [ ] Identify any retainer or ongoing SEO/content opportunity and present it at the 60-day call

---

## 2. PROJECT MANAGER

### How They Review
Opens the task tracker, not the website. Asks: is every task assigned, estimated, and in the right phase? Are there any blockers that have been open for more than 24 hours without an escalation? Is the project on budget and on time?

### Phase 1 — Setup
- [ ] Create the project in the task tracker (Linear, Jira, or equivalent) with all phases as milestones
- [ ] Assign every task in this document to a named team member with an estimated hour count
- [ ] Set up time tracking — log hours against budget weekly to catch overruns early
- [ ] Create a risk register: identify the top 5 risks (client delays content, scope creep, 3D animation performance, email service not set up, photography not supplied) and the mitigation for each
- [ ] Confirm all team members are available for the required phases — flag any capacity conflicts before kickoff

### Ongoing — Coordination
- [ ] Run a weekly internal standup: blockers, progress, upcoming gates
- [ ] Maintain a client-supplied assets tracker: what has been requested, what has been received, what is overdue — escalate to Account Manager if anything is 5+ days overdue
- [ ] Track budget burn weekly: hours logged vs hours budgeted per role
- [ ] Ensure every phase gate sign-off is documented with a date and the name of who approved it
- [ ] Maintain a page completion tracker:

| Page | Status | Needs Content | Dev Complete | QA Pass | Client Approved |
|---|---|---|---|---|---|
| Homepage (index.html) | In Progress | Yes | No | No | No |
| Raw Honey (honey.html) | Not Started | Yes | No | No | No |
| Live Bees (live-bees.html) | Not Started | Yes | No | No | No |
| Equipment (equipment.html) | Not Started | Yes | No | No | No |
| Adopt a Hive (adopt-a-hive.html) | Not Started | Yes | No | No | No |
| Our Story (our-story.html) | Not Started | Yes | No | No | No |
| Contact (contact.html) | Not Started | No | No | No | No |
| Privacy Policy (privacy.html) | Not Started | No | No | No | No |
| Returns Policy (returns.html) | Not Started | No | No | No | No |
| 404 Error Page (404.html) | Not Started | No | No | No | No |

### Phase 6 & 7 — Pre-Launch & Launch
- [ ] Run the pre-launch checklist 48 hours before go-live and share results with Creative Director and Account Manager
- [ ] Confirm DNS TTL has been lowered to 300s at least 24 hours before launch (minimises propagation delay)
- [ ] Be available on launch day — have a rollback plan documented if something critical breaks
- [ ] Log go-live time and send a launch confirmation email to the client within one hour of going live

---

## 3. CREATIVE DIRECTOR

### How They Review
Never looks at individual elements. Steps back to full page view and asks one question: does this look like a £200–300 product, or does it look like it's from a market stall? Reviews every design output before it reaches the client. The final creative arbiter — nothing ships without their approval.

### Phase 1 — Standards Setting
- [ ] Define the creative benchmark before design begins: pull 3–5 reference sites that represent the quality level we're building toward — share with the full team
- [ ] Set the visual brief: mood board, lighting references for photography, texture and material language (beeswax, wood, natural light)
- [ ] Confirm the tone-of-voice brief is in writing and shared with every person writing copy on this project
- [ ] Brief the Motion Designer on the 3D animation: confirm the emotional goal (trust, wonder, craft) not just the technical spec

### Phase 4 — Design Review
- [ ] Review every mockup at 1440px and 375px before it goes to the client — reject anything that doesn't meet the benchmark
- [ ] Confirm the design system is complete before build starts: colours, type scale, spacing, component states, shadow/elevation system
- [ ] Review the 3D animation in-browser and confirm it integrates with the visual design — it should feel native, not embedded
- [ ] Check that the amber-to-forest gradient language is consistent across all sections and doesn't clash with the 3D canvas background
- [ ] Confirm photography selections are consistent in mood, lighting, and crop ratio before they go to development

### Phase 6 — Pre-Launch Review
- [ ] Do a full creative walkthrough of the live staging site — this is separate from QA; this is purely about quality
- [ ] Check every page at desktop and mobile in a real browser (not DevTools simulation)
- [ ] Confirm all placeholder content (emojis, dummy text) has been replaced
- [ ] Sign off the pre-launch visual quality review in writing before the QA Engineer begins their pass

---

## 4. BRAND STRATEGIST

### How They Review
Walks the site as a stranger who has never heard of Simple Beekeeping. Asks: Does this feel like a premium artisan brand or a hobbyist with a website? Checks whether the brand has a clear, differentiated voice, consistent visual language, and a story that makes someone feel something before they buy.

### Phase 1 — Deliverables
- [ ] Produce a Brand Brief document: positioning statement, target audience personas (3 minimum), brand personality (5 adjectives), what the brand is NOT, competitor positioning map
- [ ] Write the Tone of Voice Guide: 2 pages maximum — what we say, how we say it, 5 examples of on-brand copy, 5 examples of off-brand copy
- [ ] Deliver a tagline shortlist (5 options) for the Creative Director and client to approve

### Phase 2 — Site Audit Against Brand Brief
- [ ] Audit every headline — confirm each one leads with identity or emotion, never just product description
- [ ] Remove or rewrite any copy that could belong to any other honey brand in the UK
- [ ] Confirm the colour palette is applied consistently: amber primary, forest secondary — flag any reversals or unplanned combinations
- [ ] Audit tone of voice across all CTAs — "Shop Now" language must be replaced with warm, personal, direct language throughout
- [ ] Confirm the "Our Story" section leads with the beekeeper's personal motivation, not business facts

### Brand Book Delivery (Phase 7 Handover)
- [ ] Deliver a Brand Book PDF to the client: logo usage rules, colour codes, type usage, photography style guide, tone of voice summary, what the brand must never do
- [ ] Include a one-page "social media style card" the client can use to keep Instagram on-brand after launch

---

## 5. UX DESIGNER

### How They Review
Opens the site on desktop, tablet, and phone. Clicks every link. Reads the page top-to-bottom as a first-time visitor with zero context. Maps the user's emotional state at each scroll point and asks: do they have enough trust to take the next action before we ask them to?

### Phase 2 — User Research & Architecture
- [ ] Define the three primary user journeys: honey buyer, aspiring beekeeper, gift-giver — map each from landing to conversion
- [ ] Confirm the sitemap covers all user needs — flag any missing pages (e.g. a "Start Beekeeping" guide page would capture early-funnel beekeepers)
- [ ] Write a user flow diagram for the Adopt-a-Hive purchase: this is a high-value, emotionally driven purchase and needs a clear guided path
- [ ] Identify the three highest-anxiety moments in each user journey and ensure trust signals exist at every one

### Phase 3 — Wireframes
- [ ] Produce low-fidelity wireframes for all 10 pages (listed in PM tracker above) — wireframes must be signed off before visual design begins
- [ ] Include mobile wireframes for every page — mobile is the primary browsing device for this audience
- [ ] Wireframe the sticky mobile CTA behaviour: "Shop Honey" should appear after the user scrolls past the hero
- [ ] Wireframe the gift journey for Adopt-a-Hive: someone buying this as a gift needs clear "give as a gift" affordance with name/message options
- [ ] Wireframe the nucleus colony availability flow: seasonal product, so the page needs a waitlist/notify-me state as well as an in-stock state

### Phase 3 — Interaction & Usability
- [ ] Audit the hero information hierarchy: headline → sub → primary CTA scannable in under 3 seconds
- [ ] Check all CTA button contrast ratios meet WCAG AA minimum (4.5:1) — amber on cream may fail, flag to UI Designer
- [ ] Test the mobile hamburger menu — confirm tap targets are minimum 44×44px
- [ ] Identify every moment a user scrolls more than two screens without a CTA or trust signal appearing
- [ ] Confirm the newsletter form clearly states its value proposition before the input field
- [ ] Confirm all external links open in a new tab with appropriate rel="noopener" attributes
- [ ] Confirm the footer links to pages that exist — currently privacy.html and returns.html are linked but not built

---

## 6. UI / VISUAL DESIGNER

### How They Review
Takes screenshots of every section at 1440px, 1024px, and 375px. Looks purely at visual rhythm, spacing, type scale, and whether the page feels designed or assembled. Checks whether the 3D animation integrates visually or feels bolted on.

### Phase 4 — Design System (Must Complete Before Any Mockups)
- [ ] Create a Design System file in Figma containing:
  - Colour tokens (all 8 brand colours with HEX, RGB, and HSL values)
  - Typography scale (H1 through body, with size, weight, line-height, and letter-spacing for each)
  - Spacing scale (4px base unit — define all permitted spacing values: 4, 8, 12, 16, 24, 32, 48, 64, 96px)
  - Shadow/elevation system (3 levels: subtle, card, modal)
  - Border radius system (consistent radius tokens: 4px, 8px, 16px, full)
  - Button component states: default, hover, active, disabled, loading — for all button variants
  - Form component states: default, focus, error, success
  - Card component variants: product card, review card, how-step card
  - Icon set: SVG icons for all trust bar items, social links, navigation
- [ ] Get Creative Director sign-off on the Design System before producing any mockups

### Phase 4 — Mockup Production
- [ ] Produce desktop mockups (1440px) for all 10 pages
- [ ] Produce mobile mockups (375px) for all 10 pages
- [ ] Present mockups to client in a structured review session — do not send files cold
- [ ] Obtain written mockup approval for desktop AND mobile before handing to development
- [ ] Design the 404 error page — it should be on-brand and include navigation back to safety
- [ ] Design the favicon set: 16×16, 32×32, 180×180 (Apple Touch), 512×512 (Android)
- [ ] Design the Open Graph social preview image (1200×630px) — this is currently referenced in the meta tags but does not exist
- [ ] Design the cookie consent banner in brand colours — must not obscure primary content
- [ ] Design the form success and error states for the newsletter and contact forms
- [ ] Design the "out of stock / waitlist" state for the nucleus colony page

### Phase 4 — Visual Quality
- [ ] Set a formal type scale: H1/H2/H3 sizing steps must be harmonious (1.25 or 1.333 ratio)
- [ ] Confirm vertical section rhythm: no two adjacent sections share the same background colour without a visual break
- [ ] Ensure the 3D canvas amber glow transitions naturally into the hero section background — hard canvas edge must not be visible
- [ ] Create a hover state system document: every interactive element has a consistent, distinct hover treatment
- [ ] Confirm footer logo treatment matches the nav logo treatment in weight, size, and colour
- [ ] Replace all emoji placeholders with actual designed image slots — specify pixel dimensions for each

### Phase 7 — Handover
- [ ] Export and deliver the full asset package: all icons as SVG, all images as WebP + JPG fallback at 1× and 2×, all fonts confirmed as licensed
- [ ] Deliver the Figma Design System file to the client with view access
- [ ] Deliver an asset naming convention document so the client knows how to name and upload future images

---

## 7. MOTION DESIGNER

### How They Review
Plays the page with animation disabled, then with it enabled. Asks: does each animation serve the user's understanding of the brand, or is it decoration? Tests whether the 3D scene runs at 60fps on a mid-range device. Checks whether the scroll behaviour enhances the narrative or gets in the way.

### Phase 4 — Animation Design
- [ ] Define an animation language document: easing curves, duration palette (150ms / 300ms / 500ms / 800ms), purpose rules (what types of elements animate vs remain static)
- [ ] Design the 3D brood frame scene: confirm the queen's path, lighting setup, cell type distribution, and particle behaviour against the Creative Brief before building
- [ ] Define the scroll-camera narrative: what story does the user experience as they scroll? Map camera position to story beat, not just scroll percentage
- [ ] Design the reduced-motion fallback: a high-quality static image of the brood frame at its most cinematic moment, used when `prefers-reduced-motion` is set

### Phase 5 — Animation Build
- [ ] Implement the Three.js 3D brood frame scene — verify 60fps on desktop, acceptable (30fps+) on mid-range mobile
- [ ] Implement mouse/gyroscope tilt parallax — max ±12° Y, ±9° X, damping coefficient 0.05
- [ ] Implement scroll-driven camera push — camera eases from z=8.5 to z=4.7 and pans toward queen position
- [ ] Implement GSAP hero text entrance: headline, sub, and CTA each animate in sequence (stagger 0.15s, Y from 40px, opacity 0→1, duration 0.8s)
- [ ] Implement GSAP scroll reveal for all `.reveal` elements using ScrollTrigger
- [ ] Implement number counter animation for the stats section (20+ hives, 100% British, 0°C)
- [ ] Implement CTA button idle pulse: amber glow pulse every 4s on the primary CTA when no interaction has occurred for 3s
- [ ] Implement nav behaviour: transparent on hero → opaque forest green with shadow after 80px scroll
- [ ] Test all animations on: Chrome 120+, Firefox 120+, Safari 17+, Edge 120+, Samsung Internet 23+
- [ ] Test all animations on real devices: iPhone 14, Samsung Galaxy S22, iPad Air, mid-range Android (£200 price point)
- [ ] Implement the `prefers-reduced-motion` path: Three.js loop paused, GSAP animations skipped, static fallback image shown

---

## 8. TECHNICAL LEAD

### How They Review
Reviews the codebase before it goes to the Frontend Developer. Asks: is there a clear architecture, sensible file structure, no shared-mutable state, and no performance anti-patterns baked in from the start? Also reviews every PR before it merges.

### Phase 2 — Architecture Decisions
- [ ] Define the file and folder structure for the project — confirm with the team before any files are created
- [ ] Set up the Git repository with a branching strategy: `main` (production), `staging`, `feature/*` branches
- [ ] Define coding standards document: indentation, naming conventions, comment policy, CSS methodology (BEM or utility)
- [ ] Evaluate the Three.js version and confirm r128 is appropriate or upgrade to a current stable release
- [ ] Decide on a build tool strategy: are we shipping raw files or using a build step (Vite, Parcel)? Document the decision and the reason
- [ ] Define the image pipeline: WebP primary with JPG fallback, compression settings, naming convention
- [ ] Set up a staging environment (Netlify branch deploy or Vercel preview) before build begins

### Phase 5 — Code Review
- [ ] Review every file before it goes to QA — no unreviewed code ships to staging
- [ ] Confirm Three.js loads synchronously before hive-3d.js — or implement a dynamic import with a module check
- [ ] Audit all event listeners for passive flag: scroll, touchstart, touchmove must use `{ passive: true }`
- [ ] Review the Three.js animation loop: confirm `requestAnimationFrame` is properly cancelled on component destroy to prevent memory leaks
- [ ] Confirm no inline styles are used in HTML — all styling belongs in CSS
- [ ] Confirm no console.log statements remain in production code
- [ ] Review all form handling: confirm email inputs are validated client-side and server-side (or via the email service's validation)

---

## 9. FRONTEND DEVELOPER

### How They Review
Opens DevTools. Checks the console for errors, reviews the DOM structure, validates that scripts load in the right order, confirms there are no layout shifts, and runs Lighthouse. Tests on Chrome, Firefox, and Safari.

### Phase 5 — Build
- [ ] Build all 10 pages listed in the PM tracker — no page left as a placeholder
- [ ] Run Lighthouse on each completed page — target 90+ on Performance, Accessibility, Best Practices, SEO on every page
- [ ] Check browser console for any errors or warnings on every page
- [ ] Confirm Three.js loads correctly and hive-3d.js has no timing errors
- [ ] Add a `<noscript>` fallback in the hero visual slot — show the static fallback image
- [ ] Validate all HTML against W3C validator — fix all errors, review all warnings
- [ ] Confirm `aria-label` attributes exist on all icon-only, emoji, and interactive elements
- [ ] Build the custom 404 page — must include navigation and a way back to the homepage
- [ ] Create favicon.ico and the full favicon set (16×16, 32×32, 180×180, 512×512) from the designer's exports
- [ ] Implement the Open Graph image at /assets/og-image.jpg (file referenced in HTML but does not exist)
- [ ] Build the cookie consent banner — it must set a cookie on acceptance and not re-show to returning users
- [ ] Build the contact form with: client-side validation, success state, error state, and actual form submission (Netlify Forms, Formspree, or equivalent)
- [ ] Build the newsletter form with: GDPR consent checkbox, success state, error state, and mailchimp/ConvertKit integration
- [ ] Implement Google Analytics 4 — add the gtag.js snippet and confirm it fires on all pages
- [ ] Set up GA4 events: form submission (newsletter), form submission (contact), external link click (YouTube, Instagram), phone number click, CTA button click
- [ ] Test nav burger menu on real touch device — confirm aria-expanded toggles correctly and focus trap works
- [ ] Audit all `defer` and non-deferred script tags — confirm load order is intentional and nothing is render-blocking unnecessarily
- [ ] Add `width` and `height` attributes to every `<img>` element to prevent CLS
- [ ] Confirm all external links use `target="_blank" rel="noopener noreferrer"`
- [ ] Test every internal nav link — confirm all pages exist and no link 404s
- [ ] Implement smooth scroll for any in-page anchor links
- [ ] Confirm the GSAP ScrollTrigger reveal animations do not conflict with the Three.js scroll listener

---

## 10. DEVOPS / DEPLOYMENT ENGINEER

### How They Review
Never looks at the design. Looks at the infrastructure. Asks: if the server goes down at 2am on a Saturday, what happens? If we push a broken deploy, how quickly can we roll back? Is the site secure, fast, and monitored?

### Phase 5 — Staging Environment
- [ ] Set up the staging environment on Netlify or Vercel with branch deploys enabled
- [ ] Configure the staging URL to require password protection (basic auth) so it is not publicly indexed
- [ ] Ensure the staging environment matches production: same CDN, same headers, same build output
- [ ] Set up automatic deploy previews for every branch/PR

### Phase 7 — Production Launch
- [ ] Confirm SSL certificate is provisioned and auto-renews (Let's Encrypt via Netlify/Vercel handles this automatically)
- [ ] Set up security headers via netlify.toml or vercel.json:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy`: configure to allow CDN sources (Three.js, GSAP, Google Fonts) and block everything else
- [ ] Configure caching headers: static assets (CSS, JS, images) at 1 year; HTML at 1 hour
- [ ] Lower DNS TTL to 300s at least 24 hours before launch
- [ ] Point domain DNS to the new host and confirm propagation before declaring launch complete
- [ ] Set up uptime monitoring (UptimeRobot or Better Uptime) — alert on any downtime over 1 minute
- [ ] Set up automated weekly backups of all site files
- [ ] Document all hosting credentials securely and include in the client handover pack
- [ ] If migrating from an old site: create a redirect map (old URL → new URL) and implement 301 redirects for every previously indexed page

---

## 11. CONTENT STRATEGIST / COPYWRITER

### How They Review
Reads every word on the page out loud. Listens for where the rhythm breaks, where the voice shifts, where a claim is made without proof, and where the copy is doing the designer's job instead of the customer's job. Cross-checks every section against the target audience personas from the Brand Brief.

### Phase 2 — Content Strategy
- [ ] Produce a Content Map: every page, every section, word count target, primary keyword, secondary keywords, CTA goal — shared with SEO Strategist for alignment
- [ ] Create a Content Delivery Schedule: dates by which the client must supply any factual details (product prices, story details, contact info) — tie this to the project timeline
- [ ] Write a Content Style Guide (2 pages): sentence length rules, punctuation preferences, how we use dashes vs hyphens, UK English spelling list, words we never use on this site

### Phase 4/5 — Copy Production
- [ ] Rewrite the hero subheadline — current version is accurate but not visceral; the goal is for the reader to feel the farm before they read a single fact
- [ ] Write product descriptions for each honey variant (50 words each): describe taste notes, texture, season, and likely source flower — make the customer taste it before they buy
- [ ] Audit the "How It Works" section — step 3 says "Delivered to Your Door" but live bees are collection-only; fix the factual error
- [ ] Write the full Our Story page — this is the highest-trust page on the site; needs beekeeper's personal story, how many hives, why they started, what they believe about bees
- [ ] Create a Nucleus Colony FAQ (minimum 10 questions) — new beekeepers have significant anxiety about their first purchase; address every fear
- [ ] Write a "What Is Raw Honey?" educational block for the honey page — educates while it converts
- [ ] Write copy for the Adopt-a-Hive page that leads with the emotional and gift angle, not the mechanics or the price
- [ ] Write all meta descriptions for all 10 pages (150–160 characters each, includes a call to action)
- [ ] Write the Privacy Policy page — must be GDPR-compliant (see Legal section)
- [ ] Write the Returns Policy page — specific to food products and live bees (different rules apply)
- [ ] Write the cookie consent banner text and the full Cookie Policy
- [ ] Proofread every page against the Style Guide before handover to QA — no copy goes to QA without a proofread pass
- [ ] Write the 404 page copy — must be human, on-brand, and helpful (not just "Page Not Found")
- [ ] Write the form success and error messages for both the contact form and newsletter form

### UK Food Labelling Note
- [ ] Confirm all honey product descriptions comply with UK Food Information Regulations 2014: country of origin, storage instructions, and allergen status (honey is a potential allergen for some) must be present on any product page that facilitates purchase

---

## 12. PHOTOGRAPHY DIRECTOR

### How They Review
Looks at every image slot on every page of the wireframe. Asks: what is the emotional job of this image, what needs to be in frame, what is the light quality, what is the crop, and who is supplying it? The biggest risk on this project is launching with emoji placeholders or generic stock. Photography direction is not optional at a $12K price point.

### Phase 2 — Asset Audit & Brief
- [ ] Audit all image slots across all 10 pages and classify each as: Client-supplied / Commission shoot / AI-generated / Licensed stock
- [ ] Produce a Photography Brief document for the client (or photographer): for each required shot, specify the subject, angle, lighting direction, mood, and crop ratio
- [ ] Required shots list for this site:
  - Hero: beekeeper working an open hive frame — golden hour, real hands, real bees in frame
  - Story section: beekeeper portrait — warm, relaxed, not posed stiffly
  - Honey product shots: jars with honey visible, drizzle shot, close-up texture — clean, minimal, amber-on-wood
  - Brood frame close-up: macro, for the Our Story or Live Bees page
  - Nucleus colony box: branded, clean, shows the product the customer will collect
  - Hive in field: context shot — shows the apiary, the environment, the scale
  - Beeswax / comb detail: texture shot for the Adopt-a-Hive section
- [ ] If using AI-generated imagery: define the exact prompt structure, maintain consistency across all images (same model, same style, same lighting)
- [ ] If commissioning a photographer: brief them in writing, confirm rights (full commercial use, web and print), set a delivery deadline that fits the build timeline

### Phase 4/5 — Asset Management
- [ ] Receive all photography and run a quality check: resolution (minimum 2000px wide), colour consistency, style adherence
- [ ] Retouch or colour-grade where needed to align all images to the brand's warm, golden-hour temperature
- [ ] Export every image in two formats: WebP (primary) and JPG (fallback), at 1× and 2× resolution
- [ ] Compress all images: target under 200KB for hero images, under 80KB for card thumbnails — use Squoosh or similar
- [ ] Apply consistent file naming: `hero-beekeeper-hive.webp`, `product-honey-jar-wildflower.webp` etc.
- [ ] Deliver all images to the Frontend Developer with the image specification sheet (which file goes in which slot)

### Phase 6 — Pre-Launch Visual Check
- [ ] Confirm no placeholder images, emojis, or dummy content remain on any page
- [ ] Confirm all images are appropriately compressed — no unoptimised files in production

---

## 13. SEO STRATEGIST

### How They Review
Reads the page as Googlebot. Checks title tags, meta descriptions, heading structure, schema markup, internal linking, canonical tags, and page speed. Also validates that the content strategy is aligned to keywords with actual search volume.

### Phase 2 — Keyword & Architecture
- [ ] Produce a Keyword Map: primary keyword per page, 3–5 secondary keywords, estimated monthly UK search volume, current ranking position (if site exists)
- [ ] Confirm the sitemap architecture supports keyword isolation — each page should own one primary keyword cluster, not compete with others
- [ ] Recommend 3–5 blog/guide topics that can capture informational traffic: "how to start beekeeping UK", "what is raw honey", "how to buy nucleus colony UK"

### Phase 5 — On-Page SEO
- [ ] Write or review the title tag for every page: primary keyword + brand, under 60 characters
- [ ] Validate heading hierarchy on every page: exactly one H1 per page, logical H2/H3 nesting, no skipped levels
- [ ] Confirm H1 on the homepage contains the primary keyword ("Raw British Honey" or variant)
- [ ] Add descriptive `alt` text to all images — keyword-natural, not stuffed
- [ ] Confirm canonical tags are self-referencing on all pages
- [ ] Confirm Open Graph tags on all pages (title, description, image, URL)
- [ ] Validate the LocalBusiness schema in Google's Rich Results Test — fix any errors
- [ ] Add FAQ schema to the Live Bees page (minimum 5 questions — these generate rich snippet real estate)
- [ ] Add Product schema with price and availability to the honey page and nucleus colony page
- [ ] Check internal linking: every page must be reachable from the homepage in one click

### Phase 7 — Technical SEO Launch
- [ ] Generate sitemap.xml and submit to Google Search Console on launch day
- [ ] Create robots.txt: allow all crawling except staging environment
- [ ] Verify the site in Google Search Console using the domain verification method
- [ ] Confirm the old site has 301 redirects in place for any URL that has existing Google index value
- [ ] Request indexation of the homepage and key product pages via Search Console on launch day
- [ ] Verify Open Graph tags using Facebook Debugger and LinkedIn Inspector
- [ ] Set up Google Analytics 4 property and confirm data is flowing — check the Realtime report on launch day
- [ ] Confirm GA4 goals are configured: purchase intent events, form submissions, time-on-page for key pages

---

## 14. CRO SPECIALIST

### How They Review
Reads the page asking one question at every scroll point: "What does the user believe right now, and is the next element giving them a reason to keep reading or a reason to leave?" Identifies every moment of friction or missing trust.

### Phase 3 — Funnel Audit (Against Wireframes)
- [ ] Map the conversion funnel for each of the three user types and identify the highest drop-off risk points
- [ ] Confirm social proof exists above the fold — no user should see a CTA before they see a reason to trust
- [ ] Audit urgency signals: nucleus colonies are genuinely seasonal — ensure the live bees page communicates scarcity authentically
- [ ] Identify every form field that is not strictly necessary and recommend its removal — shorter forms convert better

### Phase 5 — Optimisation Recommendations
- [ ] Audit the primary CTA button: confirm "Shop Our Honey →" is the strongest possible message at that scroll position; test alternatives before launch
- [ ] Add a star rating + review count above the fold ("★★★★★ Rated by 47 beekeepers") near the primary CTA
- [ ] Ensure the Adopt-a-Hive section leads with emotional value before revealing the £200 price
- [ ] Add a risk-reversal statement near every high-value CTA: "100% satisfaction guaranteed" or "Questions? Call us directly"
- [ ] Add a visible phone number in the nav bar or hero — buyers of live bees want to speak to a person first
- [ ] Add a WhatsApp button or click-to-call button on mobile views of the Live Bees and Contact pages
- [ ] Review the review cards: real first name + location + verified purchase status builds significantly more trust than anonymous praise

### Phase 6 — Analytics Setup
- [ ] Set up Hotjar (or Microsoft Clarity — free) on the staging site and review heatmaps after 48 hours of client team browsing
- [ ] Define a GA4 conversion event for each page's primary CTA click — these must be firing before launch
- [ ] Document a 30-day post-launch CRO review plan: what data will be reviewed, what changes might follow, what volume is needed before conclusions can be drawn

---

## 15. LEGAL & COMPLIANCE

### How They Review
Reads the site looking for regulatory exposure, not design quality. Honey is a food product sold to UK consumers — UK food law and GDPR both apply. The client can be fined by the ICO or Trading Standards without these being in place. This is not optional.

### GDPR & Privacy
- [ ] Write a GDPR-compliant Privacy Policy: what data is collected, why, how long it is kept, who it is shared with, and how users can request deletion — must cover GA4, newsletter, and contact form
- [ ] Implement a cookie consent banner: strictly necessary cookies allowed without consent; analytics and marketing cookies require explicit opt-in — do not deploy GA4 without consent management
- [ ] The newsletter sign-up form must include an explicit opt-in checkbox (pre-ticked checkboxes are illegal under UK GDPR) and a link to the privacy policy
- [ ] Confirm the contact form data is stored securely and deleted after a defined retention period
- [ ] If using Mailchimp or ConvertKit: confirm the provider is GDPR-compliant and that the data processing agreement is signed

### UK Food Law
- [ ] All honey product pages must include country of origin ("Produced in England" or "British honey")
- [ ] Storage instructions must be present ("Store in a cool, dry place. Do not feed to children under 12 months.")
- [ ] Honey is listed as a potential allergen under UK Food Information Regulations 2014 — this must be acknowledged on product pages
- [ ] Any health claims made about raw honey must comply with UK food health claim regulations — do not claim honey "boosts immunity" or "fights bacteria" without authorised claim wording
- [ ] If the site takes payment (Stripe links): ensure the checkout page and order confirmation email include all required consumer contract information (14-day right to cancel, delivery timeframes, seller identity)

### Consumer Rights
- [ ] Write a Returns Policy that distinguishes clearly between honey (food product — different rules apply), live bees (non-returnable by nature), and equipment (standard 14-day consumer return rights apply)
- [ ] Include a Terms & Conditions page: who the contract is with, how orders are placed, how pricing works, disclaimers

---

## 16. QA ENGINEER

### How They Review
Never touches the design or the code. Opens a test plan and works through it systematically. Logs every bug with a severity rating, a screenshot, and reproduction steps. Does not fix bugs — raises them in the tracker for the developer to fix and then re-tests.

### Before QA Begins
- [ ] Confirm the Creative Director has signed off the staging site visually before QA begins — QA is not a design review
- [ ] Write a formal Test Plan document: list of all pages, all browsers, all devices, all test cases, expected outcomes
- [ ] Get the Test Plan approved by the Technical Lead before starting

### Functional Testing
- [ ] Test every internal link on every page — confirm each one leads to the correct destination and no 404 errors occur
- [ ] Test every external link — confirm YouTube, Instagram, and Google Review links are valid and open correctly
- [ ] Test the contact form: valid submission (confirm email arrives at hello@simplebeekeeping.co.uk), invalid email address, empty required fields, success state, error state
- [ ] Test the newsletter form: valid submission, invalid email, empty field, GDPR checkbox absent/present, success state, error state
- [ ] Test the mobile navigation: open menu, navigate to each link, close menu, confirm aria-expanded updates correctly
- [ ] Test the cookie consent banner: accept, reject, confirm GA4 only fires after acceptance
- [ ] Test the 3D animation: loads without console errors, responds to mouse movement, responds to scroll, wing animation runs, queen moves along path
- [ ] Test the smooth scroll and all in-page anchor links
- [ ] Test the number counter animation: triggers when stats section enters viewport, counts up correctly, doesn't re-trigger on scroll back

### Cross-Browser Testing Matrix

| Browser | Version | Desktop | Mobile |
|---|---|---|---|
| Chrome | Latest | ✓ Test | ✓ Test |
| Firefox | Latest | ✓ Test | ✓ Test |
| Safari | 17+ | ✓ Test | ✓ Test (iPhone) |
| Edge | Latest | ✓ Test | — |
| Samsung Internet | 23+ | — | ✓ Test |

- [ ] Run all functional tests in each browser listed above
- [ ] Document any browser-specific visual differences — escalate to Frontend Developer if functional, accept if cosmetic and minor

### Cross-Device Testing Matrix

| Device | Screen | Priority |
|---|---|---|
| iPhone 14 / 15 | 390px | P1 — must pass |
| Samsung Galaxy S22 | 360px | P1 — must pass |
| iPad Air | 820px | P2 — should pass |
| MacBook Air 13" | 1280px | P1 — must pass |
| 27" Desktop | 1920px | P2 — should pass |
| Mid-range Android (~£200) | 360px | P2 — should pass |

- [ ] Test on all P1 devices before staging is presented to the client
- [ ] Test on all P2 devices before launch

### Performance Testing
- [ ] Run WebPageTest from a London server on a 4G mobile connection — target LCP under 2.5s, TBT under 300ms, CLS under 0.1
- [ ] Run Lighthouse on every page — log scores for Performance, Accessibility, Best Practices, SEO
- [ ] Test the 3D animation frame rate on a mid-range mobile (Moto G or equivalent) — flag if below 30fps sustained
- [ ] Confirm all images are correctly compressed and in WebP format with JPG fallback

### Security Testing
- [ ] Verify SSL certificate is valid and auto-renewing — check padlock in all browsers
- [ ] Check all security headers are present using securityheaders.com — target grade A
- [ ] Confirm no sensitive information (email addresses, API keys, passwords) is visible in page source or JS files
- [ ] Confirm the staging environment is not publicly accessible or indexed

### Bug Logging Protocol
- [ ] Every bug logged with: page, browser, device, severity (P1 Critical / P2 Major / P3 Minor / P4 Cosmetic), screenshot, reproduction steps
- [ ] P1 bugs block launch — must be fixed and re-tested before go-live sign-off
- [ ] P2 bugs must be fixed before launch unless explicitly waived by the PM and Account Manager in writing
- [ ] P3 and P4 bugs are logged for the post-launch window and do not block launch

### User Acceptance Testing (UAT)
- [ ] Present the staging site to the client for their UAT review — give them a 5-business-day window
- [ ] Provide the client with a simple feedback form: page, what they see, what they expected — no phone call feedback accepted during UAT
- [ ] Log all client-raised issues in the tracker and triage with the PM: in-scope bug vs out-of-scope change request
- [ ] Obtain written UAT sign-off from the client before launch date is confirmed

---

## 17. ACCESSIBILITY AUDITOR

### How They Review
Runs the page through axe DevTools and then navigates entirely by keyboard with a screen reader (NVDA on Windows, VoiceOver on macOS). Does not look at the screen — listens to what the screen reader announces. Checks whether the 3D animation is a barrier to users with motion sensitivity or visual impairment.

### Phase 6 — Audit
- [ ] Run axe DevTools on every page — log all violations with severity
- [ ] Test full keyboard navigation on every page: Tab through all interactive elements, confirm visible focus state on each, confirm logical tab order
- [ ] Test with NVDA + Chrome on Windows: confirm landmark regions are announced, headings navigate correctly, links have descriptive text
- [ ] Test with VoiceOver + Safari on iPhone: confirm the mobile experience is navigable without sight
- [ ] Confirm `<main>`, `<nav>`, `<footer>`, `<section>` landmarks are present and labelled on every page
- [ ] Confirm all form inputs have associated `<label>` elements
- [ ] Confirm the mobile nav overlay traps focus when open — Tab should not reach background content
- [ ] Add `aria-live="polite"` region for newsletter and contact form feedback messages
- [ ] Confirm the 3D canvas `aria-hidden="true"` is on the canvas element itself
- [ ] Test all text colour combinations against WCAG 2.1 AA contrast (4.5:1 for normal text, 3:1 for large text):
  - Amber (#C47B0C) on Cream (#FAF7F2) — check; this may fail AA
  - White on Forest (#1E3D0F) — check
  - White on Deep Night (#0F1F08) — check
  - Amber on Deep Night — check
- [ ] Confirm `prefers-reduced-motion` media query stops all Three.js animation and all GSAP animations
- [ ] Confirm `role="status"` is on the counter animation elements

### Deliverable
- [ ] Produce a formal WCAG 2.1 AA Audit Report listing: each criterion checked, pass/fail/not-applicable status, any failures with remediation recommendation — deliver this to the client as part of the handover pack

---

## PRE-LAUNCH MASTER CHECKLIST

This checklist is completed by the QA Engineer and signed off by the PM and Creative Director. Nothing goes live until every P1 item is checked.

### Content & Copy
- [ ] No placeholder text, emojis, or "TBC" content exists on any page
- [ ] No broken or dummy links remain anywhere on the site
- [ ] All prices are correct and confirmed by the client in writing
- [ ] All contact details are correct: email, phone, address
- [ ] Privacy Policy, Cookie Policy, and Returns Policy pages are live and linked in the footer
- [ ] The newsletter and contact form consent language is present and GDPR-compliant

### Technical
- [ ] All pages return HTTP 200 (no 404s on any linked page)
- [ ] Custom 404 page exists and is styled correctly
- [ ] SSL certificate is active — all pages load over HTTPS; HTTP redirects to HTTPS
- [ ] Security headers are in place — securityheaders.com grade A achieved
- [ ] No console errors on any page in any tested browser
- [ ] Favicon displays correctly in browser tabs on all tested browsers
- [ ] Open Graph preview image exists and renders correctly in social preview tools
- [ ] Sitemap.xml exists at /sitemap.xml and is valid
- [ ] robots.txt exists at /robots.txt and allows search engine crawling

### Analytics & Tracking
- [ ] Google Analytics 4 tag is firing on all pages — confirmed in GA4 Realtime
- [ ] GA4 conversion events are firing for: form submissions, CTA clicks, phone number clicks
- [ ] Cookie consent is blocking GA4 until the user opts in — confirmed by testing without accepting cookies
- [ ] Google Search Console verified with domain ownership method

### Performance
- [ ] Lighthouse Performance score 85+ on mobile on the homepage
- [ ] LCP under 2.5s on a simulated 4G mobile connection (WebPageTest, London server)
- [ ] CLS under 0.1 on all pages
- [ ] All images are WebP with JPG fallback, compressed, with correct width/height attributes

### Sign-Off
- [ ] QA Engineer: all P1 and P2 bugs resolved and re-tested
- [ ] Creative Director: visual quality sign-off on staging (full-site walkthrough)
- [ ] Client: UAT sign-off received in writing
- [ ] Account Manager: SOW deliverables confirmed as complete
- [ ] Project Manager: go-live authorised

---

## CLIENT HANDOVER PACK

Delivered at the Phase 7 handover session as a single ZIP or shared drive folder.

- [ ] Live site URL confirmed and working
- [ ] Hosting login credentials (Netlify/Vercel dashboard access)
- [ ] Domain registrar login credentials
- [ ] Google Analytics 4 — client granted Admin access
- [ ] Google Search Console — client granted Owner access
- [ ] Figma Design System file — client granted Viewer access
- [ ] Brand Book PDF
- [ ] Asset package: all icons (SVG), all images (WebP + JPG), all fonts
- [ ] Content Style Guide
- [ ] WCAG Accessibility Audit Report
- [ ] How to update content guide (even for a static site — which files contain what)
- [ ] Support scope document: what is covered in the 30-day window, what triggers a billable CR after that
- [ ] Uptime monitoring alert email set to client's inbox

---

## POST-LAUNCH SCHEDULE

| Day | Action | Owner |
|---|---|---|
| Launch day | Confirm site live, GA4 firing, Search Console verified, all forms tested with real submissions | PM + Dev |
| Day 7 | Send client satisfaction survey | Account Manager |
| Day 14 | First QA check of live site — confirm no regressions, check for new broken links | QA Engineer |
| Day 30 | End of bug-fix window — any new issues after this date are billable | Account Manager |
| Day 60 | Present first Analytics report: traffic, top pages, form submissions, organic search impressions | SEO + Account Manager |
| Day 60 | Present CRO recommendations based on first 60 days of heatmap and analytics data | CRO Specialist |
| Day 60 | Present retainer or ongoing content/SEO proposal | Account Manager |

---

*Recommended phase sequence: PM (setup) → Account Manager (SOW) → Brand Strategist (brief) → UX Designer (wireframes) → Photography Director (brief client on assets) → Creative Director (design brief) → UI Designer (design system + mockups) → Motion Designer (animation design) → Technical Lead (architecture) → Copywriter (content) → Frontend Developer (build) → DevOps (staging) → SEO (on-page) → QA Engineer (full test) → Accessibility Auditor → Legal & Compliance → Pre-Launch Checklist → Launch → Handover.*
