// 60fps Canvas 2D sakuga VFX renderer for Favorite Set anime entrances.
//
// Renders layered procedural anime effects over painted key-art plates:
// forked lightning with volumetric bloom, swirling storm vortex & wind streaks,
// surging embers/flames, erupting basalt rock shards, luminous water spray,
// spiraling wind ribbons, 24fps-stepped radial anime speed lines, and
// multi-element convergence spirals.

export type FxMode = 'none' | 'storm' | 'fire' | 'earth' | 'water' | 'air' | 'converge';

export interface FxState {
  mode: FxMode;
  /** Elapsed time inside the current cut or finale (seconds). */
  localTime: number;
  /** Normalized progress inside the current cut (0..1). */
  progress: number;
  /** Overall intensity multiplier (0..1.5). */
  intensity: number;
  /** Render stepped radial anime action lines toward focal point. */
  speedlines: boolean;
  /** Normalized focal point [x, y] in 0..1 space. */
  focalX: number;
  focalY: number;
  /** Optional lightning bolt trigger flash (0..1). */
  boltPulse: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  rot: number;
  vrot: number;
  hue: number;
  seed: number;
}

interface BoltSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
}

const rand = (min: number, max: number): number => min + Math.random() * (max - min);

/** Recursive midpoint-displaced anime forked lightning generator. */
function buildBolt(x1: number, y1: number, x2: number, y2: number, disp: number, width: number, depth: number, out: BoltSegment[]): void {
  if (depth <= 0) {
    out.push({ x1, y1, x2, y2, width });
    return;
  }
  const mx = (x1 + x2) * 0.5 + rand(-disp, disp);
  const my = (y1 + y2) * 0.5 + rand(-disp * 0.45, disp * 0.45);
  buildBolt(x1, y1, mx, my, disp * 0.55, width, depth - 1, out);
  buildBolt(mx, my, x2, y2, disp * 0.55, width, depth - 1, out);
  if (depth >= 2 && Math.random() < 0.42) {
    const angle = Math.atan2(y2 - y1, x2 - x1) + rand(-0.75, 0.75);
    const len = Math.hypot(x2 - x1, y2 - y1) * rand(0.28, 0.52);
    buildBolt(mx, my, mx + Math.cos(angle) * len, my + Math.sin(angle) * len, disp * 0.35, width * 0.52, depth - 2, out);
  }
}

export class AnimeFxEngine {
  private readonly ctx: CanvasRenderingContext2D;
  private width = 1;
  private height = 1;
  private dpr = 1;
  private particles: Particle[] = [];
  private activeMode: FxMode = 'none';
  private activeBolt: BoltSegment[] = [];
  private boltSeedTimer = 0;
  private speedStep = 0;
  private speedLinesData: Array<{ angle: number; inner: number; thickness: number; alpha: number }> = [];

  constructor(private readonly canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) throw new Error('Canvas 2D unavailable');
    this.ctx = ctx;
    this.resize();
  }

  resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.width = Math.max(1, window.innerWidth);
    this.height = Math.max(1, window.innerHeight);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  private seedParticles(mode: FxMode): void {
    this.particles = [];
    const w = this.width;
    const h = this.height;
    const count = mode === 'storm' ? 68 : mode === 'fire' ? 76 : mode === 'earth' ? 44 : mode === 'water' ? 72 : mode === 'air' ? 54 : 0;
    for (let i = 0; i < count; i++) {
      this.particles.push(this.spawnParticle(mode, w, h, true));
    }
  }

  private spawnParticle(mode: FxMode, w: number, h: number, initial: boolean): Particle {
    if (mode === 'storm') {
      return {
        x: initial ? rand(-w * 0.1, w * 1.1) : rand(-w * 0.15, w * 0.4),
        y: rand(0, h),
        vx: rand(420, 980),
        vy: rand(-160, 90),
        size: rand(1.4, 3.8),
        life: initial ? rand(0, 1.2) : 0,
        maxLife: rand(0.7, 1.8),
        rot: rand(0, Math.PI * 2),
        vrot: rand(-4, 4),
        hue: Math.random() < 0.65 ? 38 : 206,
        seed: Math.random(),
      };
    }
    if (mode === 'fire') {
      return {
        x: rand(0, w),
        y: initial ? rand(h * 0.15, h * 1.1) : h + rand(10, 60),
        vx: rand(-90, 90),
        vy: rand(-520, -210),
        size: rand(2.2, 7.5),
        life: initial ? rand(0, 0.9) : 0,
        maxLife: rand(0.6, 1.5),
        rot: rand(0, Math.PI * 2),
        vrot: rand(-5, 5),
        hue: rand(16, 48),
        seed: Math.random(),
      };
    }
    if (mode === 'earth') {
      return {
        x: rand(w * 0.06, w * 0.94),
        y: initial ? rand(h * 0.35, h * 1.05) : h + rand(12, 50),
        vx: rand(-140, 140),
        vy: rand(-760, -340),
        size: rand(6, 22),
        life: initial ? rand(0, 0.7) : 0,
        maxLife: rand(0.9, 1.7),
        rot: rand(0, Math.PI * 2),
        vrot: rand(-6, 6),
        hue: rand(34, 130),
        seed: Math.random(),
      };
    }
    if (mode === 'water') {
      return {
        x: initial ? rand(0, w) : -rand(10, 120),
        y: rand(h * 0.15, h * 0.95),
        vx: rand(360, 860),
        vy: rand(-240, 110),
        size: rand(2.2, 6.8),
        life: initial ? rand(0, 1) : 0,
        maxLife: rand(0.7, 1.5),
        rot: 0,
        vrot: 0,
        hue: rand(192, 212),
        seed: Math.random(),
      };
    }
    // air
    return {
      x: initial ? rand(0, w) : -rand(20, 180),
      y: rand(h * 0.08, h * 0.92),
      vx: rand(520, 1150),
      vy: rand(-120, 120),
      size: rand(1.6, 4.2),
      life: initial ? rand(0, 1) : 0,
      maxLife: rand(0.65, 1.35),
      rot: rand(0, Math.PI * 2),
      vrot: rand(-3, 3),
      hue: 205,
      seed: Math.random(),
    };
  }

  private regenSpeedLines(): void {
    this.speedLinesData = Array.from({ length: 64 }, (_, i) => ({
      angle: (i / 64) * Math.PI * 2 + rand(-0.035, 0.035),
      inner: rand(0.22, 0.44),
      thickness: rand(1.1, 3.6),
      alpha: rand(0.18, 0.56),
    }));
  }

  render(dt: number, state: FxState): void {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    if (state.mode !== this.activeMode) {
      this.activeMode = state.mode;
      this.seedParticles(state.mode);
      this.activeBolt = [];
    }

    const clampedDt = Math.min(Math.max(dt, 0.001), 0.05);

    if (state.mode === 'storm') this.drawStorm(ctx, w, h, clampedDt, state);
    else if (state.mode === 'fire') this.drawFire(ctx, w, h, clampedDt, state);
    else if (state.mode === 'earth') this.drawEarth(ctx, w, h, clampedDt, state);
    else if (state.mode === 'water') this.drawWater(ctx, w, h, clampedDt, state);
    else if (state.mode === 'air') this.drawAir(ctx, w, h, clampedDt, state);
    else if (state.mode === 'converge') this.drawConverge(ctx, w, h, state);

    if (state.speedlines) {
      this.drawSpeedLines(ctx, w, h, clampedDt, state);
    }
  }

  private drawStorm(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, state: FxState): void {
    const cx = w * state.focalX;
    const cy = h * state.focalY;
    const t = state.localTime;

    // Atmospheric swirling wind arcs around the storm eye
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 4; i++) {
      const a0 = t * (2.2 + i * 0.45) + i * 1.57;
      const r = Math.min(w, h) * (0.14 + i * 0.085);
      ctx.beginPath();
      ctx.arc(cx, cy, r, a0, a0 + 1.35);
      ctx.strokeStyle = i % 2 === 0 ? `rgba(255, 206, 132, ${0.14 * state.intensity})` : `rgba(170, 214, 255, ${0.18 * state.intensity})`;
      ctx.lineWidth = 3.2 - i * 0.4;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Whipping diagonal sparks & storm wind streaks
    for (const p of this.particles) {
      p.life += dt;
      p.x += p.vx * dt * state.intensity;
      p.y += (p.vy + Math.sin(t * 7 + p.seed * 12) * 80) * dt;
      if (p.life > p.maxLife || p.x > w + 60) {
        Object.assign(p, this.spawnParticle('storm', w, h, false));
      }
      const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.85 * state.intensity;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 0.032, p.y - p.vy * 0.032);
      ctx.strokeStyle = p.hue < 100 ? `rgba(255, 214, 138, ${alpha})` : `rgba(196, 228, 255, ${alpha * 0.8})`;
      ctx.lineWidth = p.size;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Procedural forked anime lightning bolts triggered by timeline boltPulse
    if (state.boltPulse > 0.05) {
      this.boltSeedTimer -= dt;
      if (this.activeBolt.length === 0 || this.boltSeedTimer <= 0) {
        this.activeBolt = [];
        const startX = cx + rand(-w * 0.16, w * 0.16);
        const startY = Math.max(0, cy - h * 0.34);
        const endX = startX + rand(-w * 0.22, w * 0.22);
        const endY = h * rand(0.62, 0.94);
        buildBolt(startX, startY, endX, endY, Math.min(w, h) * 0.095, 4.4, 4, this.activeBolt);
        this.boltSeedTimer = 0.075;
      }

      // Soft sky illumination bloom
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.65);
      glow.addColorStop(0, `rgba(225, 242, 255, ${0.42 * state.boltPulse})`);
      glow.addColorStop(0.45, `rgba(142, 198, 255, ${0.18 * state.boltPulse})`);
      glow.addColorStop(1, 'rgba(142, 198, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.lineCap = 'round';
      ctx.shadowColor = '#8fd0ff';
      ctx.shadowBlur = 22;
      for (const seg of this.activeBolt) {
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.strokeStyle = `rgba(154, 212, 255, ${0.72 * state.boltPulse})`;
        ctx.lineWidth = seg.width * 2.1;
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 253, 244, ${0.98 * state.boltPulse})`;
        ctx.lineWidth = seg.width * 0.82;
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    } else {
      this.activeBolt = [];
    }
    ctx.restore();
  }

  private drawFire(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, state: FxState): void {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const t = state.localTime;
    for (const p of this.particles) {
      p.life += dt;
      p.x += (p.vx + Math.sin(t * 9 + p.seed * 14) * 140) * dt;
      p.y += p.vy * dt * state.intensity;
      if (p.life > p.maxLife || p.y < -40) {
        Object.assign(p, this.spawnParticle('fire', w, h, false));
      }
      const ratio = p.life / p.maxLife;
      const alpha = Math.sin(ratio * Math.PI) * 0.92;
      const tailX = p.x - p.vx * 0.04;
      const tailY = p.y - p.vy * 0.045;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = `hsla(${p.hue}, 100%, ${62 + (1 - ratio) * 26}%, ${alpha})`;
      ctx.lineWidth = p.size * (1 - ratio * 0.45);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawEarth(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, state: FxState): void {
    ctx.save();
    for (const p of this.particles) {
      p.life += dt;
      p.vy += 880 * dt; // heavy anime gravity
      p.x += p.vx * dt * state.intensity;
      p.y += p.vy * dt * state.intensity;
      p.rot += p.vrot * dt;
      if (p.life > p.maxLife || p.y > h + 70) {
        Object.assign(p, this.spawnParticle('earth', w, h, false));
      }
      const alpha = Math.min(1, Math.sin((p.life / p.maxLife) * Math.PI) * 1.4);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      // Angular cel-shaded basalt shard with warm rim edge
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(-s * 0.6, -s * 0.35);
      ctx.lineTo(s * 0.2, -s * 0.72);
      ctx.lineTo(s * 0.72, s * 0.15);
      ctx.lineTo(0, s * 0.65);
      ctx.lineTo(-s * 0.68, s * 0.25);
      ctx.closePath();
      ctx.fillStyle = `rgba(38, 34, 30, ${0.88 * alpha})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(240, 198, 122, ${0.72 * alpha})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  private drawWater(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, state: FxState): void {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const t = state.localTime;
    // Flowing translucent cyan water ribbons
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      const baseY = h * (0.34 + i * 0.22);
      for (let x = 0; x <= w; x += 48) {
        const y = baseY + Math.sin(x * 0.008 - t * (7.5 + i * 1.6) + i * 2) * (36 + i * 14);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(168, 232, 255, ${0.26 * state.intensity})`;
      ctx.lineWidth = 6 - i * 1.2;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    // Glistening airborne droplets & spray streaks
    for (const p of this.particles) {
      p.life += dt;
      p.vy += 260 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life > p.maxLife || p.x > w + 60) {
        Object.assign(p, this.spawnParticle('water', w, h, false));
      }
      const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.9;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 248, 255, ${alpha})`;
      ctx.fill();
    }
    ctx.restore();
  }

  private drawAir(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, state: FxState): void {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const t = state.localTime;
    // Sweeping translucent silver-white wind curls
    for (let i = 0; i < 4; i++) {
      const cx = w * (0.22 + i * 0.2) + Math.sin(t * 3 + i) * 60;
      const cy = h * (0.28 + ((i * 29) % 46) / 100);
      ctx.beginPath();
      const turns = 1.9;
      for (let k = 0; k <= 36; k++) {
        const u = k / 36;
        const a = u * turns * Math.PI * 2 - t * 9 + i * 1.4;
        const r = u * Math.min(w, h) * 0.16;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r * 0.72;
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(235, 247, 255, ${0.34 * state.intensity})`;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    // Streaming wind streaks
    for (const p of this.particles) {
      p.life += dt;
      p.x += p.vx * dt;
      p.y += (p.vy + Math.cos(t * 8 + p.seed * 10) * 110) * dt;
      if (p.life > p.maxLife || p.x > w + 120) {
        Object.assign(p, this.spawnParticle('air', w, h, false));
      }
      const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.75;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 0.085, p.y - p.vy * 0.03);
      ctx.strokeStyle = `rgba(240, 249, 255, ${alpha})`;
      ctx.lineWidth = p.size * 0.8;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Four-element sakuga convergence spiral for Avatar: The Last Airbender finale. */
  private drawConverge(ctx: CanvasRenderingContext2D, w: number, h: number, state: FxState): void {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const p = Math.min(1, Math.max(0, state.progress));
    const maxR = Math.min(w, h) * 0.42;
    const radius = maxR * Math.pow(1 - p, 1.25);
    const spin = p * p * 10.5 + p * 4.2;
    const colors = ['#ff7a2a', '#7fe070', '#54cbff', '#f5fbff'];

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Four spiraling elemental energy ribbons trailing into the center
    colors.forEach((col, i) => {
      const baseAngle = spin + (i * Math.PI) / 2;
      ctx.beginPath();
      for (let s = 0; s <= 28; s++) {
        const back = s / 28;
        const a = baseAngle - back * 1.75;
        const r = radius + back * maxR * 0.28 * (1 - p * 0.65);
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = col;
      ctx.lineWidth = 14 * (1 - p * 0.35);
      ctx.lineCap = 'round';
      ctx.shadowColor = col;
      ctx.shadowBlur = 28;
      ctx.stroke();

      // Radiant head orb
      const hx = cx + Math.cos(baseAngle) * radius;
      const hy = cy + Math.sin(baseAngle) * radius;
      const orbR = 18 + p * 20;
      const grad = ctx.createRadialGradient(hx, hy, 2, hx, hy, orbR * 2.4);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.38, col);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(hx, hy, orbR * 2.4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Central core supernova bloom as the four orbs fuse
    if (p > 0.45) {
      const core = (p - 0.45) / 0.55;
      const coreR = Math.max(w, h) * (0.08 + core * core * 0.75);
      const bloom = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreR);
      bloom.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, core * 1.4)})`);
      bloom.addColorStop(0.45, `rgba(255, 240, 198, ${core * 0.85})`);
      bloom.addColorStop(1, 'rgba(180, 232, 255, 0)');
      ctx.shadowBlur = 0;
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  /** Classic 24fps-stepped radial anime action lines converging toward the focal point. */
  private drawSpeedLines(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, state: FxState): void {
    this.speedStep += dt;
    if (this.speedLinesData.length === 0 || this.speedStep >= 1 / 20) {
      this.speedStep = 0;
      this.regenSpeedLines();
    }
    const cx = w * state.focalX;
    const cy = h * state.focalY;
    const outer = Math.hypot(w, h) * 0.78;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const line of this.speedLinesData) {
      const r1 = outer * line.inner;
      const x1 = cx + Math.cos(line.angle) * r1;
      const y1 = cy + Math.sin(line.angle) * r1;
      const x2 = cx + Math.cos(line.angle) * outer;
      const y2 = cy + Math.sin(line.angle) * outer;
      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.35, `rgba(244, 249, 255, ${line.alpha * state.intensity})`);
      grad.addColorStop(1, `rgba(255, 255, 255, ${line.alpha * 1.2 * state.intensity})`);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = grad;
      ctx.lineWidth = line.thickness;
      ctx.stroke();
    }
    ctx.restore();
  }
}
