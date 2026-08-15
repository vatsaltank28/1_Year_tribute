# Friendiversary Wrapped

A swipeable, motion-heavy tribute site built with React, Tailwind, Framer Motion, and React Three Fiber.

## Structure
- `/` (Home): 3D hex intro, chat bubble origin, stats.
- `/story`: Narrative chapters with tone shifts.
- `/album`: Photo masonry gallery with lightbox.

## Content Placeholders (For Vatsal)

Before sending to Fatema, make sure to:
1. **Audio**: Drop an MP3 file at `/public/audio/theme.mp3`.
2. **Photos**:
   - Drop your real photos into the `/public/photos/` directory.
   - Edit `src/data/photos.ts` to map to those filenames and update captions.
   - Make sure to tag the cat photos with `isCat: true`.
3. **The Letter**: Check `src/pages/Album.tsx` at the bottom to make sure the wording of the letter is exactly how you want it.

## Areas of Improvement / What's Simplified

- **3D Geometry**: The R3F object on the home page is a relatively simple double-octahedron setup. A custom particle system or modeled asset could look cooler, but this performs well on mobile.
- **Confetti**: I used a lightweight Framer Motion physics approximation for the secret confetti to keep bundle size down, rather than importing a heavy canvas confetti library.
- **Gallery**: It's a static array right now. A future version could easily hook into a headless CMS like Sanity or Contentful if you want to add photos over time without editing code.
- **Stickers**: The UI relies heavily on CSS borders, colors, and lucide-react icons to simulate the "scrapbook" feel. Real illustrated PNG stickers (washi tape, doodles) layered via absolute positioning would elevate the vibe even more.

## Rough Edges
- **Performance**: The masonry grid loads all images upfront. On low-end mobile devices, if you use 30 full-res (4K) photos, it will chug. Compress the photos to ~1080p width max before dropping them in `/public/photos/`.
- **Pre-loading**: Navigation between pages triggers route transitions. The first time you visit the Album, images might pop in after the transition finishes.

Built with chaotic energy.
