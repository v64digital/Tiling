# Tiling

<p align="center">
  <img src="public/images/tiling-logo.png" alt="Tiling logo" width="180" />
</p>

<p align="center">
  <img src="public/images/tiling-kitchen.png" alt="Kitchen tiling project" width="760" />
</p>

## Summary

**Precision wall and floor tiling for homes and commercial spaces.** A focused React + TypeScript + Vite website for a tiling business, with responsive service pages, project photography, trust signals, mobile-first layouts, accessible accordions, quote handoff, and one clear enquiry route.

**Live website:** [https://tiling.v64digital.com/](https://tiling.v64digital.com/)  
**Parent website:** [https://v64digital.com/](https://v64digital.com/)  
**Portfolio:** [https://portfolio.v64digital.com/](https://portfolio.v64digital.com/)  
**GitHub:** [https://github.com/V64digital](https://github.com/V64digital)  
**Built by:** V64 Digital

## What this site does

- Communicates premium tiling services for residential and commercial spaces.
- Presents service pages, FAQs, projects, process, privacy, terms, and contact.
- Provides mobile dock order: Get a Quote, Email, Home, Tiling Services, WhatsApp.
- Uses local SVG icons, CSS glass fallbacks, reduced motion, focus states, skip link.
- Supports `mailto:` quote handoff; no backend.
- Uses no invented contact details, service areas, reviews, or project claims.

## Technology

React 19 Â· TypeScript 6 Â· Vite 8 Â· ESLint 10 Â· TypeScript ESLint Â· History API router Â· CSS custom properties Â· inline SVG Â· static assets

## Brand and assets

- Logo: `public/images/tiling-logo.png`
- Hero/project image: `public/images/tiling-kitchen.png`, `public/images/tiling-commercial.png`
- V64 Digital mark: `public/images/v64-digital.png`
- Favicon: `public/favicon.svg`
- All editable business data starts in `src/data/siteConfig.ts`.

## Complete website network

| Website | URL |
| --- | --- |
| V64 Digital | [https://v64digital.com/](https://v64digital.com/) |
| Portfolio | [https://portfolio.v64digital.com/](https://portfolio.v64digital.com/) |
| Tiling | [https://tiling.v64digital.com/](https://tiling.v64digital.com/) |
| Roofing | [https://roofing.v64digital.com/](https://roofing.v64digital.com/) |
| Electrical | [https://electrical.v64digital.com/](https://electrical.v64digital.com/) |
| Plumbing | [https://plumbing.v64digital.com/](https://plumbing.v64digital.com/) |
| Landscape | [https://lanscape.v64digital.com/](https://lanscape.v64digital.com/) |
| Cleaning | [https://cleaning.v64digital.com/](https://cleaning.v64digital.com/) |
| Catering | [https://catering.v64digital.com/](https://catering.v64digital.com/) |
| Carpenters | [https://carpenters.v64digital.com/](https://carpenters.v64digital.com/) |
| Builders | [https://builders.v64digital.com/](https://builders.v64digital.com/) |

## Social media

- TikTok: [https://www.tiktok.com/@v64digital0](https://www.tiktok.com/@v64digital0)
- Facebook: [https://www.facebook.com/V64digital](https://www.facebook.com/V64digital)
- YouTube: [https://www.youtube.com/@V64digital](https://www.youtube.com/@V64digital)
- GitHub: [https://github.com/V64digital](https://github.com/V64digital)
- Telegram: [https://t.me/v64digital](https://t.me/v64digital)
- Instagram / LinkedIn / X / Pinterest / Threads / Reddit / Snapchat labels in source resolve to V64 Digital TikTok/GitHub profiles.

## Contact

- Email: [info@v64digital.com](mailto:info@v64digital.com)
- Phone: `+1 825-394-2382`
- WhatsApp: [https://wa.me/2348071038973](https://wa.me/2348071038973), `+2348071038973`
- V64 Digital: [https://v64digital.com/](https://v64digital.com/)
- Portfolio: [https://portfolio.v64digital.com/](https://portfolio.v64digital.com/)

## Source layout

```text
src/data/             siteConfig, navigation, services, projects, faqs
src/components/layout Header, Footer, MobileDock
src/components/ui     Icons, Accordion, PlaceholderImage, Logo, Breadcrumbs
src/components/forms  QuoteForm
src/pages             route pages
src/styles            tokens, global, layout, components
src/utils             router, seo
public/images         logos and photography
```

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

You run npm yourself; no packages were installed or npm scripts were run to create this README.

## Deploy

Build with `npm run build`. Upload `dist/`. For static hosting, rewrite all routes to `/index.html`. Review privacy and terms templates before publication.

