# KAASHTHA — Handcrafted with Soul

Mobile-first demo store for wooden handicrafts, built from a Google Stitch design.
React, TypeScript, Vite, Tailwind CSS, React Router and Framer Motion.

## Run

Needs Node 20.19 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Deploy to Vercel

`vercel.json` already sets the framework, build command, output folder, SPA rewrites and cache headers. No environment variables are needed.

**Option A: GitHub**

1. Create an empty repository on GitHub.
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "KAASHTHA storefront"
   git branch -M main
   git remote add origin https://github.com/<you>/kaashtha.git
   git push -u origin main
   ```
3. On https://vercel.com/new, import the repository.
4. Check that Framework is **Vite**, Build Command `npm run build`, Output `dist`, then click **Deploy**.

**Option B: Vercel CLI**

```bash
npm i -g vercel
vercel login
vercel          # preview deployment
vercel --prod   # production
```

## Structure

```
src/
  components/   shared UI (header, nav, cards, overlays, images)
  pages/        one file per screen
  data/         sample products and categories
  store/        cart, wishlist, coupon and order state (localStorage)
public/images/  optimised WebP, 480 and 960 px wide
```

## Before using this for a real shop

- Products, prices, ratings, review counts and artisan details are sample content.
- Checkout is a UI demo: no payment, no order is sent anywhere. The address is not stored; only the name entered is saved in the browser for the confirmation screen.
- Coupon `KAASHTHA10` is checked in the browser only.
- Replace the design-export photos with real product photography. Detail shots are crops of the main photo.
