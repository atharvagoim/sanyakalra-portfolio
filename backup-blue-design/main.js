import "./styles.css";
import { mountBerry } from "./berry.js";
import { site, about, styling, writing, design } from "@portfolio/content";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const app = document.getElementById("content");
document.getElementById("logo").innerHTML = `${esc(site.name)}<i>.</i>`;

// A crumb with an href is a link; the last one (no href) is the current page.
const crumbs = (trail) =>
  `<div class="crumbs">${trail.map(([label, href]) => (href ? `<a href="${href}">${label}</a>` : `<span>${label}</span>`)).join("")}</div>`;
const steps = (...btns) => `<div class="steps">${btns.map(([label, href, fill]) => `<a class="btn${fill ? " fill" : ""}" href="${href}">${label}</a>`).join("")}</div>`;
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

const routes = {
  home: () => ({
    title: "Home",
    html: `<div class="mhead"><span>2026-27</span><span>SANYA KALRA</span></div>
    <div class="pg">
      <div class="hero-m" role="img" aria-label="Portfolio — Sanya Kalra, 2026-27"></div>
      <div class="mk hero" data-i="hero" role="img" aria-label="Portfolio — Sanya Kalra, 2026-27"></div>
            <div class="paper f" aria-hidden="true"></div>
      <span class="hname">SANYA KALRA</span>
      <div class="paper t" aria-hidden="true"></div><div class="paper b" aria-hidden="true"></div>
      <h2 class="about-t">about me</h2>
      <figure class="pol"><i class="tape"></i><img class="pol-img" src="/home/portrait.jpg" alt="Portrait of Sanya Kalra"><figcaption>sanya kalra ♡</figcaption></figure>
      <p class="about-p"><span class="pp">“I am a <mark>Fashion Communication</mark> student with a keen interest in <mark>fashion styling</mark>, creative direction, copywriting, editorial, photography, and visual storytelling.</span><span class="pp">I conceptualise creative shoots, develop content, and explore brand identities across digital and visual platforms. I am passionate about <mark>fashion journalism</mark> and editorial storytelling.”</span></p>
      <span class="tl" aria-hidden="true">tools i use ↓</span>
      <div class="tools" role="img" aria-label="Software I use: Photoshop, Illustrator, InDesign, Canva, Premiere Pro, Lightroom"><i style="left:0.000%;width:16.627%;background-position:0.000% 0;--i:0"></i><i style="left:16.386%;width:16.627%;background-position:19.653% 0;--i:1"></i><i style="left:33.012%;width:16.627%;background-position:39.595% 0;--i:2"></i><i style="left:49.880%;width:16.627%;background-position:59.827% 0;--i:3"></i><i style="left:66.506%;width:16.627%;background-position:79.769% 0;--i:4"></i><i style="left:83.373%;width:16.627%;background-position:100.000% 0;--i:5"></i></div>
      <a class="it tee" href="#styling" style="--l:5.1cqw"><i class="mk sh" data-i="tee-shadow"></i><i class="mk ic" data-i="tee"></i><span>Styling</span></a>
      <a class="it type" href="#writing" style="--l:35.6cqw"><i class="mk sh" data-i="typewriter-shadow"></i><i class="mk ic" data-i="typewriter"></i><span>Writing</span></a>
      <a class="it disc" href="#design" style="--l:65.1cqw"><i class="mk sh" data-i="vinyl-shadow"></i><i class="mk ic" data-i="vinyl"></i><span>Design</span></a>
    </div>`,
  }),

  about: () => ({
    title: "About",
    html: `${crumbs([["Portfolio", "#home"], ["About"]])}
      <div class="about"><div><div class="kicker">About</div><h1>${esc(about.headline)}</h1><div class="portrait" role="img" aria-label="Placeholder for a portrait">Portrait</div></div>
      <div class="copy">${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <dl class="facts">${about.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${note("Sample bio. Replace with your own story, degree and experience.")}</div></div>
      ${steps(["← Home", "#home"], ["See the work →", "#sections", true])}`,
  }),

  sections: () => ({
    title: "Work",
    html: `${crumbs([["Portfolio", "#home"], ["About", "#about"], ["Section"]])}
      <div class="hub"><div class="kicker">Section</div><h1>Choose a path.</h1><p class="lead">Three bodies of work, and a way to get in touch.</p>
      <div class="rows">
        <a href="#styling"><span class="n">01</span><span><b>Styling</b><small>Looks and lookbooks</small></span><span class="arr">→</span></a>
        <a href="#writing"><span class="n">02</span><span><b>Writing</b><small>${titles(writing.pieces)}</small></span><span class="arr">→</span></a>
        <a href="#design"><span class="n">03</span><span><b>Design</b><small>${titles(design.disciplines)}</small></span><span class="arr">→</span></a>
      </div></div>
      ${steps(["← About", "#about"], ["Contact →", "#contact", true])}`,
  }),

  styling: () => ({
    title: styling.title,
    html: `${crumbs([["Portfolio", "#home"], ["About", "#about"], ["Section", "#sections"], ["Styling"]])}
      ${head("01 · Styling", styling.title, styling.blurb)}${tiles(styling.items)}${note("Placeholder tiles. Swap in your look photos.")}
      ${steps(["← All sections", "#sections"], ["Book a styling →", "#contact", true])}`,
  }),

  writing: () => ({
    title: writing.title,
    html: `${crumbs([["Portfolio", "#home"], ["About", "#about"], ["Section", "#sections"], ["Writing"]])}
      ${head("02 · Writing", writing.title, writing.blurb)}
      <div class="pieces">${writing.pieces.map((p) => `<a href="#${p.slug}"><b>${esc(p.title)}</b><span>${esc(p.kind)} · ${esc(p.summary)}</span><em>→</em></a>`).join("")}</div>
      ${steps(["← All sections", "#sections"], ["Next: Design →", "#design", true])}`,
  }),

  design: () => ({
    title: design.title,
    html: `${crumbs([["Portfolio", "#home"], ["About", "#about"], ["Section", "#sections"], ["Design"]])}
      ${head("03 · Design", design.title, design.blurb)}
      <div class="cards">${design.disciplines.map((d) => `<a class="card" href="#${d.slug}"><div class="art ${d.variant}"></div><b>${esc(d.title)}</b><small>${esc(d.blurb)}</small></a>`).join("")}</div>
      ${note("Placeholder thumbnails. Swap in your work.")}
      ${steps(["← All sections", "#sections"], ["Contact →", "#contact", true])}`,
  }),

  contact: () => ({
    title: "Contact",
    html: `${crumbs([["Portfolio", "#home"], ["About", "#about"], ["Section", "#sections"], ["Contact"]])}
      <div class="contact"><div class="kicker">Contact</div><h1>Let's work together.</h1>
      <div class="list">
        <div class="row"><span>Email</span><b id="mail">${esc(site.contact.email)}</b><button class="btn" id="copy" type="button">Copy</button></div>
        <div class="row"><span>Instagram</span><b>${esc(site.contact.instagram)}</b><span></span></div>
        <div class="row"><span>Based in</span><b>${esc(site.contact.city)}</b><span></span></div>
      </div>${note("Sample details. Replace in packages/content/index.js.")}</div>
      ${steps(["← Back to work", "#sections"], ["Home", "#home"])}`,
  }),
};

// Writing articles: one route per piece, with prev/next through the list.
writing.pieces.forEach((p, i) => {
  const prev = writing.pieces[i - 1];
  const next = writing.pieces[i + 1];
  routes[p.slug] = () => ({
    title: p.title,
    nav: "sections",
    html: `${crumbs([["Portfolio", "#home"], ["Section", "#sections"], ["Writing", "#writing"], [esc(p.title)]])}
      <article class="article"><div class="kicker">Writing · ${esc(p.kind)}</div><h1>${esc(p.title)}</h1>
      <p class="dek">${esc(p.dek)}</p>
      <div class="meta"><span>${esc(p.publication)}</span><span>${esc(p.date)}</span><span>${esc(p.readTime)}</span></div>
      <div class="body" style="margin-top:28px">${p.body.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      ${note("Sample text. Paste your article or link to the published piece.")}</article>
      ${steps(prev ? [`← ${esc(prev.title)}`, `#${prev.slug}`] : ["← All writing", "#writing"], next ? [`Next: ${esc(next.title)} →`, `#${next.slug}`, true] : ["Next: Design →", "#design", true])}`,
  });
});

// Design disciplines: one route per discipline, with prev/next.
design.disciplines.forEach((d, i) => {
  const prev = design.disciplines[i - 1];
  const next = design.disciplines[i + 1];
  routes[d.slug] = () => ({
    title: d.title,
    nav: "sections",
    html: `${crumbs([["Portfolio", "#home"], ["Section", "#sections"], ["Design", "#design"], [esc(d.title)]])}
      ${head(`Design · 0${i + 1}`, esc(d.title), esc(d.lead))}${tiles(d.items)}${note("Placeholder tiles. Swap in your projects.")}
      ${steps(prev ? [`← ${esc(prev.title)}`, `#${prev.slug}`] : ["← All design", "#design"], next ? [`Next: ${esc(next.title)} →`, `#${next.slug}`, true] : ["Contact →", "#contact", true])}`,
  });
});

const topLevel = new Set(["home", "about", "sections", "contact"]);

function render() {
  let id = (location.hash || "#home").slice(1);
  if (!routes[id]) id = "home";
  const page = routes[id]();
  app.innerHTML = `<section class="page on" id="p-${id}">${page.html}</section>`;
  const active = page.nav || (topLevel.has(id) ? id : "sections");
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.dataset.nav === active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.body.classList.toggle("is-home", id === "home");
  document.title = `${page.title} | ${site.name} Portfolio`;
  window.scrollTo(0, 0);
  document.querySelectorAll(".mk[data-i]").forEach((el) => {
    const n = el.dataset.i;
    el.style.backgroundImage = `url(/home/${n}.jpg)`;
    el.style.webkitMaskImage = el.style.maskImage = `url(/home/${n}-mask.png)`;
  });

  if (id === "home") mountBerry();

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

window.addEventListener("scroll", () => document.body.classList.toggle("scrolled", window.scrollY > 24), { passive: true });
window.addEventListener("hashchange", render);
render();
