import { WORLDS } from '../core/worlds.js';
import { seeded } from '../core/utils.js';

const LAYERS = [
  { count: 46, speed: 14, size: 0.9, alpha: 0.5 },
  { count: 26, speed: 36, size: 1.3, alpha: 0.75 },
  { count: 12, speed: 78, size: 1.9, alpha: 1 }
];

export class World {
  constructor(theme = WORLDS[0]) {
    this.theme = theme;
    this.w = 360;
    this.h = 560;
    this.layers = [];
    this.blobs = [];
    this.offset = 0;
    this.build();
  }

  setTheme(theme) {
    this.theme = theme;
  }

  setDark() {}

  bindSky(callback) {
    callback('dark');
  }

  resize(w, h) {
    this.w = w;
    this.h = h;
    this.build();
  }

  build() {
    const rnd = seeded(7);
    this.layers = LAYERS.map(l => ({
      ...l,
      stars: Array.from({ length: l.count }, () => ({ x: rnd() * this.w, y: rnd() * this.h, tw: rnd() * Math.PI * 2 }))
    }));
    this.blobs = Array.from({ length: 3 }, (_, i) => ({
      x: (0.2 + rnd() * 0.6) * this.w,
      y: rnd() * this.h,
      r: (0.45 + rnd() * 0.3) * Math.max(this.w, this.h * 0.7),
      c: i
    }));
    this.time = 0;
  }

  update(dt, speed = 1) {
    this.time += dt;
    this.offset += dt * speed;
  }

  draw(ctx) {
    const { w, h, theme } = this;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, theme.top);
    g.addColorStop(1, theme.bottom);
    ctx.fillStyle = g;
    ctx.fillRect(-40, -40, w + 80, h + 80);
    for (const b of this.blobs) {
      const span = h + b.r * 2;
      const y = ((b.y + this.offset * 5 + b.r) % span) - b.r;
      const color = theme.nebula[b.c % theme.nebula.length];
      const rg = ctx.createRadialGradient(b.x, y, 0, b.x, y, b.r);
      rg.addColorStop(0, color + '55');
      rg.addColorStop(1, color + '00');
      ctx.fillStyle = rg;
      ctx.fillRect(b.x - b.r, y - b.r, b.r * 2, b.r * 2);
    }
    ctx.fillStyle = theme.star;
    for (const layer of this.layers) {
      for (const s of layer.stars) {
        const y = (s.y + this.offset * layer.speed) % h;
        ctx.globalAlpha = layer.alpha * (0.65 + Math.sin(this.time * 2 + s.tw) * 0.35);
        ctx.fillRect(s.x, y, layer.size, layer.size);
      }
    }
    ctx.globalAlpha = 1;
  }
}