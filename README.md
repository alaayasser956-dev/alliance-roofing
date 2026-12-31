# Alliance Roofing Services website

React, TypeScript, Tailwind CSS v4 and Motion, built with Vite.

- `npm install`, then `npm run dev` to work on it
- `npm run build` writes the deployable site to `dist/`
- `npx vite build --mode single` writes a one-file preview to `dist-single/index.html`
- `npx vite build --mode preview` writes the client preview, published from the `gh-pages` branch

All text, reviews, areas and photos are listed in `src/content.ts`. Colours and type are at the top of `src/index.css`.

## The 3D house
- `src/house`: the model comes from the Bryt Works concept [Ridgeline](https://github.com/alaayasser956-dev/ridgeline). `scene.ts` adds the lights, camera and rain in plain three.js.
- `src/components/house-hero.tsx` ties it to the scroll. It is the only 3D section, and it stops drawing when nothing moves or it is off screen.
- `src/assets/house.webp`, `cut/worn-roof.webp` and `cut/flat-roof.webp` are renders of the same model, made with `scripts/stills.cjs`.

## Component credits
- `ui/image-comparison.tsx`: adapted from [Image Comparison](https://21st.dev/@ibelick/components/image-comparison) (Motion Primitives, MIT)

## Photos
- `src/assets/jobs`: the company's own job photos, from its current website
- `src/assets/cut`: Pexels stock with the sky removed, for illustration only. These are not Alliance jobs. Source ids: 37623623 (pair), 37704251 (roofer), 11784496 (laths), 4394224 (skylights), 11210096 (chimneys), 11827651 (rooftops). Each is at `https://www.pexels.com/photo/<id>/`.
