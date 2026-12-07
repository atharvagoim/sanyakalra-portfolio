// Interactive strawberry.
//
// The strawberry is baked into the hero artwork, so we lift it out as a cut-out sprite and paint it out of
// the background ("plate"). At rest it sits exactly where it was and looks identical to the original.
// Then it reacts: leans toward the pointer, squishes + bounces when clicked/tapped, and can be dragged
// (it springs back when let go). All plain canvas + CSS transforms, no libraries.

const cache = new Map();
let raf = 0;
let off = [];

const loadImage = (src) =>
  new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });

function analyse(img, keepFirst) {
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, W, H).data;

  // classify pixels
  const body = new Uint8Array(W * H), leaf = new Uint8Array(W * H);
  for (let p = 0, i = 0; p < W * H; p++, i += 4) {
    const r = d[i], gg = d[i + 1], b = d[i + 2];
    const isLeaf = gg - b > 40 && gg >= r - 20;
    leaf[p] = isLeaf ? 1 : 0;
    body[p] = !isLeaf && r - b > 50 && (r - gg > 25 || r > 200) ? 1 : 0;
  }
  const rowExt = (mask, minCount) => {
    const mn = new Float32Array(H).fill(-1), mx = new Float32Array(H).fill(-1);
    let a0 = -1, a1 = -1;
    for (let y = 0; y < H; y++) {
      let a = -1, b = -1, n = 0;
      for (let x = 0; x < W; x++) if (mask[y * W + x]) { if (a < 0) a = x; b = x; n++; }
      if (n > minCount) { mn[y] = a; mx[y] = b; if (a0 < 0) a0 = y; a1 = y; }
    }
    return { mn, mx, a0, a1 };
  };
  const B = rowExt(body, 8), L = rowExt(leaf, 3);
  const y0 = B.a0, y1 = B.a1;
  for (let y = y0; y <= y1; y++) if (B.mn[y] < 0) { B.mn[y] = B.mn[y - 1]; B.mx[y] = B.mx[y - 1]; }
  const top = Math.min(y0, L.a0), bot = Math.max(y1, L.a1);

  // region that belongs to the strawberry: berry/leaf pixels grown a little + the filled body span
  const RAD = 3;
  const inside = new Uint8Array(W * H);
  for (let y = top; y <= bot; y++) for (let x = 0; x < W; x++) {
    if (!(body[y * W + x] || leaf[y * W + x])) continue;
    for (let dy = -RAD; dy <= RAD; dy++) for (let dx = -RAD; dx <= RAD; dx++) {
      const yy = y + dy, xx = x + dx;
      if (yy >= 0 && yy < H && xx >= 0 && xx < W) inside[yy * W + xx] = 1;
    }
  }
  const span = new Uint8Array(W * H);
  for (let y = y0; y <= y1; y++) for (let x = Math.max(0, Math.floor(B.mn[y]) - 2); x <= Math.min(W - 1, Math.ceil(B.mx[y]) + 2); x++) span[y * W + x] = 1;

  // ---- the big "Portfolio" lettering: the largest cluster of near-white rows (skips the tiny header line) ----
  const isBerryPx = (p) => inside[p] || span[p];
  const white = new Uint8Array(W * H);
  const rowW = new Int32Array(H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const p = y * W + x, i = p * 4;
    if (isBerryPx(p)) continue;
    if (Math.min(d[i], d[i + 1], d[i + 2]) > 200) { white[p] = 1; rowW[y]++; }
  }
  let best = { sum: 0, a: 0, b: 0 }, cur = null, gap = 0;
  const clusters = [];
  for (let y = 0; y < H; y++) {
    if (rowW[y] > 2) { if (!cur) cur = { sum: 0, a: y, b: y }; cur.sum += rowW[y]; cur.b = y; gap = 0; }
    else if (cur && ++gap > 14) { clusters.push(cur); if (cur.sum > best.sum) best = cur; cur = null; gap = 0; }
  }
  if (cur) { clusters.push(cur); if (cur.sum > best.sum) best = cur; }
  // header line = the top-most small cluster above the big lettering; split it into its separate items
  const hdr = clusters.find((c) => c.b < best.a - 20 && c !== best);
  const hdrRuns = [];
  if (hdr) {
    const colHas = new Uint8Array(W);
    for (let y = hdr.a; y <= hdr.b; y++) for (let x = 0; x < W; x++) if (white[y * W + x]) colHas[x] = 1;
    let rs = -1, last = -1000;
    for (let x = 0; x <= W; x++) {
      if (x < W && colHas[x]) { if (rs < 0) rs = x; else if (x - last > 60) { hdrRuns.push([rs, last]); rs = x; } last = x; }
    }
    if (rs >= 0) hdrRuns.push([rs, last]);
  }
  const ty0 = Math.max(0, best.a - 8), ty1 = Math.min(H - 1, best.b + 8);
  const tw = W, th = ty1 - ty0 + 1;
  const tcan = document.createElement("canvas");
  tcan.width = tw; tcan.height = th;
  const tg = tcan.getContext("2d");
  const td = tg.createImageData(tw, th);
  const tmask = new Uint8Array(W * H);
  for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
    const p = (ty0 + y) * W + x, i = p * 4, o = (y * tw + x) * 4;
    if (isBerryPx(p)) continue;
    const m = Math.min(d[i], d[i + 1], d[i + 2]);
    const a = Math.min(1, Math.max(0, (m - 60) / 160));
    if (a <= 0) continue;
    td.data[o] = td.data[o + 1] = td.data[o + 2] = 255;
    td.data[o + 3] = Math.round(a * 255);
    if (a > 0.05) tmask[p] = 1;
  }
  tg.putImageData(td, 0, 0);
  // grow the text mask a little so no halo is left in the plate
  const tgrown = new Uint8Array(W * H);
  for (let y = ty0; y <= ty1; y++) for (let x = 0; x < W; x++) if (tmask[y * W + x]) {
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const yy = y + dy, xx = x + dx;
      if (yy >= 0 && yy < H && xx >= 0 && xx < W && !isBerryPx(yy * W + xx)) tgrown[yy * W + xx] = 1;
    }
  }

  // sprite bounds
  let bx0 = W, bx1 = 0;
  for (let y = top; y <= bot; y++) for (let x = 0; x < W; x++) if (inside[y * W + x] || span[y * W + x]) { if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; }
  bx0 = Math.max(0, bx0 - 2); bx1 = Math.min(W - 1, bx1 + 2);
  const by0 = Math.max(0, top - 2), by1 = Math.min(H - 1, bot + 2);
  const sw = bx1 - bx0 + 1, sh = by1 - by0 + 1;

  // sprite (strawberry cut out, soft edges)
  const sprite = document.createElement("canvas");
  sprite.width = sw; sprite.height = sh;
  const sg = sprite.getContext("2d", { willReadFrequently: true });
  const sd = sg.createImageData(sw, sh);
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
    const p = (by0 + y) * W + (bx0 + x), i = p * 4, o = (y * sw + x) * 4;
    sd.data[o] = d[i]; sd.data[o + 1] = d[i + 1]; sd.data[o + 2] = d[i + 2];
    let a = 0;
    if (inside[p] || span[p]) a = 1 - smooth(40, 85, d[i + 2] - Math.max(d[i], d[i + 1]));
    sd.data[o + 3] = Math.round(a * 255);
  }
  sg.putImageData(sd, 0, 0);

  // plate: wipe the strawberry using the background either side of each row
  const erase = new Uint8Array(W * H);
  for (let y = top; y <= bot; y++) for (let x = 0; x < W; x++) if (inside[y * W + x] || span[y * W + x]) erase[y * W + x] = 1;
  for (let y = ty0; y <= ty1; y++) for (let x = 0; x < W; x++) if (tgrown[y * W + x]) erase[y * W + x] = 1;
  let hTop = H;
  if (hdr) {
    hTop = Math.max(0, hdr.a - 4);
    hdrRuns.forEach(([xa, xb], k) => {
      if (keepFirst && k === 0) return;
      for (let y = hTop; y <= Math.min(H - 1, hdr.b + 4); y++) for (let x = Math.max(0, xa - 5); x <= Math.min(W - 1, xb + 5); x++) erase[y * W + x] = 1;
    });
  }
  const pd = new ImageData(new Uint8ClampedArray(d), W, H);
  const q = pd.data;
  for (let y = Math.max(0, Math.min(top, ty0, hTop) - RAD); y <= Math.min(H - 1, Math.max(bot, ty1) + RAD); y++) {
    let a = W, b = -1;
    for (let x = 0; x < W; x++) if (erase[y * W + x]) { if (x < a) a = x; b = x; }
    if (b < 0) continue;
    const xa = Math.max(0, a - 4), xb = Math.min(W - 1, b + 4);
    const ia = (y * W + xa) * 4, ib = (y * W + xb) * 4;
    for (let x = a; x <= b; x++) if (erase[y * W + x]) {
      const t = (x - xa) / Math.max(1, xb - xa), o = (y * W + x) * 4;
      for (let k = 0; k < 3; k++) q[o + k] = d[ia + k] * (1 - t) + d[ib + k] * t;
    }
  }
  // gradient: re-colour the blue background (keeps the paper-grain noise, the white lettering and the strawberry untouched)
  const blueness = (r, gg, b) => b - Math.max(r, gg);
  let br = 0, bg = 0, bb = 0, bn = 0;
  for (let p = 0; p < W * H; p += 7) { const i = p * 4; if (blueness(q[i], q[i + 1], q[i + 2]) > 100) { br += q[i]; bg += q[i + 1]; bb += q[i + 2]; bn++; } }
  if (bn) { br /= bn; bg /= bn; bb /= bn; }
  const C0 = [92, 140, 247], C1 = [40, 78, 196]; // bright at the top, deeper lower down
  for (let y = 0; y < H; y++) {
    const f = y / (H - 1);
    const gr = C0[0] + (C1[0] - C0[0]) * f, gg2 = C0[1] + (C1[1] - C0[1]) * f, gb = C0[2] + (C1[2] - C0[2]) * f;
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const w = smooth(40, 90, blueness(q[i], q[i + 1], q[i + 2]));
      if (w <= 0) continue;
      q[i] = q[i] * (1 - w) + Math.min(255, Math.max(0, gr + (q[i] - br) * 0.9)) * w;
      q[i + 1] = q[i + 1] * (1 - w) + Math.min(255, Math.max(0, gg2 + (q[i + 1] - bg) * 0.9)) * w;
      q[i + 2] = q[i + 2] * (1 - w) + Math.min(255, Math.max(0, gb + (q[i + 2] - bb) * 0.9)) * w;
    }
  }

  const plate = document.createElement("canvas");
  plate.width = W; plate.height = H;
  plate.getContext("2d").putImageData(pd, 0, 0);

  return { W, H, bx0, by0, sw, sh, sprite, plate, text: { can: tcan, y0: ty0, w: tw, h: th } };
}

async function prepare(src, keepFirst) {
  if (!cache.has(src)) cache.set(src, loadImage(src).then((img) => analyse(img, keepFirst)));
  return cache.get(src);
}

// ---------- interaction ----------
class Spring {
  constructor(v = 0, k = 0.12, damp = 0.78) { this.x = v; this.v = 0; this.t = v; this.k = k; this.damp = damp; }
  step() { this.v = (this.v + (this.t - this.x) * this.k) * this.damp; this.x += this.v; }
}

async function attach(host, src, keepFirst) {
  const info = await prepare(src, keepFirst);
  if (!host.isConnected) return null;
  const { W, H, bx0, by0, sw, sh, sprite, plate, text } = info;

  const pl = document.createElement("canvas");
  pl.className = "berry-plate";
  pl.width = W; pl.height = H;
  pl.getContext("2d").drawImage(plate, 0, 0);

  const sp = document.createElement("canvas");
  sp.className = "berry-sprite";
  sp.width = sw; sp.height = sh;
  sp.getContext("2d").drawImage(sprite, 0, 0);
  sp.style.left = (bx0 / W) * 100 + "%";
  sp.style.top = (by0 / H) * 100 + "%";
  sp.style.width = (sw / W) * 100 + "%";
  sp.style.height = (sh / H) * 100 + "%";
  sp.setAttribute("role", "img");
  sp.setAttribute("aria-label", "Strawberry — drag or tap me");
  const tc = document.createElement("canvas");
  tc.className = "berry-text";
  tc.width = text.w; tc.height = text.h;
  tc.style.left = "0";
  tc.style.top = (text.y0 / H) * 100 + "%";
  tc.style.width = "100%";
  tc.style.height = (text.h / H) * 100 + "%";
  tc.setAttribute("aria-hidden", "true");
  const tctx = tc.getContext("2d");
  const drawText = (t) => {
    tctx.clearRect(0, 0, tc.width, tc.height);
    const N = 56, sw2 = tc.width / N, amp = tc.width * 0.0042;
    for (let i = 0; i < N; i++) {
      const dy = Math.sin(t * 1.5 + i * 0.5) * amp + Math.sin(t * 0.9 + i * 0.23) * amp * 0.5;
      tctx.drawImage(text.can, i * sw2, 0, sw2 + 1, text.h, i * sw2, dy, sw2 + 1, text.h);
    }
  };
  drawText(0);
  host.prepend(sp);
  host.prepend(tc);
  host.prepend(pl);

  const S = {
    tx: new Spring(0, 0.1, 0.8), ty: new Spring(0, 0.1, 0.8),
    rz: new Spring(0, 0.12, 0.8), rx: new Spring(0, 0.12, 0.8), ry: new Spring(0, 0.12, 0.8),
    sx: new Spring(1, 0.16, 0.7), sy: new Spring(1, 0.16, 0.7),
  };
  const ctx = sprite.getContext("2d", { willReadFrequently: true });
  return { host, sp, S, ctx, sw, sh, drawText, state: { drag: null } };
}

function wire(l) {
  const { host, sp, S, ctx, sw, sh, state } = l;
  const unit = () => host.getBoundingClientRect().width; // rendered width, for pixel moves

  const hit = (e) => {
    const r = sp.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * sw), y = Math.floor(((e.clientY - r.top) / r.height) * sh);
    if (x < 0 || y < 0 || x >= sw || y >= sh) return false;
    return ctx.getImageData(x, y, 1, 1).data[3] > 40;
  };
  const bounce = (power = 1) => {
    S.sy.x = 0.95; S.sx.x = 1.035;
    S.ty.v = -unit() * 0.006 * power;
    S.rz.v = (Math.random() - 0.5) * 0.6 * power;
  };

  // lean toward the pointer anywhere over the hero
  const onMove = (e) => {
    if (state.drag) return;
    const r = host.getBoundingClientRect();
    if (e.clientY < r.top - 60 || e.clientY > r.bottom + 60) { S.rx.t = S.ry.t = S.rz.t = S.tx.t = S.ty.t = 0; return; }
    const sr = sp.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (e.clientX - (sr.left + sr.width / 2)) / (r.width * 0.5)));
    const dy = Math.max(-1, Math.min(1, (e.clientY - (sr.top + sr.height / 2)) / (r.height * 0.4)));
    S.ry.t = dx * 6;
    S.rx.t = -dy * 4;
    S.rz.t = dx * 1;
    S.tx.t = dx * unit() * 0.004;
    S.ty.t = dy * unit() * 0.002;
  };
  const onLeave = () => { if (!state.drag) S.rx.t = S.ry.t = S.rz.t = S.tx.t = S.ty.t = 0; };

  const onDown = (e) => {
    if (!hit(e)) return;
    state.drag = { x: e.clientX, y: e.clientY, moved: false };
    sp.setPointerCapture?.(e.pointerId);
    sp.classList.add("grab");
    S.sx.t = 1.012; S.sy.t = 1.012;
  };
  const onDrag = (e) => {
    const d = state.drag;
    if (!d) { sp.style.cursor = hit(e) ? "grab" : "default"; return; }
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true;
    const lim = unit() * 0.022;
    S.tx.t = Math.max(-lim, Math.min(lim, dx * 0.25));
    S.ty.t = Math.max(-lim, Math.min(lim * 0.6, dy * 0.25));
    S.rz.t = Math.max(-18, Math.min(4, dx * 0.04));
    S.ry.t = Math.max(-35, Math.min(9, dx * 0.06));
  };
  const onUp = () => {
    const d = state.drag;
    if (!d) return;
    state.drag = null;
    sp.classList.remove("grab");
    S.tx.t = S.ty.t = S.rz.t = S.ry.t = S.rx.t = 0;
    S.sx.t = S.sy.t = 1;
    S.tx.v = S.tx.x * -0.1; S.ty.v = S.ty.x * -0.1;
    bounce(d.moved ? 0.5 : 1);
  };

  const mv = (e) => { onMove(e); onDrag(e); };
  window.addEventListener("pointermove", mv, { passive: true });
  sp.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  host.addEventListener("pointerleave", onLeave);
  off.push(() => {
    window.removeEventListener("pointermove", mv);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
  });
}

export async function mountBerry() {
  cancelAnimationFrame(raf);
  off.forEach((f) => f());
  off = [];
  const targets = [
    [document.querySelector(".hero"), "/home/hero.jpg", true],
    [document.querySelector(".hero-m"), "/home/hero-mobile.png", false],
  ].filter(([el]) => el);
  const layers = (await Promise.all(targets.map(([el, src, keep]) => attach(el, src, keep).catch((e) => (console.warn("berry", e), null))))).filter(Boolean);
  if (!layers.length) return;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) layers.forEach(wire);

  const frame = () => {
    if (!layers[0].host.isConnected) return;
    for (const l of layers) {
      if (l.host.offsetParent === null) continue;
      const { S, sp } = l;
      if (!reduce) l.drawText(performance.now() / 1000);
      for (const k in S) S[k].step();
      const u = l.host.getBoundingClientRect().width;
      sp.style.transform = `translate(${S.tx.x}px, ${S.ty.x}px) perspective(${u * 1.2}px) rotateX(${S.rx.x}deg) rotateY(${S.ry.x}deg) rotateZ(${S.rz.x}deg) scale(${S.sx.x}, ${S.sy.x})`;
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  // testing helper: ?pose=ry,rx,rz,tx,ty  (degrees / px) holds the strawberry in that pose
  const pose = new URLSearchParams(location.search).get("pose");
  if (pose) {
    const [ry, rx, rz, tx, ty] = pose.split(",").map(Number);
    layers.forEach((l) => {
      l.S.ry.x = l.S.ry.t = ry || 0; l.S.rx.x = l.S.rx.t = rx || 0; l.S.rz.x = l.S.rz.t = rz || 0;
      l.S.tx.x = l.S.tx.t = tx || 0; l.S.ty.x = l.S.ty.t = ty || 0;
    });
  }
}
