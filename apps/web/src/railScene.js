import * as THREE from "three";
import { makeGarment } from "./garment.js";

/** One straight rail against a maroon wall. Units are metres. */
export const RAIL_Y = 0.665;
/** Distance along the rail between neighbouring hangers. */
export const SPACING = 1.2;

/** `holder` slides along the rail; `piece` is the hanger and shirt, which turns and swings. */

const METAL = new THREE.MeshStandardMaterial({ color: "#2a2a2c", roughness: 0.28, metalness: 0.75 });

/** A thin rod between two points, used for hangers. */
function rod(parent, from, to, radius = 0.009) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, from.distanceTo(to), 12), METAL);
  mesh.position.copy(from).add(to).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
  parent.add(mesh);
}

/** The hook sits on the rail at the origin; the shoulders hang below it. */
function hanger(parent) {
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 10, 28, Math.PI * 1.4), METAL);
  hook.rotation.y = Math.PI / 2;
  parent.add(hook);
  const neck = new THREE.Vector3(0, -0.16, 0);
  rod(parent, new THREE.Vector3(0, -0.045, 0), neck);
  for (const s of [-0.25, 0.25]) rod(parent, neck, new THREE.Vector3(s, -0.37, 0));
  rod(parent, new THREE.Vector3(-0.25, -0.37, 0), new THREE.Vector3(0.25, -0.37, 0));
}

/** The shirt's soft shadow on the wall, drawn from its own outline. It is what lifts the shirts off the wall. */
function shadow(image, w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = Math.round((256 * image.height) / image.width);
  const c = canvas.getContext("2d");
  // Only the shadow lands on the canvas: the picture itself is drawn just outside it.
  c.shadowColor = "rgba(0,0,0,.6)";
  c.shadowBlur = 22;
  c.shadowOffsetX = canvas.width;
  c.drawImage(image, canvas.width * 0.1 - canvas.width, canvas.height * 0.1, canvas.width * 0.8, canvas.height * 0.8);
  const map = new THREE.CanvasTexture(canvas);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w / 0.8, h / 0.8),
    new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }),
  );
  mesh.renderOrder = -1;
  return mesh;
}

export function buildRail(images) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#560b21");
  scene.add(new THREE.HemisphereLight("#ffffff", "#9a9a9a", 2.2));
  const lamp = new THREE.DirectionalLight("#ffffff", 2);
  lamp.position.set(-2, 3, 4);
  scene.add(lamp);

  rod(scene, new THREE.Vector3(-40, RAIL_Y, 0), new THREE.Vector3(40, RAIL_Y, 0), 0.011);

  const loader = new THREE.TextureLoader();
  const hung = images.map((img) => {
    const holder = new THREE.Group();
    holder.position.y = RAIL_Y;
    scene.add(holder);
    const piece = new THREE.Group();
    holder.add(piece);
    hanger(piece);

    loader.load(img, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      const image = texture.image;
      const w = Math.min(1.12, (1.2 * image.width) / image.height);
      const h = (w * image.height) / image.width;
      const garment = new THREE.Group();
      garment.add(...makeGarment(texture));
      garment.scale.set(w, h, 1);
      garment.position.y = -0.19 - h / 2;
      piece.add(garment);
      const cast = shadow(image, w, h);
      cast.position.set(0.04, garment.position.y - 0.06, -0.22);
      holder.add(cast);
    });
    return { holder, piece };
  });

  return { scene, hung };
}
