# Fitness Club — Suresh More | Personal Fitness Trainer Website

A modern, responsive, animation-enhanced, SEO-ready personal fitness trainer website redesigned for **Suresh More** (18 years of personal training experience across South Mumbai, Mumbai, and Navi Mumbai).

---

## Key Features

- **Premium Dark Athletic Design System** (`#101114` primary, `#191C22` secondary, `#FF5A1F` & `#FF8A3D` orange accents, `#20232A` cards, `#F5F5F5` light contrast section) with **Sora** and **Inter** typography.
- **Sticky Glassmorphism Navigation** with scrollspy active links, animated mobile drawer, and mobile WhatsApp shortcut.
- **Animated Hero Stage** featuring Suresh More's real studio portrait (`images/optimized/suresh-more-hero-portrait.webp`), orbital glowing rings, ambient particles, mouse-follow parallax, and floating experience cards.
- **About Trainer & 18-Year Timeline** highlighting personalized coaching for different age groups (online & offline).
- **8 Training Programs** with subtle 3D desktop hover tilt, **Learn More** details modal, and pre-filled WhatsApp enquiry CTAs.
- **Client Success Stories (Editable Demo Profiles)** with an interactive slider, 10 clearly labeled **DEMO** profile cards, and **Read More** modals.
- **Filterable Masonry Gallery & Click-to-Play Training Videos** using the real photographs and workout videos from the existing project. Videos use `preload="none"` so mobile page loads stay fast.
- **Why Choose Suresh More?** high-contrast light section and **Mumbai Local SEO Locations** covering South Mumbai, Worli, Prabhadevi, Lower Parel, Dadar, Lalbaug, Mazgaon, Chembur, Mumbai, and Navi Mumbai.
- **Honest, Working Contact Flow** with validation, direct call (`+91 9167633007`), pre-filled WhatsApp & Email dispatch, plus optional one-line Formspree or Web3Forms integration.
- **Optimized Performance** — all 21 site photographs converted from **11.00 MB → 1.34 MB (88% smaller WebP)** with accurate `width`/`height` attributes, hero image preload, and lazy loading below the fold.
- **Technical & Local SEO** — single `<h1>`, semantic headings, Open Graph + custom OG share image (`images/optimized/og-suresh-more-fitness.jpg`), Twitter Cards, valid JSON-LD (`WebSite`, `Person`, `ProfessionalService`, `BreadcrumbList`), `sitemap.xml`, and `robots.txt`.

---

## Project Structure

```text
c:\fitness24\
├── index.html                 # Main website (semantic HTML + JSON-LD schema)
├── privacy.html               # Privacy policy page
├── favicon.svg                # Brand favicon (#FF5A1F -> #FF8A3D gradient)
├── robots.txt                 # Search crawler directives
├── sitemap.xml                # XML sitemap
├── css/
│   └── style.css              # Design system, animations & responsive styles
├── js/
│   ├── config.js              # Contact info, form backend, domain & GA4 config
│   ├── programs-data.js       # 8 editable training programs
│   ├── clients-data.js        # 10 clearly labeled DEMO client profiles
│   ├── gallery-data.js        # 14 real photos + 6 training videos
│   └── script.js              # UI interactions, modals, lightbox, slider, form
├── images/
│   ├── optimized/             # Fast SEO-named WebP photos + OG share image
│   └── ...                    # Original uploaded photos & MP4 videos (preserved)
└── fitness24-main/            # Original uploaded backup (preserved untouched)
```

---

## How to Customize Content

### 1. Replace Demo Client Profiles
Open [`js/clients-data.js`](js/clients-data.js). Each object has:
- `name`: Client name
- `initials`: Fallback monogram if no photo is provided
- `durationYears` / `durationLabel`: e.g. `"10 Years"`
- `category`: Training focus category
- `photo`: Path to a verified client photo (e.g. `"images/optimized/client-name.webp"`)
- `shortText` / `fullText`: Summary and modal story
- `isDemo`: Change to `false` once replaced with a verified client testimonial (removes the yellow **Demo** badge)

### 2. Enable Direct Contact Form Inbox Delivery (Optional)
Open [`js/config.js`](js/config.js) and set **either**:
- `formBackend.formspreeEndpoint`: Your free [Formspree](https://formspree.io) URL (`https://formspree.io/f/xxxxxxxx`)
- `formBackend.web3formsKey`: Your free [Web3Forms](https://web3forms.com) access key

When left blank, the form honestly opens **WhatsApp** or **Email** with all validated fields pre-filled instead of displaying a fake success alert.

### 3. Update Domain Before Launch (SEO)
Replace `https://your-domain.com` with your live domain in:
- `index.html` (`<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, and JSON-LD `@graph`)
- `sitemap.xml`
- `robots.txt`
- `js/config.js`

### 4. Add Google Analytics & Search Console
- **GA4:** Paste your `G-XXXXXXXXXX` Measurement ID into `analytics.ga4MeasurementId` in `js/config.js`.
- **Search Console:** Uncomment and fill the `<meta name="google-site-verification" ...>` tag in `index.html`.

---

## Running Locally

You can serve the folder with any static HTTP server:

```bash
# Using Node (npx)
npx serve .

# Or using Python 3
python -m http.server 8080
```

Then open `http://localhost:3000` (or `http://localhost:8080`).

---

## Deployment

Since this is a fast static site with zero build step required, you can deploy directly to:
- **Netlify:** Drag and drop the folder or connect your Git repository (publish directory: `.`).
- **Vercel:** Import the repository (framework preset: *Other*, output directory: `.`).
- **GitHub Pages:** Enable Pages on the `main` branch root folder.

After deploying, submit `https://your-domain.com/sitemap.xml` in Google Search Console and verify structured data using Google's Rich Results Test.
