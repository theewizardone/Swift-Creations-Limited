# Swift Digital Website

A static site with a marketing homepage, instant quote calculator, and recommended tools page.

## What's in this folder

- `index.html`: Swift Digital homepage (services, packages, care plans, process, FAQ, contact)
- `quote.html` and `quote.js`: instant quote calculator
- `tools.html`: recommended tools page with affiliate links and disclosure (add new links here)
- `brief.js`: project brief form on the homepage
- The navigation wordmark is styled in `styles.css`
- `styles.css`, `theme.js`: shared design and light/dark mode
- `robots.txt`, `sitemap.xml`: for search engines
- `CNAME`: custom domain

No build step. To publish, commit all files to the repository root.

## Changing prices

Update three places together: the cards in `index.html`, the labels in `quote.html`, and the constants at the top of `quote.js` (plus the CMS label in `quote.js`).

## Still to add

Real client work and testimonials, with each client's written permission.
