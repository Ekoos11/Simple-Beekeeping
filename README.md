# Simple Beekeeping — Website Project

Premium redesign of simplebeekeeping.co.uk. Built with HTML, CSS, JavaScript + GSAP.

## Project Structure

```
site/
├── index.html              # Homepage (complete)
├── honey.html              # Raw Honey product page (TODO)
├── live-bees.html          # Live Bees + Queens page (TODO)
├── equipment.html          # Equipment page (TODO)
├── adopt-a-hive.html       # Adopt a Hive page (TODO)
├── our-story.html          # About / Story page (TODO)
├── contact.html            # Contact page (TODO)
├── 404.html                # Error page (TODO)
├── sitemap.xml             # (TODO)
├── robots.txt              # (TODO)
├── css/
│   └── style.css           # All styles
├── js/
│   └── main.js             # GSAP animations
└── assets/
    ├── favicon.svg         # (TODO)
    ├── og-image.jpg        # 1200×630px (TODO)
    └── [product photos]    # (TODO — real photography)
research/
├── 01-client-brand.md
├── 02-competitor-analysis.md
├── 03-build-brief.md
├── niche-analysis-report.md
└── 04-quality-audit.md
```

## Deployment

### Netlify (Recommended — Free)
1. Go to netlify.com → New site from Git, or drag-and-drop the `site/` folder
2. No build command needed — it's static HTML
3. Add custom domain: simplebeekeeping.co.uk
4. Enable HTTPS (automatic with Netlify)

### Vercel
1. `npm i -g vercel`
2. `cd site && vercel`
3. Follow prompts, add domain in dashboard

### Manual FTP
Upload all files in `site/` to your hosting root. Ensure `index.html` is at the root.

## Before Launch Checklist

- [ ] Create `hello@simplebeekeeping.co.uk` email and add to hosting DNS
- [ ] Add Nano Banana 3D assets (3 placements marked `<!-- NANO BANANA ASSET HERE -->`)
- [ ] Replace emoji placeholders with real photography
- [ ] Connect newsletter form to Mailchimp / ConvertKit
- [ ] Set up Stripe payment links for honey products
- [ ] Build remaining 6 pages (see structure above)
- [ ] Generate sitemap.xml and submit to Google Search Console
- [ ] Create robots.txt
- [ ] Create 404.html
- [ ] Get 10+ Google reviews from existing customers
- [ ] Test on mobile (iPhone + Android)

## Cost Breakdown

| Item | Cost |
|------|------|
| Website design & development | £12,000 |
| Hosting (Netlify Pro) | £15/month |
| Domain renewal | £12/year |
| Professional email | £5/month |
| Photography session | Optional — £200–500 |
| 3D assets (Nano Banana 2) | Separate |

## Tech Stack

- HTML5 (semantic)
- CSS3 (custom properties, grid, flexbox)
- JavaScript ES6+
- GSAP 3.12.5 + ScrollTrigger
- Google Fonts (Playfair Display + Inter)
- No frameworks, no build tools required

## Contact

**Client:** Simple Beekeeping, Nuneaton CV10 8NS
**Email:** hello@simplebeekeeping.co.uk
**Phone:** 07768 961 581
