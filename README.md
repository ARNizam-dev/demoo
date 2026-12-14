# GTCGlobal — Corporate Landing Page

Production-ready corporate landing page for **GTCGlobal** (Manpower Solutions & Facilities Management in the UAE), built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide React, and Embla Carousel.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

### Option 1: Vercel Dashboard (Recommended)
1. Push this repository to GitHub (`https://github.com/rojinroyjo24/GTC_Global.git`).
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Import the `rojinroyjo24/GTC_Global` repository.
4. Keep the default settings (auto-detected via `vercel.json`):
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
   - **Output Directory:** `.next` (default)
5. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```
