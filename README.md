# ROCKTECH Corporate Website

> **ROCKTECH – Engineering Technology. Empowering Business.**

A modern, responsive corporate software company website built with React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Lucide Icons.

## Included Pages
1. `/` — Home (Hero, About, Services, Why Choose ROCKTECH, Interactive Technology Stack, Portfolio Showcases, Industries, Honest Client Feedback section, Final CTA)
2. `/about` — About Us (Mission, Vision, Principles, Phase 2 Roadmap)
3. `/services` — Services (Categories A–F: Web, Mobile, Custom Software, AI & Automation, Cloud & DevOps, Digital Solutions)
4. `/solutions` — Our Solutions (ERP Core, AI Copilot & Workflow Studio, School Management, Cloud Launch Foundation)
5. `/portfolio` — Portfolio / Projects (Filterable grid + interactive architecture detail modal)
6. `/industries` — Industries We Serve (Healthcare, Education, E-commerce, Manufacturing, Real Estate, Finance, SMBs)
7. `/contact` — Contact Us (Validated lead form with honeypot spam guard, WhatsApp integration, email, phone, and Google Maps slot)
8. `/privacy-policy` — Privacy Policy
9. `/terms-and-conditions` — Terms & Conditions

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Environment Variables
Copy `.env.example` to `.env.local` and configure:
- `VITE_CONTACT_FORM_ENDPOINT` — Formspree, Web3Forms, or custom backend API endpoint for email notifications
- `VITE_BUSINESS_EMAIL` — Displayed contact email
- `VITE_BUSINESS_PHONE` — Displayed business phone number
- `VITE_WHATSAPP_NUMBER` — Digits-only number for WhatsApp deep links
- `VITE_GOOGLE_MAPS_EMBED_URL` — Optional Google Maps embed URL
- `VITE_GA_MEASUREMENT_ID` — Optional Google Analytics ID
- `VITE_GSC_VERIFICATION` — Optional Google Search Console verification code
- `VITE_SITE_URL` — Canonical production domain

## SEO & Assets
- Dynamic per-route `<title>`, meta description, Open Graph tags, and canonical URL (`src/hooks/usePageSeo.ts`).
- `public/sitemap.xml` and `public/robots.txt`.
- JSON-LD `Organization` schema in `index.html`.
- Extracted transparent white ROCKTECH logo at `public/images/rocktech-logo-white.png` alongside bespoke CGI visuals in `public/images/`.

## Deployment
Deploy seamlessly to Vercel, Netlify, Cloudflare Pages, or AWS Amplify:
- Build command: `npm run build`
- Output directory: `dist`
- Configure SPA fallback rewrites to `index.html` for clean client-side routes.

