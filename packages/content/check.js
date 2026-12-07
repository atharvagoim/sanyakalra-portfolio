import { writing, design } from "./index.js";
const slugs = [...writing.pieces, ...design.disciplines].map((p) => p.slug);
const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
if (dupes.length) { console.error("Duplicate slugs:", dupes); process.exit(1); }
console.log(`Content OK: ${slugs.length} unique page slugs`);
