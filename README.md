# SALMON.CS Portfolio

A responsive, animated portfolio for an aspiring AI and full-stack developer. Built with HTML, CSS, JavaScript and original SVG illustrations.

## Run locally

Use a static server in this folder, for example `python -m http.server 8000`, then open `http://localhost:8000`.

## Build

Run `npm run build` or `node build.mjs`. The production files are written to `dist/`.

## Deployment

The GitHub repository is connected to Vercel. Changes pushed to `main` deploy automatically. The build command and output directory are set in `vercel.json`.

## Content

Edit `index.html` for text, links and project status. The animated illustrations and portrait gallery controls are in `script.js`, with layout and motion styles in `styles.css`. The three portraits are stored locally as optimized JPEG files. The resume links to the existing public PDF on the original portfolio.

Animations respect the system's reduced-motion preference. Project statuses distinguish learning concepts from work in progress.
