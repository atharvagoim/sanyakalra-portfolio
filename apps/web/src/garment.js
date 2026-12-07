import * as THREE from "three";

/** Shaves the pale rim left over from cutting the shirt out of its photo. */
export function trimEdge(image) {
  const r = Math.max(1.5, image.width / 300);
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const c = canvas.getContext("2d");
  c.drawImage(image, 0, 0);
  // Keep only what is still inside the outline when it is nudged each way.
  c.globalCompositeOperation = "destination-in";
  for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) c.drawImage(image, x * r, y * r);
  return canvas;
}

/**
 * Turns a flat cut-out of a T-shirt into a padded 3D shape: thickest in the body, closing to nothing at
 * the outline, with a few folds. The unit size is 1 x 1, so the caller scales it to the shirt's size.
 */
export function makeGarment(texture) {
  const image = trimEdge(texture.image);
  texture.image = image;
  texture.needsUpdate = true;
  const cols = 128;
  const rows = Math.round((cols * image.height) / image.width);
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const c = canvas.getContext("2d", { willReadFrequently: true });
  c.drawImage(image, 0, 0, cols, rows);
  const pixels = c.getImageData(0, 0, cols, rows);

  // How far each point is from the outline (two sweeps of a distance transform).
  const far = new Float32Array(cols * rows);
  for (let i = 0; i < far.length; i++) far[i] = pixels.data[i * 4 + 3] > 127 ? 1e4 : 0;
  const at = (x, y) => (x < 0 || y < 0 || x >= cols || y >= rows ? 0 : far[y * cols + x]);
  const relax = (x, y, dx, dy) => {
    far[y * cols + x] = Math.min(far[y * cols + x], at(x + dx, y) + 1, at(x, y + dy) + 1, at(x + dx, y + dy) + 1.41);
  };
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) relax(x, y, -1, -1);
  for (let y = rows - 1; y >= 0; y--) for (let x = cols - 1; x >= 0; x--) relax(x, y, 1, 1);

  // Smooth the distances, so the padding has no ridges or stair steps.
  for (let pass = 0; pass < 3; pass++) {
    const source = far.slice();
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        if (!source[i]) continue;
        far[i] = (source[i] * 4 + source[i - 1] + source[i + 1] + source[i - cols] + source[i + cols]) / 8;
      }
    }
  }
  const sample = (u, v) => {
    const x = u * (cols - 1);
    const y = (1 - v) * (rows - 1);
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const top = THREE.MathUtils.lerp(at(x0, y0), at(x0 + 1, y0), x - x0);
    const bottom = THREE.MathUtils.lerp(at(x0, y0 + 1), at(x0 + 1, y0 + 1), x - x0);
    return THREE.MathUtils.lerp(top, bottom, y - y0);
  };

  // The cloth's average colour, for the plain reverse side.
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < far.length; i++) {
    const p = i * 4;
    // Sleeves are rarely printed on, so sample the colour from the outer thirds.
    const x = i % cols;
    if (pixels.data[p + 3] > 127 && (x < cols * 0.22 || x > cols * 0.78)) {
      r += pixels.data[p];
      g += pixels.data[p + 1];
      b += pixels.data[p + 2];
      n++;
    }
  }
  // The reverse side is the same outline at full resolution, filled with that colour.
  const reverse = document.createElement("canvas");
  reverse.width = image.width;
  reverse.height = image.height;
  const rc = reverse.getContext("2d");
  rc.drawImage(image, 0, 0);
  rc.globalCompositeOperation = "source-in";
  rc.fillStyle = `rgb(${r / n || 128}, ${g / n || 128}, ${b / n || 128})`;
  rc.fillRect(0, 0, image.width, image.height);
  const plain = new THREE.CanvasTexture(reverse);
  plain.colorSpace = THREE.SRGBColorSpace;
  plain.anisotropy = 8;

  const shell = (side) => {
    const geometry = new THREE.PlaneGeometry(1, 1, 96, 96);
    const position = geometry.attributes.position;
    const uv = geometry.attributes.uv;
    for (let i = 0; i < position.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      const d = sample(u, v);
      // Rises gently from the outline: a steep edge would look ragged when turned.
      const body = Math.sin(Math.min(d / 20, 1) * Math.PI / 2);
      // Folds deepen towards the hem, where fabric hangs loose.
      const folds = Math.sin(u * 24 + Math.sin(v * 6) * 1.6) * 0.012 * (1.1 - v) * Math.min(d / 12, 1);
      position.setZ(i, side * (body * (side > 0 ? 0.11 : 0.07) + folds * side));
    }
    geometry.computeVertexNormals();
    // Shading is baked in, so the print keeps its true colours where it faces you.
    const normal = geometry.attributes.normal;
    const light = new THREE.Vector3(-0.35, 0.45, 0.82).normalize();
    const shade = new Float32Array(position.count * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(normal, i);
      if (side < 0) v.negate();
      const s = THREE.MathUtils.clamp(0.4 + 0.73 * Math.max(0, v.dot(light)), 0.4, 1.1);
      shade.fill(s, i * 3, i * 3 + 3);
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(shade, 3));
    return geometry;
  };

  // Blended rather than cut at a threshold, so the anti-aliased edge of the picture survives.
  const material = (map, side) =>
    new THREE.MeshBasicMaterial({ map, side, transparent: true, alphaTest: 0.04, vertexColors: true, toneMapped: false });
  const front = new THREE.Mesh(shell(1), material(texture, THREE.FrontSide));
  const back = new THREE.Mesh(shell(-1), material(plain, THREE.BackSide));
  back.renderOrder = 1;
  front.renderOrder = 2;
  // Taps are caught by the flat backdrop of each bay: testing every fold would be wasted work.
  front.raycast = back.raycast = () => {};
  return [front, back];
}
