# Portfolio: Custom Mockups for Every Service

Replace the generic Unsplash photos in the portfolio with purpose-made mockup images for each service we offer, and expand the project list so every service category has several entries.

## What changes

1. **Generate mockup images** (saved into `src/assets/portfolio/`) in a consistent visual style — dark navy backdrop, blue/purple lighting, orange accents — matching the site theme:
   - Web Development — 3 desktop browser mockups (e-commerce, real estate, SaaS landing)
   - Mobile Development — 3 phone mockups (healthcare, fitness, food delivery)
   - UI/UX Design — 2 dashboard / design-system mockups
   - Digital Marketing — 2 campaign / analytics mockups
   - Backend Development — 2 architecture / API dashboard mockups
   - Cloud & DevOps — 2 pipeline / monitoring mockups
   - Video Animation — 2 motion-graphics frames
   - Logo Design — 2 logo presentation boards
   - Branding — 2 brand identity boards
   - WordPress, Shopify, Wix, Webflow, Squarespace — 2 site mockups each
   - Premade Templates — 2 template grid mockups
   - Ebook Design — 2 ebook cover / spread mockups

   Roughly 35 images total, so every filter chip on `/portfolio` shows a full grid instead of one or two cards.

2. **Update `/portfolio`**: add the missing `cloud`, `ebook` categories to the filter list, add the new projects (title, description, tech stack, category, gradient) and point each at its generated mockup.

3. **Reuse the same mockups on the 16 service pages** so each service's Case Study cards show its own artwork instead of stock photos.

## Technical notes

- Images are generated with the image tool at 1024x768 (4:3, matching the existing portfolio card aspect ratio) and imported as ES6 asset imports in `src/pages/Portfolio.tsx`.
- Project data stays in a local array (no backend), moved into `src/data/portfolioProjects.ts` so the service pages can import the same entries for their case studies.
- No layout or interaction changes to the portfolio grid, filters, or lightbox modal.
