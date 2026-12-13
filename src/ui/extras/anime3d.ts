// Real-time Three.js 3D anime VFX layer & UV-mapped 3D screen-shatter reveal.
//
// Layers a transparent WebGLRenderer inside `.anime-stage` to add genuine 3D
// volumetric depth to Favorite Set anime entrances:
//   - 'ugin'     : Rotating 3D planeswalker astral rings, orbiting faceted
//                  colorless spirit-fire crystals, and rushing 3D spectral motes
//   - 'elements' : Tumbling 3D basalt monolith shards & 3D helical elemental rings
//   - Shatter    : Slices the live climax frame into ~70 UV-mapped 3D glass/crystal
//                  shards with glowing fracture lines that crack and explode toward
//                  the camera, revealing the themed website underneath!
import * as THREE from 'three';

export type ThreeMode = 'none' | 'ugin' | 'elements';

export interface ThreeState {
  mode: ThreeMode;
  subMode?: string;
  localTime: number;
  progress: number;
  intensity: number;
}

interface FloatingCrystal {
  mesh: THREE.Mesh;
  angle: number;
  radius: number;
  speed: number;
  zSpeed: number;
  rotSpeed: THREE.Vector3;
  baseY: number;
}

interface GlassShard {
  group: THREE.Group;
  mat: THREE.MeshBasicMaterial;
  edgeMat: THREE.LineBasicMaterial;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  delay: number;
  baseX: number;
  baseY: number;
}

const rand = (min: number, max: number): number => min + Math.random() * (max - min);

export class Anime3DStage {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private width = 1;
  private height = 1;
  private disposed = false;

  // Ugin planeswalker 3D rig
  private readonly uginGroup = new THREE.Group();
  private readonly uginRings: THREE.Mesh[] = [];
  private readonly uginCrystals: FloatingCrystal[] = [];
  private uginMotes: THREE.Points | null = null;

  // Elemental 3D rig (for TLA / elemental sets)
  private readonly elemGroup = new THREE.Group();
  private readonly elemRocks: FloatingCrystal[] = [];
  private readonly elemOrbs: Array<{ mesh: THREE.Mesh; ring: THREE.Mesh; color: number }> = [];

  // 3D Screen-Shatter rig
  private shards: GlassShard[] = [];
  private shatterElapsed = 0;
  private shatterActive = false;
  private shatterTexture: THREE.Texture | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0x000000, 0);
    this.camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 100);
    this.camera.position.set(0, 0, 10);

    // Crisp anime rim lighting for 3D faceted crystals & rocks
    const amb = new THREE.AmbientLight(0xbbeeff, 0.9);
    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(4, 6, 8);
    const rim = new THREE.PointLight(0x66f5ff, 3.2, 30);
    rim.position.set(0, 0, 4);
    this.scene.add(amb, key, rim);

    this.buildUginRig();
    this.buildElementRig();
    this.resize();
  }

  private buildUginRig(): void {
    this.uginGroup.visible = false;
    this.scene.add(this.uginGroup);

    // 3 tilted concentric planeswalker geometric astral rings
    const ringSpecs = [
      { r: 2.35, tube: 0.028, seg: 64, color: 0x9cfcff, tiltX: 0.95, tiltY: 0.25 },
      { r: 3.15, tube: 0.022, seg: 6, color: 0xe6ffff, tiltX: -0.72, tiltY: 0.48 },
      { r: 4.15, tube: 0.018, seg: 64, color: 0x4ae8ff, tiltX: 0.55, tiltY: -0.62 },
    ];
    for (const spec of ringSpecs) {
      const geo = new THREE.TorusGeometry(spec.r, spec.tube, 8, spec.seg);
      const mat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(spec.tiltX, spec.tiltY, 0);
      this.uginGroup.add(mesh);
      this.uginRings.push(mesh);
    }

    // 26 levitating 3D faceted colorless spirit-fire crystal shards
    const crystalGeo = new THREE.OctahedronGeometry(0.24, 0);
    const wireGeo = new THREE.EdgesGeometry(crystalGeo);
    for (let i = 0; i < 26; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0xe8ffff : 0x7ef2ff,
        emissive: 0x26b9d8,
        emissiveIntensity: 0.85,
        roughness: 0.14,
        metalness: 0.35,
        transparent: true,
        opacity: 0.78,
      });
      const mesh = new THREE.Mesh(crystalGeo, mat);
      const s = rand(0.55, 1.55);
      mesh.scale.set(s * 0.65, s * 1.45, s * 0.65);

      const edge = new THREE.LineSegments(
        wireGeo,
        new THREE.LineBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.75,
          blending: THREE.AdditiveBlending,
        }),
      );
      mesh.add(edge);

      const angle = rand(0, Math.PI * 2);
      const radius = rand(1.9, 5.8);
      const z = rand(-12, 4.5);
      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.68, z);
      this.uginGroup.add(mesh);
      this.uginCrystals.push({
        mesh,
        angle,
        radius,
        speed: rand(0.4, 1.35) * (Math.random() < 0.5 ? 1 : -1),
        zSpeed: rand(2.2, 6.2),
        rotSpeed: new THREE.Vector3(rand(-2.4, 2.4), rand(-2.8, 2.8), rand(-1.8, 1.8)),
        baseY: mesh.position.y,
      });
    }

    // 140 3D spectral motes rushing past camera
    const count = 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = rand(-9, 9);
      pos[i * 3 + 1] = rand(-5.5, 5.5);
      pos[i * 3 + 2] = rand(-18, 8);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xb6fcff,
      size: 0.11,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.uginMotes = new THREE.Points(ptsGeo, ptsMat);
    this.uginGroup.add(this.uginMotes);
  }

  private buildElementRig(): void {
    this.elemGroup.visible = false;
    this.scene.add(this.elemGroup);

    // 18 tumbling 3D basalt monolith shards for earth/action cuts
    const rockGeo = new THREE.DodecahedronGeometry(0.28, 0);
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x3a342e,
        emissive: 0x4b3b1e,
        emissiveIntensity: 0.3,
        roughness: 0.72,
        metalness: 0.12,
      });
      const mesh = new THREE.Mesh(rockGeo, mat);
      mesh.scale.set(rand(0.6, 1.4), rand(1.1, 2.1), rand(0.6, 1.3));
      const angle = rand(0, Math.PI * 2);
      const radius = rand(2.2, 5.8);
      mesh.position.set(Math.cos(angle) * radius, rand(-4.5, 2.5), rand(-5, 4.5));
      this.elemGroup.add(mesh);
      this.elemRocks.push({
        mesh,
        angle,
        radius,
        speed: rand(0.3, 0.9),
        zSpeed: rand(1.8, 4.2),
        rotSpeed: new THREE.Vector3(rand(-3, 3), rand(-3, 3), rand(-2, 2)),
        baseY: mesh.position.y,
      });
    }

    // 4 glowing 3D elemental crystal spheres & tilted rings for convergence finale
    const orbColors = [0xff7a2a, 0x7fe070, 0x54cbff, 0xf2fbff];
    const orbGeo = new THREE.IcosahedronGeometry(0.32, 1);
    const ringGeo = new THREE.TorusGeometry(0.55, 0.024, 8, 32);
    for (const color of orbColors) {
      const mesh = new THREE.Mesh(
        orbGeo,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      const ring = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.7,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      mesh.visible = false;
      ring.visible = false;
      this.elemGroup.add(mesh, ring);
      this.elemOrbs.push({ mesh, ring, color });
    }
  }

  resize(): void {
    if (this.disposed) return;
    this.width = Math.max(1, window.innerWidth);
    this.height = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
  }

  /**
   * Slices `img` into ~70 UV-mapped 3D crystal/glass shards covering the full
   * viewport (`object-fit: cover` matched with `imgScale`) that crack and then
   * explode outward in 3D space, exposing the themed website behind the canvas.
   */
  triggerShatter(img: HTMLImageElement, imgScale = 1.24, edgeColorHex = 0x8efcff): void {
    if (this.disposed || this.shatterActive) return;
    this.shatterActive = true;
    this.shatterElapsed = 0;

    // Hide ambient props during the final glass burst so the site shines cleanly through
    this.uginGroup.visible = false;
    this.elemGroup.visible = false;

    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    this.shatterTexture = tex;

    const viewH = 2 * this.camera.position.z * Math.tan((this.camera.fov * Math.PI) / 360);
    const viewW = viewH * this.camera.aspect;

    // Match CSS object-fit: cover + zoom scale so there is zero pop when swapping 2D -> 3D
    const imgAspect = Math.max(0.1, (img.naturalWidth || 16) / (img.naturalHeight || 9));
    const viewAspect = this.width / this.height;
    let uSpan = 1;
    let vSpan = 1;
    if (imgAspect > viewAspect) {
      uSpan = viewAspect / imgAspect;
    } else {
      vSpan = imgAspect / viewAspect;
    }
    uSpan /= Math.max(1, imgScale);
    vSpan /= Math.max(1, imgScale);
    const uOff = (1 - uSpan) * 0.5;
    const vOff = (1 - vSpan) * 0.5;

    const cols = 7;
    const rows = 5;
    const grid: Array<Array<{ nx: number; ny: number }>> = [];

    for (let r = 0; r <= rows; r++) {
      const row: Array<{ nx: number; ny: number }> = [];
      for (let c = 0; c <= cols; c++) {
        let nx = c / cols;
        let ny = r / rows;
        if (c > 0 && c < cols) nx += rand(-0.36 / cols, 0.36 / cols);
        if (r > 0 && r < rows) ny += rand(-0.36 / rows, 0.36 / rows);
        row.push({ nx, ny });
      }
      grid.push(row);
    }

    const group = new THREE.Group();
    this.scene.add(group);
    this.shards = [];

    const makeShard = (p0: { nx: number; ny: number }, p1: { nx: number; ny: number }, p2: { nx: number; ny: number }): void => {
      const pts = [p0, p1, p2].map((p) => ({
        x: (p.nx - 0.5) * viewW,
        y: (p.ny - 0.5) * viewH,
        u: uOff + p.nx * uSpan,
        v: vOff + p.ny * vSpan,
      }));
      const cx = (pts[0]!.x + pts[1]!.x + pts[2]!.x) / 3;
      const cy = (pts[0]!.y + pts[1]!.y + pts[2]!.y) / 3;

      const positions = new Float32Array([
        pts[0]!.x - cx, pts[0]!.y - cy, 0,
        pts[1]!.x - cx, pts[1]!.y - cy, 0,
        pts[2]!.x - cx, pts[2]!.y - cy, 0,
      ]);
      const uvs = new Float32Array([
        pts[0]!.u, pts[0]!.v,
        pts[1]!.u, pts[1]!.v,
        pts[2]!.u, pts[2]!.v,
      ]);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(geo, mat);

      // Glowing crystalline fracture rim along the shard perimeter
      const edgeGeo = new THREE.BufferGeometry();
      edgeGeo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
      const edgeMat = new THREE.LineBasicMaterial({
        color: edgeColorHex,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      });
      const border = new THREE.LineLoop(edgeGeo, edgeMat);
      border.position.z = 0.015;

      const shardGroup = new THREE.Group();
      shardGroup.position.set(cx, cy, 0);
      shardGroup.add(mesh, border);
      group.add(shardGroup);

      // Radial explosive burst centered on Ugin's blast core
      const dist = Math.hypot(cx, cy) + 0.01;
      const dirX = cx / dist;
      const dirY = cy / dist;
      const centerFactor = Math.max(0.25, 1.35 - dist / (Math.max(viewW, viewH) * 0.6));

      this.shards.push({
        group: shardGroup,
        mat,
        edgeMat,
        vx: dirX * rand(4.5, 11.5) * (0.7 + centerFactor * 0.5) + rand(-1.4, 1.4),
        vy: dirY * rand(4.2, 10.5) + rand(0.5, 3.2),
        vz: rand(5.5, 15.5) * centerFactor,
        rx: rand(-6.5, 6.5),
        ry: rand(-7.5, 7.5),
        rz: rand(-5.5, 5.5),
        delay: Math.min(0.14, dist * 0.018),
        baseX: cx,
        baseY: cy,
      });
    };

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bl = grid[r]![c]!;
        const br = grid[r]![c + 1]!;
        const tl = grid[r + 1]![c]!;
        const tr = grid[r + 1]![c + 1]!;
        if (Math.random() < 0.5) {
          makeShard(bl, br, tr);
          makeShard(bl, tr, tl);
        } else {
          makeShard(bl, br, tl);
          makeShard(br, tr, tl);
        }
      }
    }
  }

  render(dt: number, state: ThreeState): void {
    if (this.disposed) return;
    const clampedDt = Math.min(Math.max(dt, 0.001), 0.05);

    if (this.shatterActive) {
      this.updateShatter(clampedDt);
      this.renderer.render(this.scene, this.camera);
      return;
    }

    this.uginGroup.visible = state.mode === 'ugin';
    this.elemGroup.visible = state.mode === 'elements';

    if (state.mode === 'ugin') {
      this.updateUgin(clampedDt, state);
    } else if (state.mode === 'elements') {
      this.updateElements(clampedDt, state);
    }

    this.renderer.render(this.scene, this.camera);
  }

  private updateUgin(dt: number, state: ThreeState): void {
    const t = state.localTime;
    const boost = state.intensity;

    // Spin concentric planeswalker arcane halos in 3D space
    this.uginRings.forEach((ring, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      ring.rotation.z += dt * (0.9 + i * 0.45) * dir * boost;
      ring.rotation.x += dt * 0.25 * dir;
      const pulse = 0.85 + Math.sin(t * 4.5 + i * 1.4) * 0.1 + state.progress * 0.35;
      ring.scale.setScalar(pulse);
    });

    // Orbit & stream 3D spirit-fire crystal shards past the camera
    for (const c of this.uginCrystals) {
      c.angle += dt * c.speed * boost;
      c.mesh.position.z += dt * c.zSpeed * boost;
      if (c.mesh.position.z > 8.5) {
        c.mesh.position.z = rand(-14, -7);
      }
      c.mesh.position.x = Math.cos(c.angle) * c.radius;
      c.mesh.position.y = Math.sin(c.angle) * c.radius * 0.65;
      c.mesh.rotation.x += c.rotSpeed.x * dt;
      c.mesh.rotation.y += c.rotSpeed.y * dt;
      c.mesh.rotation.z += c.rotSpeed.z * dt;
    }

    // Stream 3D spectral motes toward viewer
    if (this.uginMotes) {
      const attr = this.uginMotes.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i++) {
        let z = attr.getZ(i) + dt * 9.5 * boost;
        if (z > 8.5) z = -18;
        attr.setZ(i, z);
      }
      attr.needsUpdate = true;
    }
  }

  private updateElements(dt: number, state: ThreeState): void {
    const isEarth = state.subMode === 'earth';
    const isConverge = state.subMode === 'converge';

    for (const r of this.elemRocks) {
      r.mesh.visible = isEarth;
      if (!isEarth) continue;
      r.mesh.position.y += dt * 4.8 * state.intensity;
      r.mesh.position.z += dt * r.zSpeed;
      r.mesh.rotation.x += r.rotSpeed.x * dt;
      r.mesh.rotation.y += r.rotSpeed.y * dt;
      r.mesh.rotation.z += r.rotSpeed.z * dt;
      if (r.mesh.position.y > 5.5) r.mesh.position.y = -4.5;
    }

    const p = Math.min(1, Math.max(0, state.progress));
    const radius = 3.6 * Math.pow(1 - p, 1.25);
    const spin = p * p * 11 + p * 4.5;

    this.elemOrbs.forEach((item, i) => {
      item.mesh.visible = isConverge;
      item.ring.visible = isConverge;
      if (!isConverge) return;
      const a = spin + (i * Math.PI) / 2;
      const x = Math.cos(a) * radius;
      const y = Math.sin(a) * radius * 0.78;
      const z = Math.sin(a * 2 + i) * 2.2 * (1 - p) + p * 3.5;
      item.mesh.position.set(x, y, z);
      item.mesh.rotation.x += dt * 4;
      item.mesh.rotation.y += dt * 5;
      const s = 0.85 + p * 1.1;
      item.mesh.scale.setScalar(s);

      item.ring.position.set(x, y, z);
      item.ring.rotation.set(a, a * 0.7, i);
      item.ring.scale.setScalar(s * 1.1);
    });
  }

  private updateShatter(dt: number): void {
    this.shatterElapsed += dt;
    const crackHold = 0.22;

    if (this.shatterElapsed < crackHold) {
      // Phase A: glowing cracks sear open across the screen with micro-tremor tension
      const u = this.shatterElapsed / crackHold;
      for (const s of this.shards) {
        const spread = 1 + u * 0.025;
        s.group.position.x = s.baseX * spread + rand(-0.02, 0.02);
        s.group.position.y = s.baseY * spread + rand(-0.02, 0.02);
        s.edgeMat.opacity = 0.4 + u * 0.6;
      }
      return;
    }

    // Phase B: explosive 3D shard burst revealing the live site underneath!
    const burstT = this.shatterElapsed - crackHold;
    for (const s of this.shards) {
      const localT = Math.max(0, burstT - s.delay);
      if (localT <= 0) continue;
      s.group.position.x = s.baseX + s.vx * localT;
      s.group.position.y = s.baseY + s.vy * localT - 4.8 * localT * localT;
      s.group.position.z = s.vz * localT;
      s.group.rotation.x = s.rx * localT;
      s.group.rotation.y = s.ry * localT;
      s.group.rotation.z = s.rz * localT;

      const fade = Math.max(0, 1 - Math.max(0, localT - 0.35) / 0.68);
      s.mat.opacity = fade;
      s.edgeMat.opacity = fade * 0.95;
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
    this.shatterTexture?.dispose();
    this.renderer.dispose();
  }
}
