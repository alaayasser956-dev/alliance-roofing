# Alliance Roofing Services website

React, TypeScript, Tailwind CSS v4 and Motion, built with Vite.

- `npm install`, then `npm run dev` to work on it
- `npm run build` writes the deployable site to `dist/`
- `npx vite build --mode single` writes a one-file preview to `dist-single/index.html`
- `npx vite build --mode preview` writes the client preview, published from the `gh-pages` branch

All text, reviews, areas and photos are listed in `src/content.ts`. Colours and type are at the top of `src/index.css`.

## Component credits
- `ui/image-comparison.tsx`: adapted from [Image Comparison](https://21st.dev/@ibelick/components/image-comparison) (Motion Primitives, MIT)
- `ui/zoom-parallax.tsx`: our own code, after the idea of [Zoom Parallax](https://21st.dev/@shaban/components/zoom-parallax)

## Photos
- `src/assets/jobs`: the company's own job photos, from its current website
- `src/assets/photo`: Pexels stock, for atmosphere only. These are not Alliance jobs. Source ids: 11827651 (hero), 11210096, 11784496, 6432077, 12375097, 13793186, 13279005, 8491084, 9586507, 4394224, 28954789, 37704251, 37704246, 26707536, 16849893, 37978208, 28941452. Each is at `https://www.pexels.com/photo/<id>/`.
