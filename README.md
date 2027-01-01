# Swift Digital Website

A static site with a marketing homepage, instant quote calculator, and recommended tools page.

## What's in this folder

- `index.html`: Swift Digital homepage (services, packages, care plans, process, FAQ, contact)
- `quote.html` and `quote.js`: instant quote calculator
- `tools.html`: recommended tools page with affiliate links and disclosure (add new links here)
- `brief.js`: project brief form on the homepage
- `swift-digital-logo.png`: supplied logo used by the navigation and business structured data
- `index.html`: business details and package prices in JSON-LD structured data
- `styles.css`, `theme.js`: shared design and light/dark mode
- `robots.txt`, `sitemap.xml`: for search engines
- `CNAME`: custom domain

No build step. To publish, commit all files to the repository root.

## Changing prices

Update the cards and JSON-LD offers in `index.html`, the labels in `quote.html`, and the constants at the top of `quote.js` (plus the CMS label in `quote.js`).

## Still to add

Real client work and testimonials, with each client's written permission.
