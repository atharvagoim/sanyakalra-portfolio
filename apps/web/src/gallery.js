// Graphic design and T-shirt design pages, ported from the secondary portfolio.
// Each `mount*` function renders into `root` and returns a cleanup function that main.js calls on navigation.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const at = (x, y, w) => `--x:${x};--y:${y};--w:${w}`;

const arrowSvg = (dir) =>
  `<svg viewBox="0 0 28 38" aria-hidden="true"><path d="${dir === "right" ? "M2 3 24 19 2 35" : "M26 3 4 19 26 35"}" fill="none" stroke="#000" stroke-width="4.5"/></svg>`;

/** Each piece of a frame animates in the first time it is scrolled into view. */
function reveal(root) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return () => {};
  const items = root.querySelectorAll(".gx-box:not(.gx-arrow), .gx-carousel .gx-poster.center");
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty("--delay", `${i * 0.12}s`);
      e.target.dataset.reveal = "in";
      observer.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  items.forEach((el) => {
    el.dataset.reveal = "wait";
    observer.observe(el);
  });
  return () => observer.disconnect();
}

/* ---------------------------------------------------------------- Graphic design */

export function graphicHtml(pieces) {
  return `<div class="gx-screen">
    <a class="gx-back" href="#design">Back</a>
    <main class="gx-stage gx-design" style="--h:736">
      <div class="gx-gallery">
        <div class="gx-carousel" aria-live="polite">
          ${pieces.map((d, i) => `<div class="gx-poster hidden" data-i="${i}" aria-hidden="true"><img src="${esc(d.img)}" alt="${esc(d.alt)}" draggable="false"></div>`).join("")}
        </div>
        <button type="button" class="gx-box gx-arrow left" style="${at(53, 291, 28)}" aria-label="Previous design" data-step="-1">${arrowSvg("left")}</button>
        <button type="button" class="gx-box gx-arrow right" style="${at(1118, 291, 28)}" aria-label="Next design" data-step="1">${arrowSvg("right")}</button>
      </div>
      <div class="gx-box gx-dots">
        ${pieces.map((d, i) => `<button type="button" data-go="${i}" aria-label="Show design ${i + 1} of ${pieces.length}: ${esc(d.alt)}"></button>`).join("")}
      </div>
    </main>
  </div>`;
}

/** How many posters you can see waiting behind the front one. */
const BEHIND = 3;

export function mountGraphic(root, pieces) {
  const count = pieces.length;
  const stack = root.querySelector(".gx-carousel");
  const posters = [...stack.querySelectorAll(".gx-poster")];
  const dots = [...root.querySelectorAll(".gx-dots button")];
  let index = 0;
  // The posters are all different shapes: each one's width / height, noted as it loads.
  const shapes = [];
  let room = { w: stack.clientWidth, h: stack.clientHeight };
  let start = null;

  const layout = () => {
    // The front poster is shown whole, as large as fits below the tops of the ones behind it.
    const gap = room.h * 0.06;
    const peek = gap * BEHIND;
    const maxHeight = room.h - peek - 4;
    const fit = (i) => {
      const shape = shapes[i] ?? 0.75;
      const width = Math.min(room.w, maxHeight * 1.2, maxHeight * shape);
      return { shape, height: width / shape };
    };
    const front = fit(index).height;
    const top = peek + (maxHeight - front) / 2;

    posters.forEach((el, i) => {
      // `place` 0 is the front, 1 to 3 wait behind it, and the last one has just slid away below.
      const place = (i - index + count) % count;
      const gone = place === count - 1;
      const depth = gone ? 0 : Math.min(place, BEHIND);
      const own = fit(i);
      // Those behind are smaller, and never taller than the front one, so nothing sticks out below it.
      const height = depth ? Math.min(own.height * (1 - depth * 0.09), front * (1 - depth * 0.04)) : own.height;
      // One that has slid away goes straight down from where it was at the front, right out of view.
      const y = gone ? peek + (maxHeight - own.height) / 2 + Math.max(room.h * 1.4, innerHeight) : top - depth * gap;
      const move = place === 0 ? `calc(${y}px + var(--drag, 0px))` : `${y}px`;
      el.className = `gx-poster ${place === 0 ? "center" : gone ? "gone" : place <= BEHIND ? "behind" : "hidden"}`;
      el.setAttribute("aria-hidden", place === 0 ? "false" : "true");
      el.style.width = `${own.height * own.shape}px`;
      el.style.height = `${own.height}px`;
      el.style.zIndex = gone ? BEHIND + 2 : BEHIND + 1 - depth;
      el.style.transform = `translate3d(-50%, ${move}, 0) scale(${own.height ? height / own.height : 1})`;
    });
    dots.forEach((d, i) => (i === index ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
  };
  const step = (by) => { index = (index + by + count) % count; layout(); };

  posters.forEach((el, i) => {
    const img = el.querySelector("img");
    const noted = () => { shapes[i] = img.naturalWidth / img.naturalHeight; layout(); };
    if (img.complete && img.naturalWidth) noted(); else img.addEventListener("load", noted);
  });

  // The first layout lands in place, without sliding in from nowhere.
  stack.dataset.dragging = "";
  layout();
  requestAnimationFrame(() => requestAnimationFrame(() => delete stack.dataset.dragging));

  const endDrag = () => { start = null; delete stack.dataset.dragging; stack.style.removeProperty("--drag"); };
  const onDown = (e) => { start = { x: e.clientX, y: e.clientY }; stack.setPointerCapture(e.pointerId); };
  const onMove = (e) => {
    if (!start) return;
    // The front poster follows the finger downwards.
    stack.dataset.dragging = "";
    stack.style.setProperty("--drag", `${Math.max(0, e.clientY - start.y)}px`);
  };
  const onUp = (e) => {
    const dx = start ? e.clientX - start.x : 0;
    const dy = start ? e.clientY - start.y : 0;
    endDrag();
    // Down (or left) for the next poster, up (or right) to bring the last one back.
    const by = Math.abs(dy) > Math.abs(dx) ? dy : -dx;
    if (Math.abs(by) > 40) step(Math.sign(by));
  };
  stack.addEventListener("pointerdown", onDown);
  stack.addEventListener("pointermove", onMove);
  stack.addEventListener("pointerup", onUp);
  stack.addEventListener("pointercancel", endDrag);
  stack.addEventListener("dragstart", (e) => e.preventDefault());

  // Scrolling down over the posters sends the front one down.
  let last = 0;
  const wheel = (e) => {
    if (e.ctrlKey) return; // pinch to zoom
    e.preventDefault();
    const by = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(by) < (e.deltaMode === 1 ? 1 : 20) || e.timeStamp - last < 350) return;
    last = e.timeStamp;
    step(Math.sign(by));
  };
  stack.addEventListener("wheel", wheel, { passive: false });

  const observer = new ResizeObserver(() => { room = { w: stack.clientWidth, h: stack.clientHeight }; layout(); });
  observer.observe(stack);

  const onClick = (e) => {
    const b = e.target.closest("[data-step],[data-go]");
    if (!b || !root.contains(b)) return;
    if (b.dataset.step) step(Number(b.dataset.step)); else { index = Number(b.dataset.go); layout(); }
  };
  root.addEventListener("click", onClick);

  const onKey = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") step(1);
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") step(-1);
  };
  addEventListener("keydown", onKey);
  const stopReveal = reveal(root);

  return () => {
    observer.disconnect();
    stopReveal();
    removeEventListener("keydown", onKey);
    root.removeEventListener("click", onClick);
  };
}

/* ---------------------------------------------------------------- T-shirt design */

export function tshirtHtml(shirts) {
  return `<div class="gx-rack">
    <a class="gx-back" href="#design">Back</a>
    <div class="gx-rack-stage">
      <div class="gx-rack-view" role="img" aria-label="${esc(shirts[0].alt)}"></div>
      <button type="button" class="gx-arrow left" aria-label="Previous shirt" data-step="-1">${arrowSvg("left")}</button>
      <button type="button" class="gx-arrow right" aria-label="Next shirt" data-step="1">${arrowSvg("right")}</button>
    </div>
    <div class="gx-dots gx-rack-dots">
      ${shirts.map((s, i) => `<button type="button" data-go="${i}" aria-label="Show shirt ${i + 1} of ${shirts.length}: ${esc(s.name)}"></button>`).join("")}
    </div>
    <dialog class="gx-rack-large" aria-label="${esc(shirts[0].name)}"><img src="${esc(shirts[0].img)}" alt="${esc(shirts[0].alt)}"><button type="button">Close</button></dialog>
  </div>`;
}

/** The 3D rail is loaded only when this page opens, so the rest of the site stays light. */
export async function mountTshirts(root, shirts) {
  let cancelled = false;
  let stop = () => {};
  const { mountRack } = await import("./rack.js");
  if (cancelled) return () => {};
  stop = mountRack(root, shirts, () => {
    // No WebGL: show the shirts as a plain grid instead.
    root.querySelector(".gx-rack-stage").outerHTML = `<div class="gx-rack-failed">${shirts.map((s) => `<img src="${esc(s.img)}" alt="${esc(s.alt)}">`).join("")}</div>`;
    root.querySelector(".gx-rack-dots")?.remove();
  });
  return () => { cancelled = true; stop(); };
}
