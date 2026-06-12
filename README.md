# Electric Center Website

Production-ready marketing website for Electric Center, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Icons. The site is designed for Netlify deployment and includes responsive layouts, reusable components, SEO metadata, Schema.org markup, accessible navigation, and a Netlify contact form.

## Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- React Helmet Async
- React Icons

## Pages

- Home
- About
- Services
- Projects
- Certifications
- Contact

## Features

- Mobile-first responsive layout
- Sticky navigation with mobile menu
- Animated statistics counters
- Filterable project gallery
- WhatsApp floating button
- Click-to-call button
- Netlify-ready contact form
- Google Maps embed
- Local Business and FAQ schema markup
- Open Graph metadata and social preview asset
- `robots.txt` and `sitemap.xml`

## Project Structure

```text
src/
  components/
    layout/
    sections/
    seo/
    ui/
  data/
  lib/
  pages/
  App.tsx
  main.tsx
  styles.css
public/
  favicon.svg
  og-image.svg
```

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Netlify Deployment

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, create a new site from the repository.
3. Use these build settings:

```text
Build command: npm run build
Publish directory: dist
```

4. The included [netlify.toml](/Users/tanmoy/Documents/Personal/Projects/Electric-Centre/netlify.toml) handles SPA redirects and security headers.
5. Netlify form detection is supported by both the React form markup and the hidden fallback form in [index.html](/Users/tanmoy/Documents/Personal/Projects/Electric-Centre/index.html:1).

## SEO Notes

- Update `siteConfig.websiteUrl` in [src/data/site.ts](/Users/tanmoy/Documents/Personal/Projects/Electric-Centre/src/data/site.ts:1) with the final production domain.
- Replace `/public/og-image.svg` if you want a custom branded social preview graphic.
- Page-level metadata is managed through the shared [Seo](/Users/tanmoy/Documents/Personal/Projects/Electric-Centre/src/components/seo/Seo.tsx:1) component.

## Lighthouse Readiness

The site is structured for strong Lighthouse performance through:

- Lightweight Vite build output
- Semantic HTML and accessible form controls
- Minimal dependency surface
- Static-first content
- Lazy-loaded Google Maps embed
- Optimized color contrast and keyboard focus states

## Content Updates

Most reusable business content is centralized in [src/data/site.ts](/Users/tanmoy/Documents/Personal/Projects/Electric-Centre/src/data/site.ts:1), making it straightforward to update services, client names, project entries, statistics, testimonials, and contact details.
