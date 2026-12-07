# Portfolio monorepo

npm-workspaces monorepo for the portfolio site.

```
apps/web           Vite app: router, page templates, styles
packages/content   All copy and gallery data (edit this)
```

## Page structure

Portfolio (Home) → About → Section → Styling | Writing | Design, plus Contact.
Writing → Subko, LV, Fashion 2.0. Design → Graphic design, Book design, T-shirt design.

## Design galleries

`#graphic-design` (a stack of posters) and `#tshirt-design` (a 3D rail of T-shirts, built with three.js) are copied from the secondary portfolio.
Pictures live in `apps/web/public/assets` (`g-` = graphic, `t-` = T-shirt, `gd-title.webp` = heading). The lists are `graphicDesigns` and `tshirtDesigns` in `packages/content/index.js`.
Code: `apps/web/src/gallery.js`, `rack.js`, `railScene.js`, `garment.js`, `gallery.css`. The 3D code loads only when the T-shirt page opens.

## Commands

```
npm install
npm run dev       # local dev server
npm run build     # production build in apps/web/dist
npm run preview   # serve the build
npm run check     # validate content (unique slugs)
```

## Editing

- Text, names, contact details, article pages and gallery items: `packages/content/index.js`.
- Real images: put files in `apps/web/public/images/` and add `image: "./images/name.jpg"` to an item.
- Layout and look: `apps/web/src/styles.css`. Page templates: `apps/web/src/main.js`.
- To add a page under Writing or Design, add an entry to its list in the content package; the route is created for you.

Deploy `apps/web/dist` to any static host (Vercel: root directory `apps/web`, build `npm run build`, output `dist`).
