# Subam Pattu Center — Supplied Media Directory

Place your actual supplied video and photography assets here so the showroom website displays them automatically without changing any code:

## 1. Homepage Hero Video & Poster
- `public/media/hero-showroom.mp4` (Recommended: H.264 MP4, 1920x1080 or 4K, muted-friendly)
- `public/media/hero-poster.jpg` (Displayed if mobile autoplay is blocked or while video buffers)

## 2. Editorial Showcase Images (Optional Overrides)
- `public/media/our-story.webp` (or `.jpg` — configured in `src/config/mediaConfig.ts`)
- `public/media/bridal-campaign.webp` (or `.jpg` — configured in `src/config/mediaConfig.ts`)

## 3. Saree Product Photographs & Gallery
Place your saree photographs inside `public/media/sarees/` and register each item in `src/data/catalog.ts` with its `id`, `name`, `category`, `image`, `description`, optional `price`, `featured`, and `available` status.
