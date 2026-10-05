# Cheng-Kuang Chang — research website

A responsive, accessible academic website for GitHub Pages, built with plain HTML, CSS, and a small JavaScript enhancement. No dependencies or build step are needed.

**Website:** https://penguinfish1688.github.io/

## Edit

- `index.html`: biography, research, publications, teaching, honors, service, and contact information.
- `styles.css`: layout, colors, mobile layout, and print styles.
- `state-inertia.bib`: downloadable arXiv citation.
- `script.js`: copy-citation button, with a fallback message when clipboard access is unavailable.

The publication venue is listed as NeurIPS 2026 based on the owner's supplied information. The title, author order, equal-contribution note, email, and arXiv identifier were checked against https://arxiv.org/html/2606.11386v1. The BibTeX intentionally cites the available arXiv record; replace it with the official proceedings citation when available.

## GitHub Pages

1. Keep these files at the root of the `penguinfish1688.github.io` repository.
2. In **Settings → Pages**, select **Deploy from a branch**, branch **main**, folder **/ (root)**.
3. Save and wait for the Pages deployment to complete.

For a local preview, serve this directory using any static HTTP server, or open `index.html` directly. Clipboard copying requires HTTPS or localhost; the citation and download link work without it.

All navigation, layout, and publication links work without JavaScript. No analytics, cookies, external fonts, or contact-form service is used.
