import * as THREE from "three";
import { buildRail, SPACING } from "./railScene.js";
import { trimEdge } from "./garment.js";

const FOV = 30;

/** Mounts the hanging rail of T-shirts into `root` (see tshirtHtml in gallery.js). Returns a cleanup function. */
export function mountRack(root, shirts, onFail) {
  const count = shirts.length;
  /** The rail is a loop: positions count on for ever, and these bring them back to a shirt. */
  const mod = (n) => ((n % count) + count) % count;
  /** The shortest way round from one place to another, in shirts. */
  const around = (n) => mod(n + count / 2) - count / 2;

  const host = root.querySelector(".gx-rack-view");
  const viewer = root.querySelector(".gx-rack-large");
  const dots = [...root.querySelectorAll(".gx-dots button")];
  /** Where the rail is heading (it counts past the last shirt); the 3D loop reads this on every frame. */
  let wanted = 0;
  let index = 0;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch {
    onFail();
    return () => {};
  }

  const show = () => {
    const shirt = shirts[index];
    host.setAttribute("aria-label", shirt.alt);
    viewer.setAttribute("aria-label", shirt.name);
    const img = viewer.querySelector("img");
    const photo = new Image();
    photo.onload = () => shirts[index] === shirt && (img.src = trimEdge(photo).toDataURL());
    photo.src = shirt.img;
    img.alt = shirt.alt;
    dots.forEach((d, i) => (i === index ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
  };
  const goTo = (to) => { wanted = to; index = mod(to); show(); };
  show();

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.appendChild(renderer.domElement);
  const canvas = renderer.domElement;

  const { scene, hung } = buildRail(shirts.map((s) => s.img));
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // How many screen pixels lie between two hangers.
  let spacingPx = 1;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Far enough back that the middle shirt and its hanger always fit.
    const half = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const distance = Math.max(1.62, 1.22 / camera.aspect) / (2 * half);
    camera.position.set(0, 0, distance);
    spacingPx = (SPACING * h) / (2 * half * distance);
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(host);

  // Where you are along the rail, counted in shirts. It starts a little short, so the rail glides in.
  let at = calm ? wanted : wanted - 1.2;
  let press = null;
  // The mouse's position across the view, from -0.5 to 0.5: the middle shirt turns to follow it.
  let hover = 0;

  const down = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    press = { x: e.clientX, at, lastX: e.clientX, lastTime: e.timeStamp, speed: 0, moved: false };
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    if (!e.isPrimary) return;
    const box = canvas.getBoundingClientRect();
    if (e.pointerType === "mouse") hover = (e.clientX - box.left) / box.width - 0.5;
    if (!press) return;
    if (Math.abs(e.clientX - press.x) > 6) press.moved = true;
    if (!press.moved) return;
    at = press.at - (e.clientX - press.x) / spacingPx;
    press.speed = (e.clientX - press.lastX) / Math.max(1, e.timeStamp - press.lastTime);
    press.lastX = e.clientX;
    press.lastTime = e.timeStamp;
  };
  const up = (e) => {
    if (!press || !e.isPrimary) return;
    const { moved, speed, x, lastTime } = press;
    press = null;
    if (moved) {
      // A flick carries on a little way.
      const fling = e.timeStamp - lastTime < 80 ? THREE.MathUtils.clamp((-speed * 180) / spacingPx, -3, 3) : 0;
      let to = Math.round(at + fling);
      const dx = e.clientX - x;
      if (to === wanted && Math.abs(dx) > 40) to += dx < 0 ? 1 : -1;
      goTo(to);
      return;
    }
    // A tap: the middle shirt opens large, one at the side comes to the middle.
    const box = canvas.getBoundingClientRect();
    const offset = e.clientX - box.left - box.width / 2;
    if (Math.abs(offset) < spacingPx / 2) viewer.showModal();
    else goTo(wanted + Math.sign(offset) * Math.max(1, Math.round(Math.abs(offset) / spacingPx)));
  };
  const cancel = () => {
    if (press?.moved) goTo(Math.round(at));
    press = null;
  };
  const leave = () => (hover = 0);
  // Scrolling (wheel or two fingers) moves along the loop, one shirt at a time.
  let scrolled = 0;
  let lastStep = 0;
  const wheel = (e) => {
    if (e.ctrlKey) return; // pinch to zoom
    // Also stops a sideways swipe from taking the browser back a page.
    e.preventDefault();
    scrolled += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 40 : 1);
    if (Math.abs(scrolled) < 40) return;
    if (e.timeStamp - lastStep > 220) {
      goTo(wanted + Math.sign(scrolled));
      lastStep = e.timeStamp;
    }
    scrolled = 0;
  };
  host.addEventListener("wheel", wheel, { passive: false });
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  canvas.addEventListener("pointerleave", leave);

  const onClick = (e) => {
    const b = e.target.closest("[data-step],[data-go]");
    if (!b || !root.contains(b)) return;
    if (b.dataset.step) goTo(wanted + Number(b.dataset.step));
    else goTo(wanted + around(Number(b.dataset.go) - mod(wanted)));
  };
  root.addEventListener("click", onClick);
  const closeViewer = () => viewer.close();
  viewer.addEventListener("click", closeViewer);
  const onKey = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || viewer.open) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") goTo(wanted + 1);
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") goTo(wanted - 1);
  };
  addEventListener("keydown", onKey);

  // The hangers lean as the rail moves, then settle like a pendulum.
  let lean = 0;
  let leanSpeed = 0;
  const timer = new THREE.Timer();
  renderer.setAnimationLoop((time) => {
    timer.update(time);
    const dt = Math.min(timer.getDelta(), 0.05);
    const before = at;
    if (!press?.moved) at += (wanted - at) * (calm ? 1 : 1 - Math.exp(-6 * dt));
    const speed = dt ? (at - before) / dt : 0;
    const push = calm ? 0 : THREE.MathUtils.clamp(speed * 0.045, -0.13, 0.13);
    leanSpeed += ((push - lean) * 38 - leanSpeed * 4) * dt;
    lean += leanSpeed * dt;

    const seconds = time / 1000;
    hung.forEach(({ holder, piece }, i) => {
      // Shirts that leave one end come round to the other, out of sight.
      const d = around(i - at);
      // 1 in the middle of the screen, 0 from one hanger away.
      const middle = Math.max(0, 1 - Math.abs(d));
      holder.position.x = d * SPACING + THREE.MathUtils.clamp(d, -1, 1) * 0.12;
      holder.scale.setScalar(0.8 + 0.2 * middle);
      holder.visible = Math.abs(d) < 5;
      piece.rotation.y = calm ? 0 : middle * (Math.sin(seconds * 0.8) * 0.3 + hover * 1.1) + Math.sin(seconds * 0.6 + i * 1.7) * 0.07 * (1 - middle);
      piece.rotation.z = lean * (1 + Math.sin(i * 2.3) * 0.18);
    });
    renderer.render(scene, camera);
  });

  return () => {
    renderer.setAnimationLoop(null);
    observer.disconnect();
    host.removeEventListener("wheel", wheel);
    root.removeEventListener("click", onClick);
    viewer.removeEventListener("click", closeViewer);
    removeEventListener("keydown", onKey);
    scene.traverse((o) => {
      o.geometry?.dispose();
      for (const m of [o.material].flat()) {
        m?.map?.dispose();
        m?.dispose();
      }
    });
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
