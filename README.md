# SALMON.CS Portfolio

A responsive creative developer portfolio with a dark and light editorial design, original WebGL sculptures, and scroll-linked transitions.

## Run locally

Serve this folder with a static server, or run `npm run build` to create the production files in `dist/`. No package dependencies are required.

## Files

- `index.html` contains the portfolio content and navigation.
- `styles.css` contains the responsive theme and motion styles.
- `sculpture.js` renders the original WebGL forms with a CSS fallback.
- `script.js` handles navigation, scroll effects and section reveals.

Vercel builds the main branch using `build.mjs`. Motion is reduced when the visitor requests reduced motion in their system settings.
