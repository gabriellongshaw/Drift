export const ROT_SPEED = 4.4;
export const THRUST = 240;
export const DRAG = 0.5;
export const MAX_SPEED = 340;
export const BULLET_SPEED = 520;
export const BULLET_LIFE = 0.85;
export const MAX_BULLETS = 5;
export const RAPID_BULLETS = 9;
export const FIRE_GAP = 0.2;
export const RAPID_GAP = 0.1;
export const START_LIVES = 3;
export const MAX_LIVES = 5;
export const EXTRA_LIFE_EVERY = 3000;
export const WAVE_DELAY = 1.6;

export const rocksForWave = wave => Math.min(2 + wave, 8);

export const speedForWave = wave => 1 + Math.min(wave - 1, 9) * 0.09;

export const ufoDelay = wave => Math.max(9, 24 - wave * 1.5);

export const ufoAim = wave => Math.max(0.1, 0.55 - wave * 0.04);

export function splitOf(type) {
  if (type === 'rockL') return 'rockM';
  if (type === 'rockM') return 'rockS';
  return null;
}

export function wrap(value, min, max, pad = 0) {
  const span = max - min + pad * 2;
  if (value < min - pad) return value + span;
  if (value > max + pad) return value - span;
  return value;
}