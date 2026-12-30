# Create New — portfolio maintenance

This repository contains the existing Next.js portfolio. The home page is `app/page.tsx`; the Works page is `app/works/page.tsx`. The shared layout and navigation are in `app/layout.tsx` and `components/topbar.tsx`.

## Run locally

```sh
npm ci
npm run dev
node scripts/check-media.mjs
npm run build
```

## Where to make edits

- Home Selected Works: `components/videoShowcase.tsx`
- Client logos and testimonials: `components/channelsWorkedWith.tsx`, `components/clientTestimonials.tsx`
- Contact and FAQ: `components/contactSection.tsx`, `components/frequentlyAskedQuestions.tsx`
- Works: `components/works/ShortVideos.tsx`, `LongVideos.tsx`, `DocumentaryMapVideos.tsx`, `MotionGraphicsVideos.tsx`, `RealEstateVideos.tsx`, `GeographyThumbnails.tsx`
- Homepage thumbnail slideshow: `components/works/FeaturedThumbnailSlideshow.tsx`

Keep the existing data-array order unless a project order change is requested. The shared carousel and modal components control playback; change video data rather than duplicating those components.

## Media layout

All local portfolio assets live in `public/media/`:
- `brand/`: studio logo
- `team/`: owner portraits
- `clients/`: client logos
- `selected-works/`: lightweight home preview clips and their posters
- `works/shorts/{previews,full}/`: matching clip names, with the original full version and light preview preserved
- `works/long-form/`, `works/documentary-maps/`, `works/real-estate/`: gallery posters
- `works/geography-thumbnails/{preview,full}/`: matching descriptive WebP names, lightweight preview and full-quality artwork

Use lower-case kebab-case filenames. Do not recompress or replace a full-resolution image when updating only its preview. Motion Graphics and some Real Estate cards use YouTube-hosted posters; keep their approved poster URLs in `next.config.ts`.

See [the migration log](docs/asset-migration.md) for the exact old-to-new file paths and retired files. The previous commit is retained in Git history.

Before merging maintenance changes, run the media check and a production build, then verify Home and Works in a preview deployment: navigation, responsive layout, showreel, selected-work cards, thumbnail slideshow/gallery and full view, all work video modals, testimonials, contact and FAQ. Public asset URLs changed during the reorganization; any external direct links to old assets should be updated.
