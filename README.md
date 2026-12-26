# Velora Beauty

A luxury skincare and makeup storefront with a cinematic 3D hero, scroll-driven storytelling and a working cart and wishlist. Built with Next.js, TypeScript, GSAP and Three.js.

> Velora Beauty is a fictional brand created as a portfolio project. Products, ratings and reviews are sample content, and checkout does not process orders or payments.

**[View the live site](https://usman552.github.io/velora-beauty/)**

![Velora Beauty home page](docs/screenshots/home.png)

## Features

**Shopping**

- Product catalogue with category, skin-concern and bestseller filters, all stored in the URL so any view can be shared
- Search overlay with instant results
- Product pages with variants, quantity selection, usage details and related products
- Slide-out cart and a wishlist, saved in the browser and kept in sync across tabs
- Demo checkout flow with no payment fields

**Design and motion**

- Full-screen hero reel with an interactive 3D serum bottle, modelled in code and rendered with React Three Fiber
- Scroll-driven animation with GSAP ScrollTrigger
- Responsive layouts for mobile, tablet and desktop

**Accessibility and performance**

- Respects the visitor's reduced-motion setting
- Falls back to photography when WebGL is unavailable
- Labelled dialogs, breadcrumbs and live status messages for screen readers
- Fully static output, with page metadata and structured product data for search engines

## Screenshots

| Shop | Product |
| --- | --- |
| ![Shop page with category filters](docs/screenshots/shop.png) | ![Product page with size options](docs/screenshots/product.png) |

![Brand story page](docs/screenshots/story.png)

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, static export), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | GSAP, ScrollTrigger |
| 3D | Three.js, React Three Fiber, drei |

## Getting started

You need [Node.js](https://nodejs.org/) 20.9 or later and Git.

```bash
git clone https://github.com/Usman552/velora-beauty.git
cd velora-beauty
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If Next.js stops with a security upgrade notice, the installed version has a published advisory. Upgrade Next.js before deploying.

### Environment variables

All are optional. To use them, create a `.env.local` file in the project root.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site address used in page metadata. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_BASE_PATH` | Sub-path the site is served from, such as `/velora-beauty`. Leave unset when hosting at a domain root. |
| `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` | URL that receives newsletter signups as a JSON `POST`. Without it, the form tells visitors their email was not saved. |

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build:static` | Build the deployable static site into `out/` |
| `npm run lint` | Run ESLint |

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through [`deploy.yml`](.github/workflows/deploy.yml).

To host it elsewhere, run `npm run build:static` and upload the contents of `out/` to the root of any static web host. To preview the build locally:

```bash
npx serve out
```

## Project structure

```text
src/
├── app/            Routes: home, shop, product, story, checkout, account, info
├── components/
│   ├── hero/       Hero reel and 3D scene
│   ├── layout/     Header, footer, newsletter form
│   ├── sections/   Home page sections
│   ├── shop/       Cart, wishlist, search, product cards
│   └── ui/         Shared interface pieces
└── lib/
    └── products.ts Product catalogue and search
```

## Credits

Photography from [Unsplash](https://unsplash.com/), used under the Unsplash License.
