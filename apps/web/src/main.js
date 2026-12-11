import "./styles.css";
import "./gallery.css";
import { site, about, styling, writing, design, graphicDesigns, tshirtDesigns } from "@portfolio/content";
import { graphicHtml, mountGraphic, tshirtHtml, mountTshirts } from "./gallery.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const app = document.getElementById("content");
document.getElementById("logo").innerHTML = `${esc(site.name)}<i>.</i>`;

// The writing page picture, 1670 x 942. Each folder's outline, listed back to front.
const FOLDERS = [
  ["subko", "Subko", "M0 181H168C195 181 206 170 218 148L232 120C244 97 258 88 285 88H768C794 88 808 98 819 118L837 151C850 170 864 177 890 177H1670V942H0Z"],
  ["lv", "Louis Vuitton", "M88 942V470C88 440 120 416 155 416H866C892 416 903 408 915 386L936 349C948 328 962 319 988 319H1366C1392 319 1406 329 1417 349L1440 389C1453 411 1468 419 1495 419H1670V942Z"],
  ["fashion-2-0", "Fashion 2.0", "M0 652H349C376 652 388 642 399 620L413 594C425 572 440 562 468 562H850C875 562 886 573 896 592L912 624C924 644 940 652 970 652H1670V942H0Z"],
];
// The points along an outline (M, H, V, L, C).
const trace = (d) => {
  const points = [];
  let x = 0, y = 0;
  const to = (nx, ny) => { x = nx; y = ny; points.push([x, y]); };
  for (const [, cmd, rest] of d.matchAll(/([MHVLC])([^MHVLCZ]*)/g)) {
    const n = rest.trim().split(" ").map(Number);
    if (cmd === "H") to(n[0], y);
    else if (cmd === "V") to(x, n[0]);
    else if (cmd === "M" || cmd === "L") to(n[0], n[1]);
    else {
      const [x0, y0] = [x, y];
      for (let i = 1; i <= 10; i++) {
        const t = i / 10, u = 1 - t;
        const bend = (a, b, c, e) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * e;
        to(bend(x0, n[0], n[2], n[4]), bend(y0, n[1], n[3], n[5]));
      }
    }
  }
  return points;
};
// Layers are 962 tall: 20 spare below the picture, so the front folder can lift without leaving a gap.
const polygon = (points) => `polygon(${points.map(([x, y]) => `${(x / 16.7).toFixed(2)}% ${(y / 9.62).toFixed(2)}%`).join(",")})`;
// Each folder is cut to the part you can see: its own top edge, down to the top edge of the one in front.
// (Cutting any lower would lift a copy of the front folder too, and show its edge twice.)
const folders = () => {
  const tops = FOLDERS.map(([, , d]) => trace(d).filter(([, y]) => y < 942));
  const [back, middle, front] = tops;
  // Stop just short of the folder in front, so its lit rim is not carried up too.
  const under = (points) => points.map(([x, y]) => [x < 160 ? x - 5 : x, y - 10]).reverse();
  const shapes = [
    [...back, ...under(middle), [83, 642], [0, 642]],
    [[88, 642], ...middle, ...under(front.filter(([x]) => x > 88)), [88, 642]],
    [...front, [1670, 962], [0, 962]],
  ];
  return `<img class="full" src="/slides/folders.jpg" alt="" width="1670" height="942">
        ${FOLDERS.map(([slug, name], i) => `<a class="folder" href="#${slug}" aria-label="${name}" style="--shape:${polygon(shapes[i])}"><i></i><b></b></a>`).join("")}`;
};

// A crumb with an href is a link; the last one (no href) is the current page.
const crumbs = (trail) =>
  `<div class="crumbs">${trail.map(([label, href]) => (href ? `<a href="${href}">${label}</a>` : `<span>${label}</span>`)).join("")}</div>`;
// A label starting with "←" goes backwards: it is shown as the same "Back" button used everywhere.
const steps = (...btns) => `<div class="steps">${btns.map(([label, href, fill]) => label.startsWith("←")
  ? `<a class="btn back-btn" href="${href}">Back</a>`
  : `<a class="btn${fill ? " fill" : ""}" href="${href}">${label}</a>`).join("")}</div>`;
const note = (t) => `<div class="note">${t}</div>`;
const head = (kicker, title, blurb) => `<div class="ph-head"><div class="kicker">${kicker}</div><h1>${title}</h1><p>${blurb}</p></div>`;

const tiles = (items) =>
  `<div class="grid">${items
    .map((t) => {
      const art = t.image
        ? `<div class="art"><img src="${esc(t.image)}" alt="${esc(t.title)}" style="width:100%;height:100%;object-fit:cover"></div>`
        : `<div class="art ${t.variant}" role="img" aria-label="Placeholder for ${esc(t.title)}"></div>`;
      return `<figure class="tile">${art}<figcaption>${esc(t.title)}<span>${esc(t.tag)}</span></figcaption></figure>`;
    })
    .join("")}</div>`;

const titles = (list) => list.map((x) => esc(x.title)).join(" · ");


// Spiky starburst polygon points (alternating long/short radii with a little irregularity).
const burst = (cx, cy, ro, ri, n) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const r = i % 2 ? ri : ro * (i % 4 === 0 ? 1 : 0.8);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

// Round locker sticker with text running around the rim, optional smiley.
let ringId = 0;
const ring = (text, bg, fg, face, style) => {
  const id = `rp${ringId++}`;
  return `<div class="ring" style="${style}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="${bg}"/><circle cx="50" cy="50" r="45" fill="none" stroke="${fg}" stroke-width="1.2"/>
    <path id="${id}" d="M50 50m-35 0a35 35 0 1 1 70 0a35 35 0 1 1-70 0" fill="none"/>
    <text font-family="Archivo" font-weight="700" font-size="11" letter-spacing="1.6" fill="${fg}"><textPath href="#${id}">${text.repeat(2)}</textPath></text>
    ${face ? `<circle cx="40" cy="42" r="3" fill="${fg}"/><circle cx="60" cy="42" r="3" fill="${fg}"/><path d="M34 54q16 18 32 0" fill="none" stroke="${fg}" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M50 38l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="${fg}"/>`}</svg></div>`;
};

// The "Portfolio" lettering in white, placed in the cover artwork's own coordinates (the picture is a stencil).
const mirrorWord = (show, w, h, cx, cy, width) => {
  const height = width * 415 / 1061, x = cx - width / 2, y = cy - height / 2;
  const area = `x="${x}" y="${y}" width="${width}" height="${height}"`;
  return `<svg class="mirror ${show}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <mask id="word-${show}" maskUnits="userSpaceOnUse" ${area} style="mask-type:alpha"><image href="/slides/portfolio-word.png" ${area}/></mask>
    <g class="metal"><g mask="url(#word-${show})">
      <rect x="${x + 1.5}" y="${y + 1.5}" width="${width - 3}" height="${height - 3}" fill="#fff"/>
    </g></g>
  </svg>`;
};

// Shares a shoot's photos over binder spreads. A page holds four portraits; a landscape counts as two.
const album = (p) => {
  const photos = Array.from({ length: p.count }, (_, i) => ({ n: i + 1, wide: !!p.wide?.includes(i + 1) }));
  photos.sort((a, b) => a.wide - b.wide);
  const cost = (x) => (x.wide ? 2 : 1);
  let left = photos.reduce((sum, x) => sum + cost(x), 0);
  const pages = Array.from({ length: Math.ceil(left / 8) * 2 }, () => []);
  let next = 0;
  pages.forEach((page, i) => {
    const room = Math.ceil(left / (pages.length - i));
    let used = 0;
    while (next < photos.length && used + cost(photos[next]) <= room) {
      used += cost(photos[next]);
      page.push(photos[next++]);
    }
    left -= used;
  });
  return Array.from({ length: pages.length / 2 }, (_, i) => pages.slice(i * 2, i * 2 + 2));
};

const routes = {
  home: () => ({
    title: "Home",
    html: `<div class="deck">
      <section class="slide s-cover" aria-label="Sanya Kalra, 2026 – 2027, Portfolio">
        <div class="cv"><div class="berry d-only" aria-hidden="true" style="--n:0"><i class="glow" style="left:22.4%;top:22.2%;width:13.6%"></i><img class="cut" src="/slides/cover/wide-1-full.webp" alt="" style="left:16.771%;top:11.980%;width:11.273%;height:20.238%"><div class="lens" style="left:19.480%;top:19.894%;width:7.834%;height:10.000%;--dx:0.42cqw;--dy:-0.35cqw;--float:5.2s"><div class="box"><div class="win"><div class="see" style="left:-248.66%;top:-198.94%;width:1276.49%;height:1000.00%"><img src="/slides/cover/wide-1-full.webp" alt="" draggable="false" style="left:16.771%;top:11.980%;width:11.273%;height:20.238%"><img src="/slides/cover/wide-2-full.webp" alt="" draggable="false" style="left:46.291%;top:5.838%;width:7.746%;height:18.889%"><img src="/slides/cover/wide-3-full.webp" alt="" draggable="false" style="left:71.666%;top:9.581%;width:10.546%;height:27.540%"><img src="/slides/cover/wide-4-full.webp" alt="" draggable="false" style="left:71.229%;top:61.866%;width:12.691%;height:28.254%"><img src="/slides/cover/wide-5-full.webp" alt="" draggable="false" style="left:42.654%;top:66.954%;width:14.727%;height:28.095%"><img src="/slides/cover/wide-6-full.webp" alt="" draggable="false" style="left:16.480%;top:62.975%;width:11.891%;height:27.698%"></div></div><svg class="comets" viewBox="0 0 188 110" preserveAspectRatio="none"><path d="M0 0 H188 V110 H0 Z" pathLength="1000" style="--d:0.00s;--t:3.6s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:0.00s;--t:2.00s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:0.71s;--t:2.30s;--s:2.8cqw"></i></div></div></div><div class="berry d-only" aria-hidden="true" style="--n:1"><i class="glow" style="left:50.0%;top:15.3%;width:9.6%"></i><img class="cut" src="/slides/cover/wide-2-full.webp" alt="" style="left:46.291%;top:5.838%;width:7.746%;height:18.889%"><div class="lens" style="left:47.083%;top:13.151%;width:6.250%;height:8.000%;--dx:-0.28cqw;--dy:0.42cqw;--float:6.1s"><div class="box"><div class="win"><div class="see" style="left:-753.33%;top:-164.39%;width:1600.00%;height:1250.00%"><img src="/slides/cover/wide-1-full.webp" alt="" draggable="false" style="left:16.771%;top:11.980%;width:11.273%;height:20.238%"><img src="/slides/cover/wide-2-full.webp" alt="" draggable="false" style="left:46.291%;top:5.838%;width:7.746%;height:18.889%"><img src="/slides/cover/wide-3-full.webp" alt="" draggable="false" style="left:71.666%;top:9.581%;width:10.546%;height:27.540%"><img src="/slides/cover/wide-4-full.webp" alt="" draggable="false" style="left:71.229%;top:61.866%;width:12.691%;height:28.254%"><img src="/slides/cover/wide-5-full.webp" alt="" draggable="false" style="left:42.654%;top:66.954%;width:14.727%;height:28.095%"><img src="/slides/cover/wide-6-full.webp" alt="" draggable="false" style="left:16.480%;top:62.975%;width:11.891%;height:27.698%"></div></div><svg class="comets" viewBox="0 0 150 88" preserveAspectRatio="none"><path d="M0 0 H150 V88 H0 Z" pathLength="1000" style="--d:0.45s;--t:4.5s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:1.42s;--t:2.53s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:2.13s;--t:2.77s;--s:2.8cqw"></i></div></div></div><div class="berry d-only" aria-hidden="true" style="--n:2"><i class="glow" style="left:77.6%;top:23.3%;width:15.2%"></i><img class="cut" src="/slides/cover/wide-3-full.webp" alt="" style="left:71.666%;top:9.581%;width:10.546%;height:27.540%"><div class="lens" style="left:72.854%;top:16.660%;width:5.334%;height:18.909%;--dx:-0.42cqw;--dy:-0.28cqw;--float:6.8s"><div class="box"><div class="win"><div class="see" style="left:-1365.84%;top:-88.11%;width:1874.77%;height:528.85%"><img src="/slides/cover/wide-1-full.webp" alt="" draggable="false" style="left:16.771%;top:11.980%;width:11.273%;height:20.238%"><img src="/slides/cover/wide-2-full.webp" alt="" draggable="false" style="left:46.291%;top:5.838%;width:7.746%;height:18.889%"><img src="/slides/cover/wide-3-full.webp" alt="" draggable="false" style="left:71.666%;top:9.581%;width:10.546%;height:27.540%"><img src="/slides/cover/wide-4-full.webp" alt="" draggable="false" style="left:71.229%;top:61.866%;width:12.691%;height:28.254%"><img src="/slides/cover/wide-5-full.webp" alt="" draggable="false" style="left:42.654%;top:66.954%;width:14.727%;height:28.095%"><img src="/slides/cover/wide-6-full.webp" alt="" draggable="false" style="left:16.480%;top:62.975%;width:11.891%;height:27.698%"></div></div><svg class="comets" viewBox="0 0 128 208" preserveAspectRatio="none"><path d="M0 0 H128 V208 H0 Z" pathLength="1000" style="--d:0.90s;--t:5.4s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:2.84s;--t:3.06s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:0.65s;--t:3.24s;--s:2.8cqw"></i></div></div></div><div class="berry d-only" aria-hidden="true" style="--n:3"><i class="glow" style="left:77.6%;top:75.6%;width:16.0%"></i><img class="cut" src="/slides/cover/wide-4-full.webp" alt="" style="left:71.229%;top:61.866%;width:12.691%;height:28.254%"><div class="lens" style="left:72.770%;top:68.029%;width:5.834%;height:20.546%;--dx:0.35cqw;--dy:0.35cqw;--float:5.6s"><div class="box"><div class="win"><div class="see" style="left:-1247.34%;top:-331.11%;width:1714.09%;height:486.71%"><img src="/slides/cover/wide-1-full.webp" alt="" draggable="false" style="left:16.771%;top:11.980%;width:11.273%;height:20.238%"><img src="/slides/cover/wide-2-full.webp" alt="" draggable="false" style="left:46.291%;top:5.838%;width:7.746%;height:18.889%"><img src="/slides/cover/wide-3-full.webp" alt="" draggable="false" style="left:71.666%;top:9.581%;width:10.546%;height:27.540%"><img src="/slides/cover/wide-4-full.webp" alt="" draggable="false" style="left:71.229%;top:61.866%;width:12.691%;height:28.254%"><img src="/slides/cover/wide-5-full.webp" alt="" draggable="false" style="left:42.654%;top:66.954%;width:14.727%;height:28.095%"><img src="/slides/cover/wide-6-full.webp" alt="" draggable="false" style="left:16.480%;top:62.975%;width:11.891%;height:27.698%"></div></div><svg class="comets" viewBox="0 0 140 226" preserveAspectRatio="none"><path d="M0 0 H140 V226 H0 Z" pathLength="1000" style="--d:1.35s;--t:3.6s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:1.36s;--t:2.19s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:2.07s;--t:2.31s;--s:2.8cqw"></i></div></div></div><div class="berry d-only" aria-hidden="true" style="--n:4"><i class="glow" style="left:50.0%;top:81.2%;width:18.4%"></i><img class="cut" src="/slides/cover/wide-5-full.webp" alt="" style="left:42.654%;top:66.954%;width:14.727%;height:28.095%"><div class="lens" style="left:45.917%;top:78.058%;width:10.750%;height:13.636%;--dx:-0.35cqw;--dy:-0.42cqw;--float:6.4s"><div class="box"><div class="win"><div class="see" style="left:-427.13%;top:-572.44%;width:930.23%;height:733.35%"><img src="/slides/cover/wide-1-full.webp" alt="" draggable="false" style="left:16.771%;top:11.980%;width:11.273%;height:20.238%"><img src="/slides/cover/wide-2-full.webp" alt="" draggable="false" style="left:46.291%;top:5.838%;width:7.746%;height:18.889%"><img src="/slides/cover/wide-3-full.webp" alt="" draggable="false" style="left:71.666%;top:9.581%;width:10.546%;height:27.540%"><img src="/slides/cover/wide-4-full.webp" alt="" draggable="false" style="left:71.229%;top:61.866%;width:12.691%;height:28.254%"><img src="/slides/cover/wide-5-full.webp" alt="" draggable="false" style="left:42.654%;top:66.954%;width:14.727%;height:28.095%"><img src="/slides/cover/wide-6-full.webp" alt="" draggable="false" style="left:16.480%;top:62.975%;width:11.891%;height:27.698%"></div></div><svg class="comets" viewBox="0 0 258 150" preserveAspectRatio="none"><path d="M0 0 H258 V150 H0 Z" pathLength="1000" style="--d:1.80s;--t:4.5s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:2.78s;--t:2.72s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:0.59s;--t:2.78s;--s:2.8cqw"></i></div></div></div><div class="berry d-only" aria-hidden="true" style="--n:5"><i class="glow" style="left:22.4%;top:74.4%;width:14.4%"></i><img class="cut" src="/slides/cover/wide-6-full.webp" alt="" style="left:16.480%;top:62.975%;width:11.891%;height:27.698%"><div class="lens" style="left:17.730%;top:68.880%;width:5.750%;height:20.182%;--dx:0.42cqw;--dy:0.28cqw;--float:7.2s"><div class="box"><div class="win"><div class="see" style="left:-308.35%;top:-341.29%;width:1739.13%;height:495.49%"><img src="/slides/cover/wide-1-full.webp" alt="" draggable="false" style="left:16.771%;top:11.980%;width:11.273%;height:20.238%"><img src="/slides/cover/wide-2-full.webp" alt="" draggable="false" style="left:46.291%;top:5.838%;width:7.746%;height:18.889%"><img src="/slides/cover/wide-3-full.webp" alt="" draggable="false" style="left:71.666%;top:9.581%;width:10.546%;height:27.540%"><img src="/slides/cover/wide-4-full.webp" alt="" draggable="false" style="left:71.229%;top:61.866%;width:12.691%;height:28.254%"><img src="/slides/cover/wide-5-full.webp" alt="" draggable="false" style="left:42.654%;top:66.954%;width:14.727%;height:28.095%"><img src="/slides/cover/wide-6-full.webp" alt="" draggable="false" style="left:16.480%;top:62.975%;width:11.891%;height:27.698%"></div></div><svg class="comets" viewBox="0 0 138 222" preserveAspectRatio="none"><path d="M0 0 H138 V222 H0 Z" pathLength="1000" style="--d:2.25s;--t:5.4s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:1.30s;--t:3.25s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:2.01s;--t:3.25s;--s:2.8cqw"></i></div></div></div><img class="cut d-only" src="/slides/cover/wide-7.webp" alt="" style="position:absolute;left:2.455%;top:3.373%;width:9.455%;height:9.226%"><div class="berry m-only" aria-hidden="true" style="--n:0"><i class="glow" style="left:26.3%;top:23.6%;width:38.4%"></i><img class="cut" src="/slides/cover/tall-1-full.webp" alt="" style="left:10.251%;top:16.071%;width:32.205%;height:15.027%"><div class="lens" style="left:17.055%;top:21.909%;width:23.795%;height:7.406%;--dx:0.42cqw;--dy:-0.35cqw;--float:5.2s"><div class="box"><div class="win"><div class="see" style="left:-71.67%;top:-295.83%;width:420.26%;height:1350.26%"><img src="/slides/cover/tall-1-full.webp" alt="" draggable="false" style="left:10.251%;top:16.071%;width:32.205%;height:15.027%"><img src="/slides/cover/tall-2-full.webp" alt="" draggable="false" style="left:62.590%;top:15.158%;width:24.889%;height:15.495%"><img src="/slides/cover/tall-3-full.webp" alt="" draggable="false" style="left:39.743%;top:30.471%;width:21.128%;height:12.036%"><img src="/slides/cover/tall-4-full.webp" alt="" draggable="false" style="left:9.581%;top:60.655%;width:31.385%;height:13.622%"><img src="/slides/cover/tall-5-full.webp" alt="" draggable="false" style="left:59.718%;top:59.838%;width:30.290%;height:16.577%"><img src="/slides/cover/tall-6-full.webp" alt="" draggable="false" style="left:35.026%;top:78.530%;width:28.854%;height:14.306%"></div></div><svg class="comets" viewBox="0 0 232 137" preserveAspectRatio="none"><path d="M0 0 H232 V137 H0 Z" pathLength="1000" style="--d:0.00s;--t:3.6s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:0.00s;--t:2.00s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:0.71s;--t:2.30s;--s:2.8cqw"></i></div></div></div><div class="berry m-only" aria-hidden="true" style="--n:1"><i class="glow" style="left:75.0%;top:23.0%;width:28.8%"></i><img class="cut" src="/slides/cover/tall-2-full.webp" alt="" style="left:62.590%;top:15.158%;width:24.889%;height:15.495%"><div class="lens" style="left:65.051%;top:19.141%;width:12.513%;height:10.702%;--dx:-0.28cqw;--dy:0.42cqw;--float:6.1s"><div class="box"><div class="win"><div class="see" style="left:-519.87%;top:-178.85%;width:799.17%;height:934.40%"><img src="/slides/cover/tall-1-full.webp" alt="" draggable="false" style="left:10.251%;top:16.071%;width:32.205%;height:15.027%"><img src="/slides/cover/tall-2-full.webp" alt="" draggable="false" style="left:62.590%;top:15.158%;width:24.889%;height:15.495%"><img src="/slides/cover/tall-3-full.webp" alt="" draggable="false" style="left:39.743%;top:30.471%;width:21.128%;height:12.036%"><img src="/slides/cover/tall-4-full.webp" alt="" draggable="false" style="left:9.581%;top:60.655%;width:31.385%;height:13.622%"><img src="/slides/cover/tall-5-full.webp" alt="" draggable="false" style="left:59.718%;top:59.838%;width:30.290%;height:16.577%"><img src="/slides/cover/tall-6-full.webp" alt="" draggable="false" style="left:35.026%;top:78.530%;width:28.854%;height:14.306%"></div></div><svg class="comets" viewBox="0 0 122 198" preserveAspectRatio="none"><path d="M0 0 H122 V198 H0 Z" pathLength="1000" style="--d:0.45s;--t:4.5s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:1.42s;--t:2.53s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:2.13s;--t:2.77s;--s:2.8cqw"></i></div></div></div><div class="berry m-only" aria-hidden="true" style="--n:2"><i class="glow" style="left:50.0%;top:36.5%;width:23.2%"></i><img class="cut" src="/slides/cover/tall-3-full.webp" alt="" style="left:39.743%;top:30.471%;width:21.128%;height:12.036%"><div class="lens" style="left:41.590%;top:34.976%;width:17.641%;height:5.514%;--dx:-0.42cqw;--dy:-0.28cqw;--float:6.8s"><div class="box"><div class="win"><div class="see" style="left:-235.76%;top:-634.31%;width:566.86%;height:1813.57%"><img src="/slides/cover/tall-1-full.webp" alt="" draggable="false" style="left:10.251%;top:16.071%;width:32.205%;height:15.027%"><img src="/slides/cover/tall-2-full.webp" alt="" draggable="false" style="left:62.590%;top:15.158%;width:24.889%;height:15.495%"><img src="/slides/cover/tall-3-full.webp" alt="" draggable="false" style="left:39.743%;top:30.471%;width:21.128%;height:12.036%"><img src="/slides/cover/tall-4-full.webp" alt="" draggable="false" style="left:9.581%;top:60.655%;width:31.385%;height:13.622%"><img src="/slides/cover/tall-5-full.webp" alt="" draggable="false" style="left:59.718%;top:59.838%;width:30.290%;height:16.577%"><img src="/slides/cover/tall-6-full.webp" alt="" draggable="false" style="left:35.026%;top:78.530%;width:28.854%;height:14.306%"></div></div><svg class="comets" viewBox="0 0 172 102" preserveAspectRatio="none"><path d="M0 0 H172 V102 H0 Z" pathLength="1000" style="--d:0.90s;--t:5.4s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:2.84s;--t:3.06s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:0.65s;--t:3.24s;--s:2.8cqw"></i></div></div></div><div class="berry m-only" aria-hidden="true" style="--n:3"><i class="glow" style="left:25.0%;top:67.6%;width:36.8%"></i><img class="cut" src="/slides/cover/tall-4-full.webp" alt="" style="left:9.581%;top:60.655%;width:31.385%;height:13.622%"><div class="lens" style="left:16.795%;top:65.953%;width:22.564%;height:7.027%;--dx:0.35cqw;--dy:0.35cqw;--float:5.6s"><div class="box"><div class="win"><div class="see" style="left:-74.43%;top:-938.57%;width:443.18%;height:1423.08%"><img src="/slides/cover/tall-1-full.webp" alt="" draggable="false" style="left:10.251%;top:16.071%;width:32.205%;height:15.027%"><img src="/slides/cover/tall-2-full.webp" alt="" draggable="false" style="left:62.590%;top:15.158%;width:24.889%;height:15.495%"><img src="/slides/cover/tall-3-full.webp" alt="" draggable="false" style="left:39.743%;top:30.471%;width:21.128%;height:12.036%"><img src="/slides/cover/tall-4-full.webp" alt="" draggable="false" style="left:9.581%;top:60.655%;width:31.385%;height:13.622%"><img src="/slides/cover/tall-5-full.webp" alt="" draggable="false" style="left:59.718%;top:59.838%;width:30.290%;height:16.577%"><img src="/slides/cover/tall-6-full.webp" alt="" draggable="false" style="left:35.026%;top:78.530%;width:28.854%;height:14.306%"></div></div><svg class="comets" viewBox="0 0 220 130" preserveAspectRatio="none"><path d="M0 0 H220 V130 H0 Z" pathLength="1000" style="--d:1.35s;--t:3.6s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:1.36s;--t:2.19s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:2.07s;--t:2.31s;--s:2.8cqw"></i></div></div></div><div class="berry m-only" aria-hidden="true" style="--n:4"><i class="glow" style="left:75.0%;top:68.2%;width:36.0%"></i><img class="cut" src="/slides/cover/tall-5-full.webp" alt="" style="left:59.718%;top:59.838%;width:30.290%;height:16.577%"><div class="lens" style="left:62.795%;top:63.262%;width:14.359%;height:12.324%;--dx:-0.35cqw;--dy:-0.42cqw;--float:6.4s"><div class="box"><div class="win"><div class="see" style="left:-437.32%;top:-513.32%;width:696.43%;height:811.42%"><img src="/slides/cover/tall-1-full.webp" alt="" draggable="false" style="left:10.251%;top:16.071%;width:32.205%;height:15.027%"><img src="/slides/cover/tall-2-full.webp" alt="" draggable="false" style="left:62.590%;top:15.158%;width:24.889%;height:15.495%"><img src="/slides/cover/tall-3-full.webp" alt="" draggable="false" style="left:39.743%;top:30.471%;width:21.128%;height:12.036%"><img src="/slides/cover/tall-4-full.webp" alt="" draggable="false" style="left:9.581%;top:60.655%;width:31.385%;height:13.622%"><img src="/slides/cover/tall-5-full.webp" alt="" draggable="false" style="left:59.718%;top:59.838%;width:30.290%;height:16.577%"><img src="/slides/cover/tall-6-full.webp" alt="" draggable="false" style="left:35.026%;top:78.530%;width:28.854%;height:14.306%"></div></div><svg class="comets" viewBox="0 0 140 228" preserveAspectRatio="none"><path d="M0 0 H140 V228 H0 Z" pathLength="1000" style="--d:1.80s;--t:4.5s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:2.78s;--t:2.72s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:0.59s;--t:2.78s;--s:2.8cqw"></i></div></div></div><div class="berry m-only" aria-hidden="true" style="--n:5"><i class="glow" style="left:50.0%;top:85.8%;width:33.6%"></i><img class="cut" src="/slides/cover/tall-6-full.webp" alt="" style="left:35.026%;top:78.530%;width:28.854%;height:14.306%"><div class="lens" style="left:36.666%;top:83.971%;width:21.743%;height:6.702%;--dx:0.42cqw;--dy:0.28cqw;--float:7.2s"><div class="box"><div class="win"><div class="see" style="left:-168.63%;top:-1252.92%;width:459.92%;height:1492.09%"><img src="/slides/cover/tall-1-full.webp" alt="" draggable="false" style="left:10.251%;top:16.071%;width:32.205%;height:15.027%"><img src="/slides/cover/tall-2-full.webp" alt="" draggable="false" style="left:62.590%;top:15.158%;width:24.889%;height:15.495%"><img src="/slides/cover/tall-3-full.webp" alt="" draggable="false" style="left:39.743%;top:30.471%;width:21.128%;height:12.036%"><img src="/slides/cover/tall-4-full.webp" alt="" draggable="false" style="left:9.581%;top:60.655%;width:31.385%;height:13.622%"><img src="/slides/cover/tall-5-full.webp" alt="" draggable="false" style="left:59.718%;top:59.838%;width:30.290%;height:16.577%"><img src="/slides/cover/tall-6-full.webp" alt="" draggable="false" style="left:35.026%;top:78.530%;width:28.854%;height:14.306%"></div></div><svg class="comets" viewBox="0 0 212 124" preserveAspectRatio="none"><path d="M0 0 H212 V124 H0 Z" pathLength="1000" style="--d:2.25s;--t:5.4s"/></svg><b>★</b><b>★</b><i class="tw" style="left:0;top:0;--d:1.30s;--t:3.25s;--s:2.8cqw"></i><i class="tw" style="left:100%;top:100%;--d:2.01s;--t:3.25s;--s:2.8cqw"></i></div></div></div><img class="cut m-only" src="/slides/cover/tall-7.webp" alt="" style="position:absolute;left:9.402%;top:4.775%;width:32.906%;height:7.523%">${mirrorWord("d-only", 1920, 880, 960, 432, 650)}${mirrorWord("m-only", 780, 1480, 390, 752, 620)}</div>
      </section>
      <section class="slide s-photo" aria-label="About Sanya">
        <img class="me" src="/slides/photo.jpg" alt="Sanya Kalra" width="1210" height="1613">
        <img class="clip" src="/slides/clip.png" alt="" width="331" height="336">
        <div class="bio">
          <h2>about me</h2>
          <p>“I am a Fashion Communication student with a keen interest in fashion styling, creative direction, copywriting, editorial, photography, and visual storytelling.</p>
          <p>I conceptualise creative shoots, develop content, and explore brand identities across digital and visual platforms. I am passionate about fashion journalism and editorial storytelling.”</p>
          <span class="tl">tools i use</span>
          <div class="tools" role="img" aria-label="Photoshop, Illustrator, InDesign, Canva, Premiere Pro, Lightroom"><i style="left:0.000%;background-position:0.000% 0;--i:0"></i><i style="left:16.386%;background-position:19.653% 0;--i:1"></i><i style="left:33.012%;background-position:39.595% 0;--i:2"></i><i style="left:49.880%;background-position:59.827% 0;--i:3"></i><i style="left:66.506%;background-position:79.769% 0;--i:4"></i><i style="left:83.373%;background-position:100.000% 0;--i:5"></i></div>
        </div>
      </section>
      <nav class="slide s-icons" aria-label="Sections">
        <a class="it tee" href="#styling" style="--l:5.1cqw"><i class="mk sh" style="background-image:url(/home/tee-shadow.jpg);-webkit-mask-image:url(/home/tee-shadow-mask.png);mask-image:url(/home/tee-shadow-mask.png)"></i><i class="mk ic" style="background-image:url(/home/tee.jpg);-webkit-mask-image:url(/home/tee-mask.png);mask-image:url(/home/tee-mask.png)"></i><span>Styling</span></a>
        <a class="it type" href="#writing" style="--l:35.6cqw"><i class="mk sh" style="background-image:url(/home/typewriter-shadow.jpg);-webkit-mask-image:url(/home/typewriter-shadow-mask.png);mask-image:url(/home/typewriter-shadow-mask.png)"></i><i class="mk ic" style="background-image:url(/home/typewriter.jpg);-webkit-mask-image:url(/home/typewriter-mask.png);mask-image:url(/home/typewriter-mask.png)"></i><span>Writing</span></a>
        <a class="it disc" href="#design" style="--l:65.1cqw"><i class="mk sh" style="background-image:url(/home/vinyl-shadow.jpg);-webkit-mask-image:url(/home/vinyl-shadow-mask.png);mask-image:url(/home/vinyl-shadow-mask.png)"></i><i class="mk ic" style="background-image:url(/home/vinyl.jpg);-webkit-mask-image:url(/home/vinyl-mask.png);mask-image:url(/home/vinyl-mask.png)"></i><span>Design</span></a>
      </nav>
      <section class="slide s-contact" aria-label="Contact">
        <h2>Contact me</h2>
        <div class="cts">
          <a class="ct" href="tel:${site.contact.phone.replace(/\s/g, "")}"><i><svg viewBox="0 0 24 24" fill="none" stroke="#f4efe6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg></i><span>Call</span><b>${esc(site.contact.phone)}</b></a>
          <a class="ct" href="mailto:${esc(site.contact.email)}"><i><svg viewBox="0 0 24 24" fill="none" stroke="#f4efe6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6.5L20.5 7"/></svg></i><span>Email</span><b>${esc(site.contact.email)}</b></a>
          <a class="ct" href="${esc(site.contact.instagramUrl)}" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24" fill="none" stroke="#f4efe6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="#f4efe6"/></svg></i><span>Instagram</span><b>${esc(site.contact.instagram)}</b></a>
        </div>
      </section>
    </div>`,
  }),

  about: () => ({
    title: "About me",
    html: `${crumbs([["Portfolio", "#home"], ["About"]])}
      <div class="about"><div><div class="kicker">About me</div><h1>${esc(about.headline)}</h1><div class="portrait" role="img" aria-label="Placeholder for a portrait">Portrait</div></div>
      <div class="copy">${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <dl class="facts">${about.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${note("Sample bio. Replace with your own story, degree and experience.")}</div></div>
      ${steps(["← Home", "#home"], ["See the work →", "#home", true])}`,
  }),

  styling: () => {
    const photo = (src, alt, cls = "") => `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" tabindex="0" role="button" loading="lazy">`;
    // Each shoot is a chapter: a name and its binder spreads.
    const first = Math.max(1, Math.ceil(styling.photos.length / 9));
    const chapters = [
      {
        title: styling.shoot,
        about: styling.shootAbout,
        // Nine pictures to a spread: four on the left page, five overlapping on the right.
        spreads: Array.from({ length: first }, (_, p) => ({
          cls: "",
          inner: Array.from({ length: 9 }, (_, i) => {
            const src = styling.photos[p * 9 + i];
            return src ? photo(src, `${styling.shoot}, photo ${p * 9 + i + 1}`) : `<span class="gx-empty"></span>`;
          }).join(""),
        })),
      },
      ...(styling.projects || []).map((project) => ({
        title: project.title,
        about: project.about,
        spreads: album(project).map((pages) => ({
          cls: " gx-album",
          inner: pages.map((page, side) => `<div class="gx-page ${side ? "r" : "l"} n${page.length}">${page.map((x) => photo(`/styling/${project.folder}/${x.n}.jpg`, `${project.title}, photo ${x.n}`, x.wide ? "wide" : "")).join("")}</div>`).join(""),
        })),
      })),
    ];
    const label = (i) => `Chapter ${i + 1} · ${chapters[i].title}`;
    return {
      title: styling.title,
      gallery: true,
      // One chapter is open at a time; a photo opens on its own, with the chapter named under it.
      mount: (root) => {
        const sections = [...root.querySelectorAll(".gx-chapter")];
        const tabs = [...root.querySelectorAll(".gx-shoots button")];
        const viewer = root.querySelector(".gx-viewer");
        const large = viewer.querySelector("img");
        const caption = viewer.querySelector("figcaption");
        let open = 0;
        let shots = [];
        let at = 0;
        const wide = matchMedia("(min-width: 701px)");
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const where = chapters.map(() => 0); // the spread open in each chapter
        let busy = false;
        let timer = 0;
        const spreadsOf = (n) => [...sections[n].querySelectorAll(".gx-pages > .gx-spread")];
        // arrows and the "spread x of y" line, for the chapter on show
        const refresh = () => {
          const n = spreadsOf(open).length, i = where[open];
          const paged = wide.matches && n > 1;
          const count = sections[open].querySelector(".gx-count");
          count.textContent = paged ? `Spread ${i + 1} of ${n}` : "";
          const [prev, next] = sections[open].querySelectorAll(".gx-side button");
          prev.disabled = open === 0 && (!paged || i === 0);
          next.disabled = open === chapters.length - 1 && (!paged || i === n - 1);
        };
        const land = (n, i) => spreadsOf(n).forEach((s, k) => s.classList.toggle("on", k === i));
        // turn a page inside the chapter; false when there is no further page to turn to
        const turn = (dir) => {
          const list = spreadsOf(open), from = where[open], to = from + dir;
          if (!wide.matches || to < 0 || to >= list.length) return false;
          if (busy) return true;
          if (calm) { where[open] = to; land(open, to); refresh(); return true; }
          busy = true;
          const cur = list[from], next = list[to];
          const pages = sections[open].querySelector(".gx-pages");
          const leaf = document.createElement("div");
          leaf.className = `gx-leaf ${dir > 0 ? "right" : "left"}`;
          leaf.setAttribute("aria-hidden", "true");
          const face = (kind, page) => {
            const f = document.createElement("div");
            f.className = `face ${kind}`;
            const copy = page.cloneNode(true);
            copy.querySelectorAll("img").forEach((img) => { img.loading = "eager"; img.removeAttribute("tabindex"); img.removeAttribute("role"); });
            f.append(copy);
            return f;
          };
          // a page's front is the half it is leaving; its back is the half of the next spread it reveals
          leaf.append(face("front", cur.querySelector(dir > 0 ? ".gx-page.r" : ".gx-page.l")), face("back", next.querySelector(dir > 0 ? ".gx-page.l" : ".gx-page.r")));
          // the leaf is exactly as big as one page of the notebook, measured rather than guessed
          const w = cur.offsetWidth, h = cur.offsetHeight;
          Object.assign(leaf.style, { width: `${w / 2}px`, height: `${h}px`, top: `${cur.offsetTop}px`, left: `${cur.offsetLeft + (dir > 0 ? w / 2 : 0)}px` });
          pages.append(leaf);
          const edge = "-60px";
          const finish = () => {
            clearTimeout(timer);
            leaf.removeEventListener("transitionend", ended);
            cur.style.clipPath = next.style.clipPath = "";
            cur.classList.remove("on");
            where[open] = to;
            refresh();
            // keep the leaf until the new spread has been painted, so nothing flashes
            setTimeout(() => { leaf.remove(); busy = false; }, 60);
          };
          const ended = (e) => { if (e.target === leaf && e.propertyName === "transform") finish(); };
          // every picture on the leaf is decoded before it moves, or a page could turn up blank
          const ready = Promise.all([...leaf.querySelectorAll("img"), ...next.querySelectorAll("img")].map((img) => (img.decode ? img.decode().catch(() => {}) : null)));
          Promise.race([ready, new Promise((go) => setTimeout(go, 800))]).then(() => {
            // the old spread keeps the half that stays put, the new one the half that is being uncovered
            cur.style.clipPath = dir > 0 ? `inset(${edge} 50% ${edge} ${edge})` : `inset(${edge} ${edge} ${edge} 50%)`;
            next.style.clipPath = dir > 0 ? `inset(${edge} ${edge} ${edge} 50%)` : `inset(${edge} 50% ${edge} ${edge})`;
            next.classList.add("on");
            void leaf.offsetWidth;
            setTimeout(() => {
              leaf.classList.add("go");
              leaf.addEventListener("transitionend", ended);
              timer = setTimeout(finish, 1500);
            }, 40);
          });
          return true;
        };
        const show = (i) => {
          open = (i + chapters.length) % chapters.length;
          refresh();
          sections.forEach((s, n) => (s.hidden = n !== open));
          tabs.forEach((t, n) => (n === open ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current")));
          // on phones the chapter list is a sideways strip: keep the open one in the middle
          const strip = tabs[open].parentElement;
          strip.scrollLeft = tabs[open].offsetLeft - (strip.clientWidth - tabs[open].offsetWidth) / 2;
        };
        const view = (i) => {
          at = (i + shots.length) % shots.length;
          large.src = shots[at].getAttribute("src");
          large.alt = shots[at].alt;
          caption.innerHTML = `<b>${esc(label(open))}</b><span>Photo ${at + 1} of ${shots.length}</span>`;
        };
        const preview = (img) => {
          shots = [...sections[open].querySelectorAll(".gx-spread img")];
          view(shots.indexOf(img));
          viewer.showModal();
        };
        const click = (e) => {
          const step = e.target.closest("button[data-step]");
          if (step && !step.closest(".gx-viewer")) {
            const dir = Number(step.dataset.step);
            // the arrows turn the pages first, then carry on into the next (or previous) chapter
            if (!turn(dir) && !busy && open + dir >= 0 && open + dir < chapters.length) {
              show(open + dir);
              where[open] = dir > 0 ? 0 : Math.max(0, spreadsOf(open).length - 1);
              land(open, where[open]);
              refresh();
            }
            return;
          }
          const tab = e.target.closest("button[data-chapter]");
          if (tab) {
            show(Number(tab.dataset.chapter));
            if (!tab.closest(".gx-shoots")) root.querySelector(".gx-shoots").scrollIntoView({ behavior: "smooth" });
            return;
          }
          const img = e.target.closest(".gx-spread img");
          if (img) return preview(img);
          const pick = e.target.closest("button[data-view]");
          if (pick) return view(at + Number(pick.dataset.view));
          // a click beside the photo closes the preview
          if (e.target === viewer || e.target.matches(".gx-viewer figure")) viewer.close();
        };
        const key = (e) => {
          if (viewer.open && e.key === "ArrowRight") view(at + 1);
          else if (viewer.open && e.key === "ArrowLeft") view(at - 1);
          else if (!viewer.open && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.altKey && !e.ctrlKey && !e.metaKey) sections[open].querySelector(`.gx-side.${e.key === "ArrowRight" ? "next" : "prev"} button`).click();
          else if (!viewer.open && (e.key === "Enter" || e.key === " ") && e.target.matches?.(".gx-spread img")) {
            e.preventDefault();
            preview(e.target);
          }
        };
        // With an odd number of upright photos, the last is centred on phones instead of leaving a gap.
        root.querySelectorAll(".gx-spread").forEach((spread) => {
          const upright = spread.querySelectorAll("img:not(.wide)");
          const count = upright.length - (spread.matches(".gx-album") ? 0 : 1);
          if (count % 2) upright[upright.length - 1].classList.add("lone");
        });
        root.addEventListener("click", click);
        addEventListener("keydown", key);
        // Steps inside the preview by swiping, on touch screens.
        let from = null;
        viewer.addEventListener("pointerdown", (e) => (from = e.clientX));
        viewer.addEventListener("pointerup", (e) => {
          if (from !== null && Math.abs(e.clientX - from) > 50) view(at + (e.clientX < from ? 1 : -1));
          from = null;
        });
        wide.addEventListener("change", refresh);
        show(0);
        return () => {
          clearTimeout(timer);
          wide.removeEventListener("change", refresh);
          root.removeEventListener("click", click);
          removeEventListener("keydown", key);
        };
      },
      html: `<div class="gx-binder">
        <a class="gx-back" href="#home">Back</a>
        <h1>${esc(styling.title)}</h1>
        <nav class="gx-shoots" aria-label="Chapters">${chapters.map((c, i) => `<button type="button" data-chapter="${i}"><small>Chapter ${i + 1}</small>${esc(c.title)}</button>`).join("")}</nav>
        ${chapters.map((c, i) => `<div class="gx-chapter"${i ? " hidden" : ""}>
          <h2><small>Chapter ${i + 1}</small>${esc(c.title)}</h2>
          <div class="gx-reading">
            <div class="gx-side prev"><button type="button" data-step="-1" aria-label="Previous pages">‹</button></div>
            <div class="gx-pages">${c.spreads.map((s, n) => `<section class="gx-spread${s.cls}${n ? "" : " on"}">
              ${s.inner}<i></i><i></i><i></i>
            </section>`).join("")}</div>
            <div class="gx-side next"><button type="button" data-step="1" aria-label="Next pages">›</button></div>
          </div>
          <p class="gx-count"></p>
          ${c.about ? `<div class="gx-about">${c.about.map((p, n) => `<p${!n && p.length < 260 ? ` class="lead"` : ""}>${esc(p)}</p>`).join("")}</div>` : ""}
        </div>`).join("")}
        <dialog class="gx-viewer" aria-label="Photo preview">
          <form method="dialog"><button>Close</button></form>
          <figure><img src="data:," alt=""><figcaption></figcaption></figure>
          <button type="button" class="prev" data-view="-1" aria-label="Previous photo">‹</button>
          <button type="button" class="next" data-view="1" aria-label="Next photo">›</button>
        </dialog>
      </div>`,
    };
  },

  writing: () => ({
    title: writing.title,
    html: `<div class="folders-page">
      <a class="back" href="#home">Back</a>
      <h1 class="sr">Writing</h1>
      <section class="slide s-folders">
        ${folders()}
      </section>
      <nav class="m-folders" aria-label="Writing">${FOLDERS.map(([slug, name], i) => `<a href="#${slug}"><span>${esc(name)}</span><b>0${i + 1}</b><em>Open ›</em></a>`).join("")}</nav>
    </div>`,
  }),

  // Laid out like the home page's sections: an object in a thin white square, its name underneath.
  design: () => {
    const objects = {
      "graphic-design": "/assets/icon-apps.webp",
      "book-design": "/assets/icon-book-open.webp",
      "tshirt-design": "/assets/icon-shirt.webp",
    };
    return {
      title: design.title,
      gallery: true,
      html: `<div class="gx-sections">
        <a class="gx-back" href="#home">Back</a>
        <h1>${esc(design.title)}</h1>
        <nav aria-label="${esc(design.title)}">${design.disciplines.map((d) => `<a class="${esc(d.slug)}" href="#${d.slug}">
          <span class="gx-square"><img src="${esc(objects[d.slug])}" alt=""></span>
          <b>${esc(d.title)}</b>
        </a>`).join("")}</nav>
      </div>`,
    };
  },

  contact: () => ({
    title: "Contact me",
    html: `${crumbs([["Portfolio", "#home"], ["About", "#about"], ["Contact"]])}
      <div class="contact"><div class="kicker">Contact me</div><h1>Let's work together.</h1>
      <div class="list">
        <div class="row"><span>Email</span><b id="mail">${esc(site.contact.email)}</b><button class="btn" id="copy" type="button">Copy</button></div>
        <div class="row"><span>Phone</span><b>${esc(site.contact.phone)}</b><span></span></div>
        <div class="row"><span>Instagram</span><b>${esc(site.contact.instagram)}</b><span></span></div>
        <div class="row"><span>Based in</span><b>${esc(site.contact.city)}</b><span></span></div>
      </div></div>
      ${steps(["← Back to work", "#home"], ["Home", "#home"])}`,
  }),
};

// Writing articles: one route per piece, with prev/next through the list.
writing.pieces.forEach((p, i) => {
  const next = writing.pieces[i + 1];
  routes[p.slug] = () => ({
    title: p.title,
    nav: "sections",
    html: `${crumbs([["Portfolio", "#home"], ["Writing", "#writing"], [esc(p.title)]])}
      <article class="article"><div class="kicker">Writing · ${esc(p.kind)}</div><h1>${esc(p.title)}</h1>
      <p class="dek">${esc(p.dek)}</p>
      <div class="meta"><span>${esc(p.publication)}</span><span>${esc(p.date)}</span><span>${esc(p.readTime)}</span></div>
      <div class="body" style="margin-top:28px">${p.body.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      ${note("Sample text. Paste your article or link to the published piece.")}</article>
      ${steps(["← All writing", "#writing"], next ? [`Next: ${esc(next.title)} →`, `#${next.slug}`, true] : ["Next: Design →", "#design", true])}`,
  });
});

// A piece with a list of posts shows them as Instagram previews instead of an article.
writing.pieces.filter((p) => p.work).forEach((p) => {
  routes[p.slug] = () => ({
    title: p.title,
    nav: "sections",
    gallery: true,
    mount: (root) => {
      const toggle = (e) => {
        const cover = e.target.closest("button[data-read]");
        if (cover) return root.querySelector(`#${cover.dataset.read}`).showModal();
        // A click on the dimmed area around the pages closes the reader.
        if (e.target.matches("dialog.gx-reader")) return e.target.close();
        const tag = e.target.closest("button[aria-controls]");
        if (!tag) return;
        const open = tag.getAttribute("aria-expanded") !== "true";
        tag.closest("li").querySelectorAll("button[aria-controls]").forEach((other) => {
          const show = other === tag && open;
          other.setAttribute("aria-expanded", String(show));
          root.querySelector(`#${other.getAttribute("aria-controls")}`).hidden = !show;
        });
      };
      root.addEventListener("click", toggle);
      return () => root.removeEventListener("click", toggle);
    },
    html: `<div class="gx-work">
      <a class="gx-back" href="#writing">Back</a>
      <h1>${p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.title)}">` : esc(p.title)}</h1>
      <ul class="gx-posts">${p.work.map((w) => `<li>
        <div class="gx-embed${w.fill ? " fill" : ""}"><iframe src="https://www.instagram.com/p/${esc(w.post)}/embed/" title="${esc(p.title)} Instagram post: ${esc(w.roles.join(", "))}" loading="lazy" scrolling="no"></iframe></div>
        <div class="gx-role">
          <span>My role</span>
          <p>${w.roles.map((r) => {
            const kind = r === "Copywriting" && w.copy ? "copy" : r === "Script writing" && w.script ? "script" : "";
            return kind
              ? `<button type="button" class="gx-drop ${kind}" aria-expanded="false" aria-controls="${kind}-${esc(w.post)}">${esc(r)}</button>`
              : `<b>${esc(r)}</b>`;
          }).join("")}</p>
          ${w.note ? `<em>${esc(w.note)}</em>` : ""}
        </div>
        ${w.script ? `<div class="gx-sheet script" id="script-${esc(w.post)}" hidden>
          <header><b>Script</b><span>${esc(p.title)}</span></header>
          <div class="gx-lines" tabindex="0" role="region" aria-label="The script">${esc(w.script)}</div>
        </div>` : ""}
        ${w.copy ? `<div class="gx-sheet copy" id="copy-${esc(w.post)}" hidden>
          <header><b>The copy</b><span>${esc(p.title)}</span></header>
          <div class="gx-lines" tabindex="0" role="region" aria-label="The copy">${esc(w.copy)}</div>
        </div>` : ""}
        <a href="https://www.instagram.com/p/${esc(w.post)}/" target="_blank" rel="noopener">View on Instagram</a>
      </li>`).join("")}</ul>
      ${p.newsletters ? `<section class="gx-news">
        <h2>Newsletters</h2>
        <div>${p.newsletters.map((n) => `<button type="button" data-read="news-${esc(n.folder)}">
          <img src="/newsletters/${esc(n.folder)}/1.jpg" alt="" loading="lazy">
          <span>${esc(n.title)}</span>
        </button>`).join("")}</div>
      </section>
      ${p.newsletters.map((n) => `<dialog class="gx-reader" id="news-${esc(n.folder)}" aria-label="${esc(n.title)} newsletter">
        <form method="dialog"><button>Close</button></form>
        ${Array.from({ length: n.pages }, (_, i) => `<img src="/newsletters/${esc(n.folder)}/${i + 1}.jpg" alt="${esc(n.title)}, page ${i + 1} of ${n.pages}" width="1100" height="1556" loading="lazy">`).join("")}
      </dialog>`).join("")}` : ""}
    </div>`,
  });
});

// A piece with a campaign shows each deliverable in turn, with the role played on it.
writing.pieces.filter((p) => p.campaign).forEach((p) => {
  const c = p.campaign;
  const picture = (x) => `<img src="${esc(x.img)}" alt="${esc(x.alt)}" loading="lazy">`;
  const heading = (title, roles) => `<header>
    <h2>${esc(title)}</h2>
    <div class="gx-role"><span>My role</span><p>${roles.map((r) => `<b>${esc(r)}</b>`).join("")}</p></div>
  </header>`;
  routes[p.slug] = () => ({
    title: c.heading,
    nav: "sections",
    gallery: true,
    html: `<div class="gx-campaign">
      <a class="gx-back" href="#writing">Back</a>
      <h1>${esc(c.heading)}</h1>
      <p class="gx-note">${esc(c.disclaimer || "")}</p>
      ${c.mails.map((m) => `<section>${heading(m.title, m.roles)}
        <article class="gx-mail">${picture(m)}<h3>Subject: ${esc(m.subject)}</h3><p>${esc(m.body)}</p></article>
      </section>`).join("")}
      ${c.messages.map((m) => `<section class="gx-card">${heading(m.title, m.roles)}${picture(m)}</section>`).join("")}
      <section>${heading(c.inviteHeading, c.inviteRoles)}
        <div class="gx-invites">${c.invites.map(picture).join("")}</div>
      </section>
      <section>${heading(c.teaserHeading, c.teaserRoles)}
        ${c.teasers.map((t) => `<figure>${picture(t)}<figcaption>${esc(t.caption)}</figcaption></figure>`).join("")}
      </section>
    </div>`,
  });
});

// A piece that is a website shows the site, then what it is and the vision behind it.
writing.pieces.filter((p) => p.site).forEach((p) => {
  const s = p.site;
  routes[p.slug] = () => ({
    title: p.title,
    nav: "sections",
    gallery: true,
    mount: (root) => {
      const view = root.querySelector(".gx-browser .view");
      const button = root.querySelector("[data-zoom]");
      const toggle = () => {
        const on = view.classList.toggle("zoomed");
        button.setAttribute("aria-pressed", String(on));
        button.textContent = on ? "Zoom out" : "Zoom in";
      };
      button.addEventListener("click", toggle);
      // drag the page around with the mouse, like a phone screen
      let grab = null;
      view.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") grab = { x: e.clientX, y: e.clientY, left: view.scrollLeft, top: view.scrollTop }; });
      addEventListener("pointermove", (e) => { if (grab) { view.scrollLeft = grab.left - (e.clientX - grab.x); view.scrollTop = grab.top - (e.clientY - grab.y); } });
      addEventListener("pointerup", () => (grab = null));
      return () => button.removeEventListener("click", toggle);
    },
    html: `<div class="gx-site">
      <a class="gx-back" href="#writing">Back</a>
      <h1>${esc(p.title)}</h1>
      <p class="label">${esc(s.label)}</p>
      <div class="gx-browser">
        <div class="bar"><i></i><i></i><i></i><span>fashion2.0</span><button type="button" data-zoom aria-pressed="false">Zoom in</button></div>
        <div class="view" tabindex="0" role="region" aria-label="${esc(s.alt)}. Scroll to explore."><img src="${esc(s.image)}" alt="" draggable="false"></div>
        <p class="hint">Scroll inside the window to explore the site</p>
      </div>
      <section class="gx-story">
        <h2>About</h2>
        ${s.about.map((t) => `<p>${esc(t)}</p>`).join("")}
      </section>
      <section class="gx-vision">
        <h2>Vision</h2>
        <img src="${esc(s.visionImage)}" alt="Vision slide: ${esc(s.vision.join(" "))}">
      </section>
    </div>`,
  });
});

// Design disciplines: one route per discipline, with prev/next.
design.disciplines.forEach((d, i) => {
  const next = design.disciplines[i + 1];
  routes[d.slug] = () => ({
    title: d.title,
    nav: "sections",
    html: `${crumbs([["Portfolio", "#home"], ["Design", "#design"], [esc(d.title)]])}
      ${head(`Design · 0${i + 1}`, esc(d.title), esc(d.lead))}${tiles(d.items)}${note("Placeholder tiles. Swap in your projects.")}
      ${steps(["← All design", "#design"], next ? [`Next: ${esc(next.title)} →`, `#${next.slug}`, true] : ["Contact →", "#contact", true])}`,
  });
});

// A discipline with a book shows it as a double-page book whose pages turn.
const bookShelf = design.disciplines.find((d) => d.books);
routes[bookShelf.slug] = () => ({
  title: bookShelf.title,
  nav: "sections",
  gallery: true,
  html: `<div class="gx-sections gx-shelf">
    <a class="gx-back" href="#design">Back</a>
    <h1>${esc(bookShelf.title)}</h1>
    <nav aria-label="${esc(bookShelf.title)}">${bookShelf.books.map((b) => `<a href="#${b.slug}">
      <span class="gx-square"><img src="${esc(b.cover)}" alt=""></span>
      <b>${esc(b.title)}</b>
    </a>`).join("")}</nav>
  </div>`,
});

bookShelf.books.forEach((d) => {
  const { folder, skip = [] } = d.book;
  // the spreads that stay in the book, as numbers in the PDF (counted from 0)
  const order = Array.from({ length: d.book.spreads }, (_, n) => n).filter((n) => !skip.includes(n + 1));
  const spreads = order.length;
  // a book whose pages are not square says how big a page is; the shelf default is a 2:1 spread
  const bookShape = d.book.page ? `--spread:${d.book.page[0] * 2} / ${d.book.page[1]};--w:${(d.book.page[0] * 2) / d.book.page[1]};--one:${d.book.page[0]} / ${d.book.page[1]};--onew:${d.book.page[0] / d.book.page[1]}` : "";
  const url = (n) => `${folder}${String(order[n] + 1).padStart(2, "0")}.jpg`;
  routes[d.slug] = () => ({
    title: d.title,
    nav: "sections",
    gallery: true,
    html: `<div class="gx-flip">
      <a class="gx-back" href="#${bookShelf.slug}">Back</a>
      <h1>${esc(d.title)}</h1>
      <div class="stage">
        <button type="button" class="turn prev" aria-label="Previous pages">‹</button>
        <div class="book" style="${bookShape}" tabindex="0" role="group" aria-label="${esc(d.title)}: press the arrow keys, or click or swipe, to turn the pages"></div>
        <button type="button" class="turn next" aria-label="Next pages">›</button>
      </div>
      <p class="count"></p>
    </div>`,
    mount: (root) => {
      const book = root.querySelector(".book");
      const count = root.querySelector(".count");
      const prev = root.querySelector(".turn.prev");
      const next = root.querySelector(".turn.next");
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const single = matchMedia("(max-width: 700px) and (orientation: portrait)");
      let at = 0; // a spread, or in single-page mode a page (two to a spread)
      let busy = false;
      let timer = 0;
      // COVER PAGE and BACK PAGE are placeholders: the book opens and closes on a single page
      const pages = Array.from({ length: spreads * 2 }, (_, p) => p).filter((p) => p !== 0 && p !== spreads * 2 - 2);
      const total = () => (single.matches ? pages.length : spreads);
      const alone = (i) => !single.matches && (i === 0 || i === spreads - 1);
      // the left half of the first and last spread is a placeholder: the inner endpaper stands in under a turning leaf
      const lp = (i) => (i === 0 ? 1 : i === spreads - 1 ? spreads - 2 : i);
      // what a page of the book is: one picture, shown through its left or right half
      const look = (i, side) => {
        if (single.matches) return { backgroundImage: `url(${url(pages[i] >> 1)})`, backgroundPosition: pages[i] & 1 ? "100% 0" : "0 0" };
        return { backgroundImage: `url(${url(side ? i : lp(i))})`, backgroundPosition: side ? "100% 0" : "0 0" };
      };
      const paint = (el, i, side) => Object.assign(el.style, look(i, side));
      const warm = (i) => { if (i >= 0 && i < total()) new Image().src = url(single.matches ? pages[i] >> 1 : i); };

      const build = () => {
        book.classList.toggle("one", single.matches);
        book.innerHTML = `<i class="pg l"></i><i class="pg r"></i><div class="leaf" hidden><i class="face front"></i><i class="face back"></i></div>`;
        show();
      };
      const show = () => {
        const [l, r] = book.querySelectorAll(".pg");
        if (single.matches) { paint(l, at, 0); r.hidden = true; l.classList.add("whole"); }
        else { paint(l, at, 0); paint(r, at, 1); r.hidden = false; l.classList.remove("whole"); }
        count.textContent = single.matches ? `Page ${at + 1} of ${total()}` : `Spread ${at + 1} of ${total()}`;
        // on its own the first or last page sits in the middle of the screen; opened, the book is centred as a pair
        book.classList.toggle("solo", alone(at));
        l.style.visibility = alone(at) ? "hidden" : "";
        book.style.transform = alone(at) ? "translateX(-25%)" : "";
        prev.disabled = at === 0;
        next.disabled = at === total() - 1;
        warm(at + 1); warm(at - 1);
      };

      const turn = (dir) => {
        const to = at + dir;
        if (busy || to < 0 || to >= total()) return;
        if (calm) { at = to; show(); return; }
        busy = true;
        const [l, r] = book.querySelectorAll(".pg");
        l.style.visibility = "";
        const leaf = book.querySelector(".leaf");
        const [front, back] = leaf.children;
        const done = () => {
          clearTimeout(timer);
          leaf.removeEventListener("transitionend", ended);
          at = to;
          leaf.hidden = true;
          leaf.className = "leaf";
          leaf.style.transition = "none";
          leaf.style.transform = "";
          leaf.style.opacity = "";
          l.style.transition = "";
          l.style.opacity = "";
          void leaf.offsetWidth;
          leaf.style.transition = "";
          show();
          busy = false;
        };
        const ended = (e) => { if (e.target === leaf && e.propertyName === "transform") done(); };
        if (single.matches) {
          // one page lifts away like a turning leaf; or, going back, the earlier page comes down over the current one
          leaf.className = `leaf one ${dir > 0 ? "fwd" : "back"}`;
          paint(l, dir > 0 ? to : at, 0);
          paint(front, dir > 0 ? at : to, 0);
          leaf.style.transition = "none";
          leaf.style.transform = dir > 0 ? "rotateY(0deg)" : "rotateY(-100deg)";
          leaf.style.opacity = dir > 0 ? "1" : "0";
          leaf.hidden = false;
          void leaf.offsetWidth;
          leaf.style.transition = "";
          leaf.style.transform = dir > 0 ? "rotateY(-100deg)" : "rotateY(0deg)";
          leaf.style.opacity = dir > 0 ? "0" : "1";
        } else {
          // forward: the right page swings over to become the next left page. Back: the left page swings the other way.
          const blank = { backgroundImage: "none" };
          const opens = dir > 0 && at === 0, shuts = dir > 0 && to === spreads - 1, closes = dir < 0 && to === 0;
          paint(l, dir > 0 ? at : to, 0);
          paint(r, dir > 0 ? to : at, 1);
          leaf.className = `leaf ${dir > 0 ? "right" : "left"}`;
          paint(front, at, dir > 0 ? 1 : 0);
          paint(back, to, dir > 0 ? 0 : 1);
          // opening or closing the book there is nothing on the left but the swinging leaf: no page shows early or pops away
          if (opens || closes) l.style.visibility = "hidden";
          // shutting the book: the leaf lands as blank paper beside the back cover and fades, instead of popping away
          if (shuts) { Object.assign(back.style, blank); leaf.style.opacity = "1"; l.style.opacity = "1"; }
          leaf.style.transition = "none";
          leaf.style.transform = "rotateY(0deg)";
          leaf.hidden = false;
          void leaf.offsetWidth;
          leaf.style.transition = "";
          leaf.style.transform = `rotateY(${dir > 0 ? -180 : 180}deg)`;
          if (shuts) {
            leaf.style.transition = "transform 1s cubic-bezier(.55, .05, .25, 1), opacity .35s ease .65s";
            l.style.transition = "opacity .35s ease .65s";
            leaf.style.opacity = "0"; l.style.opacity = "0";
          }
          book.classList.remove("solo");
          book.style.transform = alone(to) ? "translateX(-25%)" : "";
        }
        leaf.addEventListener("transitionend", ended);
        timer = setTimeout(done, 1300);
      };

      const click = (e) => {
        if (e.target.closest(".turn")) return;
        const box = book.getBoundingClientRect();
        if (e.clientY < box.top || e.clientY > box.bottom) return;
        if (e.clientX >= box.left && e.clientX <= box.right) turn(e.clientX < box.left + box.width / 2 && !single.matches ? -1 : 1);
      };
      const key = (e) => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === "ArrowRight" || e.key === "PageDown") turn(1);
        else if (e.key === "ArrowLeft" || e.key === "PageUp") turn(-1);
      };
      let from = null;
      const down = (e) => (from = e.clientX);
      const up = (e) => {
        if (from !== null && Math.abs(e.clientX - from) > 40) { turn(e.clientX < from ? 1 : -1); from = null; return false; }
        from = null;
        return true;
      };
      const tap = (e) => { if (up(e) && !e.target.closest(".turn")) click(e); };
      prev.addEventListener("click", () => turn(-1));
      next.addEventListener("click", () => turn(1));
      book.addEventListener("pointerdown", down);
      book.addEventListener("pointerup", tap);
      addEventListener("keydown", key);
      // turning a phone changes between spreads and single pages: keep roughly the same place in the book
      let wasSingle = single.matches;
      const reshape = () => {
        if (wasSingle === single.matches) return;
        at = single.matches ? Math.max(0, pages.includes(at * 2) ? pages.indexOf(at * 2) : pages.indexOf(at * 2 + 1)) : Math.floor(pages[at] / 2);
        wasSingle = single.matches;
        busy = false;
        build();
      };
      single.addEventListener("change", reshape);
      build();
      return () => {
        clearTimeout(timer);
        removeEventListener("keydown", key);
        single.removeEventListener("change", reshape);
      };
    },
  });
});

// Graphic design and T-shirt design have real galleries (copied from the secondary portfolio).
// `mount` runs after the page is in the DOM and may return a cleanup function (or a promise of one).
routes["graphic-design"] = () => ({
  title: "Graphic Design",
  nav: "sections",
  gallery: true,
  html: graphicHtml(graphicDesigns),
  mount: (root) => mountGraphic(root, graphicDesigns),
});
routes["tshirt-design"] = () => ({
  title: "T-Shirt Design",
  nav: "sections",
  gallery: true,
  html: tshirtHtml(tshirtDesigns),
  mount: (root) => mountTshirts(root, tshirtDesigns),
});

const topLevel = new Set(["home", "about", "sections", "contact"]);

// Home page motion: slides come in as you scroll to them.
let io;
function animateDeck() {
  if (io) io.disconnect();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const parts = document.querySelectorAll(".s-photo, .s-icons");
  io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.3 });
  parts.forEach((el) => { el.classList.add("anim"); io.observe(el); });
}

// Cover: each strawberry's box can be dragged anywhere on the home page (double-click puts it back).
// The strawberries are soft; a box is a window onto the sharp ones, wherever it is dragged.
// While the pointer merely rests over one, it leans towards it.
let held = null;
let onTop = 1;
const place = (lens, x, y) => {
  lens.style.setProperty("--ox", `${x}px`);
  lens.style.setProperty("--oy", `${y}px`);
};
const offset = (lens, name) => parseFloat(lens.style.getPropertyValue(name)) || 0;
const settle = (lens) => {
  lens.style.removeProperty("--mx");
  lens.style.removeProperty("--my");
};

app.addEventListener("pointerdown", (e) => {
  const lens = e.target.closest?.(".lens");
  if (!lens || e.button !== 0) return;
  e.preventDefault();
  settle(lens);
  const x = offset(lens, "--ox"), y = offset(lens, "--oy");
  const r = lens.getBoundingClientRect(), page = app.querySelector(".deck").getBoundingClientRect();
  // how far it may travel: right up to the edges of the home page
  held = {
    lens, x, y, fromX: e.pageX, fromY: e.pageY,
    minX: x + page.left - r.left, maxX: x + page.right - r.right,
    minY: y + page.top - r.top, maxY: y + page.bottom - r.bottom,
  };
  lens.classList.add("drag");
  lens.closest(".berry").style.zIndex = ++onTop;
  lens.setPointerCapture(e.pointerId);
});
app.addEventListener("pointermove", (e) => {
  if (held) {
    const within = (v, min, max) => Math.min(Math.max(v, min), max);
    place(held.lens, within(held.x + e.pageX - held.fromX, held.minX, held.maxX), within(held.y + e.pageY - held.fromY, held.minY, held.maxY));
    return;
  }
  const lens = e.target.closest?.(".lens");
  if (!lens) return;
  const r = lens.getBoundingClientRect();
  const lean = (at, size) => `${((at / size - 0.5) * Math.min(size * 0.1, 20)).toFixed(1)}px`;
  lens.style.setProperty("--mx", lean(e.clientX - r.left, r.width));
  lens.style.setProperty("--my", lean(e.clientY - r.top, r.height));
});
const drop = () => {
  held?.lens.classList.remove("drag");
  held = null;
};
app.addEventListener("pointerup", drop);
app.addEventListener("pointercancel", drop);
app.addEventListener("dblclick", (e) => {
  const lens = e.target.closest?.(".lens");
  if (lens) place(lens, 0, 0);
});
app.addEventListener("pointerout", (e) => {
  const lens = e.target.closest?.(".lens");
  if (lens && !lens.contains(e.relatedTarget)) settle(lens);
});

let cleanup = null;

function render() {
  if (cleanup) { Promise.resolve(cleanup).then((fn) => fn && fn()); cleanup = null; }
  let id = (location.hash || "#home").slice(1);
  if (!routes[id]) {
    // Old or unknown addresses (such as #sections) land on the home page, with a clean URL.
    history.replaceState(null, "", location.pathname + location.search);
    id = "home";
  }
  const page = routes[id]();
  app.innerHTML = `<section class="page on" id="p-${id}">${page.html}</section>`;
  const active = page.nav || (topLevel.has(id) ? id : "sections");
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.dataset.nav === active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.body.classList.toggle("is-deck", id === "home" || id === "writing");
  document.body.classList.toggle("is-gallery", !!page.gallery);
  if (page.mount) cleanup = page.mount(app.firstElementChild);
  document.title = `${page.title} | ${site.name} Portfolio`;
  window.scrollTo(0, 0);
  animateDeck();

  const btn = document.getElementById("copy");
  if (btn) {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(site.contact.email);
        btn.textContent = "Copied";
      } catch {
        btn.textContent = "Select and copy";
      }
      setTimeout(() => (btn.textContent = "Copy"), 2000);
    });
  }
}

window.addEventListener("hashchange", render);
render();
