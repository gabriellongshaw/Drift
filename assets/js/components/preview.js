import { World } from './world.js';
import { drawShip, drawLaser } from './ship.js';
import { paletteFor } from '../core/cosmetics.js';

export function createScene(theme) {
  const world = new World(theme);
  return world;
}

function setup(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return null;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

export function drawLook(canvas, base, look, { scene, time = 0 } = {}) {
  const view = setup(canvas);
  if (!view) return;
  const { ctx, w, h } = view;
  const palette = paletteFor(base, look, time);
  if (scene) {
    if (scene.w !== w || scene.h !== h) scene.resize(w, h);
    scene.draw(ctx);
  }
  const scale = Math.max(0.8, Math.min(h / 120, 1.6));
  const x = w / 2;
  const y = h * 0.58;
  for (const dx of [-1, 0, 1]) drawLaser(ctx, x + dx * 26 * scale, y - 48 * scale - Math.abs(dx) * 12 * scale, palette);
  drawShip(ctx, palette, { x, y, scale, time });
}