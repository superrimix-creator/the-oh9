# THE OH9

The official website runs on Next.js App Router and TypeScript. Vercel builds from the repository root. Push a feature branch to test a preview before merging to main.

## Development

Use Node.js 24 and run `npm ci` at the repository root. Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in .env.local. NEXT_PUBLIC_SANITY_API_VERSION is optional. Never commit local credentials.

Run `npm run dev` or open THE-OH9-DEV.cmd on Windows. Run `npm run build` to check a production build.

## Content

- Homepage and languages — src/app/Platinum.tsx
- Styles and brand assets — public/pt-site.css and public/pt-* 
- Shared gallery photos — public/images/editorial
- Photo archive — /photos and src/data/photos.ts
- Media — Sanity Studio at /studio with fallback items in src/data/media.ts
- Preview checks — navigation, language switching, gallery filters, video carousel, contact and mobile layout
