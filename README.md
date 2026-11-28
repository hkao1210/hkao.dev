# Howard Kao: Personal Portfolio

Single-page portfolio built with React, TypeScript, and Vite, ready to deploy as a static site on Cloudflare Pages.

## Local Development

```bash
npm install
npm run dev
```

## Replacing Photos

Drop your own photos into `public/photos/` (`kinda-tuff.jpg`, `waterfall.jpg`, `yushan.jpg`, `eating.jpg`, `cat.jpg`, or any filenames you prefer) and update `PHOTOS` in `src/data/content.ts`.

## Production Build

```bash
npm run build
```

This outputs static assets to `dist/`.

## Deploying to Cloudflare Pages

### Option 1: Git Integration (Recommended)
1. Push this repository to GitHub.
2. In the Cloudflare Dashboard, go to **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Set:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

### Option 2: Direct CLI Deploy
```bash
npm run build
npx wrangler pages deploy dist --project-name=howard-kao
```
