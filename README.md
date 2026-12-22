# Eric Simmons — Photographs, Folded

**Live site: https://ericenergy.github.io/epic-nrg-art/**

Dark, gallery-style portfolio + blog for Eric Simmons' mirrored photography.
React + Vite, hash-based routing (works on GitHub Pages without rewrites).

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Structure

- `src/App.jsx` — pages: Home, Gallery, About, Blog, Contact
- `src/data/content.js` — gallery pieces + blog posts (edit copy here)
- `src/styles.css` — dark theme, off-white text, thin gold accents
- `public/assets/` — artwork, booth, and portrait images

## Notes / next steps

- Gallery crops for neon / umbrellas / trees / forest / city / green tree were
  cropped from the booth photo as placeholders — swap in full-resolution files
  when available.
- Contact form is front-end only; wire up email handling (e.g. Formspree)
  before launch. Instagram DM @epic.nrg is the live contact path.
- Decide: edition size, exact canvas dimensions, custom domain
  (ericsimmons.art vs epicnrg.art).
