// The 3D objects. One hidden WebGL renderer draws every object, then copies it to that object's own 2D canvas.
// Colours are roles, not values: paper, pale, dark, red. Red is always the part a person decides on.
import * as T from "three";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";

type Role = "paper" | "pale" | "dark" | "red";
export type Palette = Record<Role | "edge", string>;
type V = [number, number, number];
type Add = (geo: T.BufferGeometry, role: Role, at: V, out: V, rot?: V | null, plain?: boolean) => void;

const MAX = 1500;
const SIZE = 0.9 * 1.1;
const OUTLINE = 1;
const LIGHT = (45 * Math.PI) / 180;

const box = (w: number, h: number, d: number, r = 0.06) => {
  r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001);
  const s = new T.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -d / 2);
};
const flat = (w: number, l: number, t: number, r?: number) => box(w, l, t, r).rotateX(-Math.PI / 2); // lies on the table
const cyl = (r: number, h: number) => new T.CylinderGeometry(r, r, h, 44);
const shape = (points: [number, number][], depth: number) => {
  const s = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  s.closePath();
  return new T.ExtrudeGeometry(s, { depth, bevelEnabled: false });
};
const lines = (add: Add, n: number, w: number, top: number, gap: number, z: number, skip: number) => {
  for (let i = 0; i < n; i++)
    if (i !== skip)
      add(box(i % 3 === 2 ? w * 0.6 : w, 0.07, 0.04, 0.03), "dark", [i % 3 === 2 ? -w * 0.2 : 0, top - i * gap, z], [0, 0, 0.25 + i * 0.06]);
};

// Each builder calls add(geometry, colour role, position, how far it travels when apart, rotation)
const build = {
  invoice(add: Add) {
    add(box(1.6, 2.15, 0.05, 0.05), "dark", [0.2, 0.06, -0.3], [0.35, 0.1, -0.75], [0, 0, -0.1]);
    add(box(1.6, 2.15, 0.05, 0.05), "pale", [0.09, 0.03, -0.15], [0.15, 0.05, -0.35], [0, 0, -0.045]);
    add(box(1.6, 2.15, 0.06, 0.05), "paper", [0, 0, 0], [0, 0, 0]);
    add(box(0.42, 0.42, 0.05, 0.05), "dark", [-0.47, 0.74, 0.05], [0, 0.1, 0.45]);
    lines(add, 5, 1.2, 0.32, 0.23, 0.05, 3);
    add(box(1.42, 0.2, 0.09, 0.04), "red", [0, -0.37, 0.08], [0.35, 0, 0.85]);
    add(box(0.6, 0.13, 0.05, 0.03), "dark", [0.38, -0.85, 0.05], [0.1, -0.1, 0.5]);
  },
  letter(add: Add) {
    add(box(2.3, 1.4, 0.06, 0.05), "dark", [0, -0.35, -0.14], [0, -0.1, -0.5]);
    add(shape([[-1.15, 0], [1.15, 0], [0, 0.85]], 0.05), "pale", [0, 0.35, -0.17], [0, 0.25, -0.6]);
    add(box(1.95, 1.5, 0.05, 0.05), "paper", [0, 0.22, -0.03], [0, 0.55, 0]);
    for (let i = 0; i < 3; i++)
      add(box(i === 2 ? 0.8 : 1.45, 0.08, 0.04, 0.03), "dark", [i === 2 ? -0.32 : 0, 0.7 - i * 0.2, 0.02], [0, 0.58, 0.12 + i * 0.1]);
    add(shape([[-1.15, -0.7], [1.15, -0.7], [1.15, 0.7], [0, -0.12], [-1.15, 0.7]], 0.07), "pale", [0, -0.35, 0.04], [0, -0.2, 0.5]);
    add(cyl(0.24, 0.12).rotateX(Math.PI / 2), "red", [0, -0.55, 0.16], [0, -0.1, 1.05]);
  },
  phone(add: Add) {
    add(flat(2.1, 2.2, 0.34, 0.16), "pale", [0, -0.35, 0], [0, -0.2, 0]);
    add(flat(1.12, 1.95, 0.1, 0.08), "paper", [0.4, -0.12, 0], [0.1, 0.12, 0]);
    add(flat(0.9, 0.42, 0.06, 0.04), "dark", [0.4, -0.03, -0.66], [0.1, 0.45, -0.15]);
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 3; c++) {
        const hot = r === 3 && c === 2;
        add(
          flat(0.24, 0.22, hot ? 0.16 : 0.1, 0.05),
          hot ? "red" : "dark",
          [0.09 + c * 0.31, hot ? 0.01 : -0.02, -0.2 + r * 0.3],
          [0.1 + (c - 1) * 0.08, hot ? 1 : 0.4 + r * 0.06, (r - 1.5) * 0.07],
        );
      }
    add(flat(0.46, 2.2, 0.24, 0.2), "dark", [-0.62, 0.32, 0], [-0.35, 0.75, 0]);
    add(flat(0.52, 0.56, 0.3, 0.22), "dark", [-0.62, 0.06, -0.8], [-0.35, 0.75, 0]);
    add(flat(0.52, 0.56, 0.3, 0.22), "dark", [-0.62, 0.06, 0.8], [-0.35, 0.75, 0]);
    const pts: T.Vector3[] = [];
    for (let i = 0; i <= 120; i++) {
      const a = i * 0.55;
      pts.push(new T.Vector3(-1.2 - i * 0.001 + Math.cos(a) * 0.09, -0.36 + Math.sin(a) * 0.09, 1 - i * 0.0135));
    }
    add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 240, 0.026, 6), "dark", [0, 0, 0], [-0.25, -0.1, 0], null, true);
  },
  documents(add: Add) {
    const turn = [0.1, -0.14, 0.06, -0.04];
    (["dark", "pale", "paper", "pale"] as const).forEach((c, i) => {
      add(flat(1.7, 2.1, 0.2, 0.05), c, [0, -0.62 + i * 0.24, 0], [0, i * 0.3 - 0.35, 0], [0, turn[i], 0]);
      if (i !== 2)
        add(flat(0.42, 0.3, 0.05, 0.05), c === "dark" ? "pale" : "dark", [-0.5 + i * 0.36, -0.62 + i * 0.24, 1.1], [0, i * 0.3 - 0.35, 0.12], [0, turn[i], 0]);
    });
    add(flat(0.55, 0.62, 0.07, 0.05), "red", [0.35, -0.14, 1.18], [0.05, 0.28, 0.6], [0, 0.06, 0]);
    add(flat(1.5, 1.9, 0.03, 0.03), "paper", [0.03, 0.24, 0], [0, 0.95, 0], [0, 0.1, 0]);
    for (let i = 0; i < 5; i++)
      add(flat(i % 3 === 2 ? 0.7 : 1.1, 0.08, 0.03, 0.03), "dark", [i % 3 === 2 ? -0.17 : 0.03, 0.27, -0.6 + i * 0.28], [0, 1 + i * 0.02, 0], [0, 0.1, 0]);
  },
  calendar(add: Add) {
    const lean = -0.2;
    add(box(2.2, 1.9, 0.06, 0.06), "dark", [0, -0.02, -0.42], [0, 0, -0.6], [0.24, 0, 0]);
    add(box(2.2, 1.9, 0.07, 0.06), "paper", [0, -0.02, 0], [0, 0, 0], [lean, 0, 0]);
    const on = (x: number, y: number, z: number): V => [x, -0.02 + y * Math.cos(lean) - z * Math.sin(lean), y * Math.sin(lean) + z * Math.cos(lean)];
    add(box(2.2, 0.42, 0.08, 0.06), "dark", on(0, 0.74, 0.04), [0, 0.3, 0.2], [lean, 0, 0]);
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 5; c++) {
        const hot = r === 2 && c === 3;
        add(
          box(0.31, 0.25, hot ? 0.14 : 0.06, 0.04),
          hot ? "red" : "pale",
          on(-0.8 + c * 0.4, 0.34 - r * 0.32, hot ? 0.1 : 0.06),
          [(c - 2) * 0.12, (1.5 - r) * 0.12, hot ? 1 : 0.35],
          [lean, 0, 0],
        );
      }
    for (const x of [-0.7, -0.35, 0.35, 0.7])
      add(new T.TorusGeometry(0.15, 0.028, 8, 28).rotateY(Math.PI / 2), "dark", [x, 0.96, -0.2], [0, 0.4, 0], null, true);
  },
  dashboard(add: Add) {
    add(flat(2.4, 2, 0.14, 0.08), "dark", [0, -0.75, 0], [0, -0.15, 0]);
    add(flat(2.24, 1.84, 0.08, 0.05), "paper", [0, -0.64, 0], [0, 0, 0]);
    [0.5, 0.85, 0.65, 1.25, 0.95].forEach((h, i) =>
      add(flat(0.26, 0.4, h, 0.04), i === 3 ? "red" : i % 2 ? "dark" : "pale", [-0.86 + i * 0.37, -0.6 + h / 2, -0.48], [(i - 2) * 0.12, i === 3 ? 0.75 : 0.3, -0.1]),
    );
    add(flat(0.86, 0.74, 0.1, 0.05), "pale", [-0.6, -0.55, 0.42], [-0.2, 0.35, 0.2]);
    add(cyl(0.27, 0.1), "dark", [-0.6, -0.45, 0.42], [-0.2, 0.65, 0.2]);
    add(cyl(0.13, 0.12), "paper", [-0.6, -0.43, 0.42], [-0.2, 0.85, 0.2]);
    for (let i = 0; i < 3; i++)
      add(flat(0.98 - i * 0.2, 0.15, 0.08, 0.04), i ? "pale" : "dark", [0.5 - i * 0.1, -0.56, 0.16 + i * 0.26], [0.25, 0.25 + i * 0.12, 0.1]);
  },
};
export type Kind = keyof typeof build;

const pose: Record<Kind, [number, number]> = {
  invoice: [-0.08, -0.5],
  letter: [-0.02, 0.5],
  phone: [0.38, 0.62],
  documents: [0.3, -0.55],
  calendar: [0.04, 0.48],
  dashboard: [0.36, -0.6],
};

export class Obj {
  e = 0;
  te = 0;
  rx = 0;
  ry = 0;
  trx = 0;
  try = 0;
  zoom = 1;
  vis = false;
  dirty = true;
  /** Light and dark swapped: the chosen cell when motion is off. */
  flip = false;
  private cx: CanvasRenderingContext2D;
  private kind: Kind;
  private inCell: boolean;
  private scene = new T.Scene();
  private g = new T.Group();
  private cam = new T.PerspectiveCamera(24, 1, 0.1, 60);
  private m: Record<Role, T.MeshLambertMaterial>;
  private lm = new LineMaterial({ linewidth: 2 });
  private parts: { p: T.Group; at: V; out: V }[] = [];
  private sun = new T.DirectionalLight(0xffffff, 0.62);
  private watch: { disconnect(): void }[];

  constructor(
    readonly cv: HTMLCanvasElement,
    private gl: T.WebGLRenderer,
    private colours: Palette,
  ) {
    this.cx = cv.getContext("2d")!;
    this.kind = cv.dataset.obj as Kind;
    this.inCell = !!cv.closest("[data-cell]");
    this.scene.add(this.g);
    this.cam.position.set(0, 2.1, 10);
    this.cam.lookAt(0, 0, 0);
    const mat = () => new T.MeshLambertMaterial({ polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    this.m = { paper: mat(), pale: mat(), dark: mat(), red: mat() };
    build[this.kind]((geo, role, at, out, rot, plain) => {
      const p = new T.Group();
      const mesh = new T.Mesh(geo, this.m[role]);
      mesh.castShadow = mesh.receiveShadow = true;
      p.add(mesh);
      if (!plain) {
        const edges = new T.EdgesGeometry(geo, 32);
        p.add(new LineSegments2(new LineSegmentsGeometry().fromEdgesGeometry(edges), this.lm));
        edges.dispose();
      }
      if (rot) p.rotation.set(...rot);
      this.parts.push({ p, at, out });
      this.g.add(p);
    });
    this.scene.add(new T.HemisphereLight(0xffffff, 0xffffff, 0.72));
    this.sun.castShadow = true;
    this.sun.position.set(Math.sin(LIGHT) * 6, 6, Math.cos(LIGHT) * 4 + 2);
    this.sun.shadow.mapSize.set(1024, 1024);
    Object.assign(this.sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 16 });
    this.sun.shadow.radius = 3;
    this.sun.shadow.bias = -0.002;
    this.scene.add(this.sun);
    const floor = new T.Mesh(new T.PlaneGeometry(14, 14), new T.ShadowMaterial({ opacity: 0.16 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.25;
    floor.receiveShadow = true;
    this.scene.add(floor);
    const io = new IntersectionObserver(
      (r) => {
        this.vis = r[r.length - 1].isIntersecting;
        this.dirty = true;
      },
      { rootMargin: "80px" },
    );
    io.observe(cv);
    const ro = new ResizeObserver(() => (this.dirty = true));
    ro.observe(cv);
    this.watch = [io, ro];
    this.style();
  }

  style() {
    const col = (m: { color: T.Color }, c: string) => m.color.setStyle(c).convertSRGBToLinear();
    const { paper, pale, dark, red, edge } = this.colours;
    col(this.m.paper, this.flip ? dark : paper);
    col(this.m.pale, pale);
    col(this.m.dark, this.flip ? paper : dark);
    col(this.m.red, red);
    col(this.lm, edge);
    this.dirty = true;
  }

  step(k: number, still: boolean) {
    const mv = (a: number, b: number) => (still ? b : Math.abs(b - a) < 0.0006 ? b : a + (b - a) * k);
    const { e, rx, ry } = this;
    this.e = mv(this.e, this.te);
    this.rx = mv(this.rx, this.trx);
    this.ry = mv(this.ry, this.try);
    if (e !== this.e || rx !== this.rx || ry !== this.ry) this.dirty = true;
    // a lost WebGL context draws nothing: keep the old picture and stay dirty until it is back
    if (this.vis && this.dirty && !this.gl.getContext().isContextLost()) this.draw(still);
  }

  private draw(still: boolean) {
    const cw = this.cv.offsetWidth;
    const ch = this.cv.offsetHeight;
    if (!cw || !ch) return;
    const dpr = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2);
    const z = this.zoom > 1.9 ? 3 : this.zoom > 1.15 ? 2 : 1;
    const q = Math.min(dpr * z, MAX / cw, MAX / ch);
    const w = Math.round(cw * q);
    const h = Math.round(ch * q);
    if (this.cv.width !== w || this.cv.height !== h) {
      this.cv.width = w;
      this.cv.height = h;
    }
    const e = this.e;
    for (const { p, at, out } of this.parts) p.position.set(at[0] + out[0] * e, at[1] + out[1] * e, at[2] + out[2] * e);
    const [px, py] = pose[this.kind];
    this.g.rotation.set(
      px + this.rx + (still ? 0.1 : 0),
      py + this.ry + (still ? Math.sign(py) * 0.22 : 0) + e * 0.16 * Math.sign(py),
      still ? -0.07 * Math.sign(py) : 0,
    );
    this.g.scale.setScalar(SIZE);
    this.cam.aspect = w / h;
    this.cam.zoom = Math.min(1, (w * (this.inCell ? 0.7 : 1)) / h);
    this.cam.updateProjectionMatrix();
    this.lm.linewidth = OUTLINE * (w / (cw * this.zoom));
    this.lm.resolution.set(w, h);
    const gl = this.gl;
    gl.setViewport(0, 0, w, h);
    gl.setScissor(0, 0, w, h);
    gl.clear();
    gl.render(this.scene, this.cam);
    this.cx.clearRect(0, 0, w, h);
    this.cx.drawImage(gl.domElement, 0, MAX - h, w, h, 0, 0, w, h);
    this.dirty = false;
  }

  dispose() {
    this.watch.forEach((o) => o.disconnect());
    this.scene.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        (o.material as T.Material).dispose();
      }
    });
    this.lm.dispose();
    Object.values(this.m).forEach((m) => m.dispose());
    this.sun.shadow.map?.dispose();
  }
}

const idle = (run: () => void) => {
  if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 1000 });
  else setTimeout(run, 50);
};

/**
 * Builds each object only when its canvas comes near the view, one per idle slot. The renderer is made with the first
 * one; onFail is called if WebGL is not available.
 */
export function createObjects(
  canvases: HTMLCanvasElement[],
  colours: Palette,
  onBuilt: (o: Obj) => void,
  onFail: (err: unknown) => void,
) {
  const all: Obj[] = [];
  const queue: HTMLCanvasElement[] = [];
  let gl: T.WebGLRenderer | null = null;
  let waiting = false;
  let dead = false;

  const renderer = () => {
    const r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(1);
    r.setSize(MAX, MAX, false);
    r.outputEncoding = T.sRGBEncoding;
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    r.setClearColor(0, 0);
    r.setScissorTest(true);
    return r;
  };
  // One piece of work per slot: first the renderer, then an object at a time.
  const work = () => {
    waiting = false;
    if (dead || !queue.length) return;
    try {
      if (!gl) gl = renderer();
      else {
        const o = new Obj(queue.shift()!, gl, colours);
        all.push(o);
        onBuilt(o);
      }
    } catch (err) {
      dead = true;
      return onFail(err);
    }
    schedule();
  };
  const schedule = () => {
    if (waiting || !queue.length) return;
    waiting = true;
    idle(work);
  };
  const near = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        near.unobserve(e.target);
        queue.push(e.target as HTMLCanvasElement);
      }
      schedule();
    },
    { rootMargin: "300px" },
  );
  canvases.forEach((cv) => near.observe(cv));

  return {
    all,
    dispose() {
      dead = true;
      near.disconnect();
      all.forEach((o) => o.dispose());
      gl?.dispose();
      gl?.forceContextLoss();
    },
  };
}
