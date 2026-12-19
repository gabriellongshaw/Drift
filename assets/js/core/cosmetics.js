import { WORLDS } from './worlds.js';

export { WORLDS };

const skin = (id, name, price, runner, runnerDark, visor, scarf, extra = {}) => ({ id: `skin:${id}`, name, price, runner, runnerDark, visor, scarf, ...extra });

export const SKINS = [
  skin('silver', 'Silver', 0, null, null, null, null),
  skin('sky', 'Sky', 40, '#38bdf8', '#0369a1', '#e0f2fe', '#fde68a'),
  skin('violet', 'Violet', 40, '#a78bfa', '#6d28d9', '#ede9fe', '#f9a8d4'),
  skin('coral', 'Coral', 40, '#fb7185', '#be123c', '#ffe4e6', '#fde68a'),
  skin('lemon', 'Lemon', 40, '#fde047', '#ca8a04', '#fef9c3', '#f43f5e'),
  skin('mint', 'Mint', 50, '#6ee7b7', '#047857', '#d1fae5', '#fef9c3'),
  skin('orange', 'Orange', 50, '#fb923c', '#c2410c', '#ffedd5', '#fef08a'),
  skin('crimson', 'Crimson', 60, '#ef4444', '#991b1b', '#fee2e2', '#fde68a'),
  skin('aqua', 'Aqua', 60, '#2dd4bf', '#0f766e', '#ccfbf1', '#fef08a'),
  skin('graphite', 'Graphite', 100, '#475569', '#1e293b', '#fb923c', '#fb923c'),
  skin('midnight', 'Midnight', 100, '#1e3a8a', '#172554', '#93c5fd', '#93c5fd'),
  skin('snow', 'Snow', 100, '#f8fafc', '#94a3b8', '#38bdf8', '#38bdf8'),
  skin('obsidian', 'Obsidian', 150, '#1f2937', '#0b1020', '#f472b6', '#f472b6'),
  skin('galaxy', 'Galaxy', 150, '#6366f1', '#312e81', '#e0e7ff', '#c4b5fd'),
  skin('gold', 'Gold', 250, '#facc15', '#a16207', '#fffbeb', '#ffffff'),
  skin('prism', 'Prism', 400, '#a78bfa', '#6d28d9', '#ffffff', '#ffffff', { rainbow: true })
];

const trail = (id, name, price, core, outer, style = 'flame', extra = {}) => ({ id: `trail:${id}`, name, price, core, outer, style, ...extra });

export const TRAILS = [
  trail('flame', 'Flame', 0, '#fde68a', '#f97316'),
  trail('ion', 'Ion', 40, '#e0f2fe', '#38bdf8'),
  trail('toxic', 'Toxic', 50, '#ecfccb', '#84cc16'),
  trail('rose', 'Rose', 50, '#ffe4e6', '#f43f5e'),
  trail('violet', 'Violet', 60, '#ede9fe', '#8b5cf6'),
  trail('spark', 'Sparks', 80, '#fff7ed', '#fbbf24', 'spark'),
  trail('comet', 'Comet', 100, '#ffffff', '#67e8f9', 'comet'),
  trail('ember', 'Ember', 100, '#fecaca', '#dc2626', 'spark'),
  trail('rainbow', 'Rainbow', 250, '#ffffff', '#a78bfa', 'flame', { rainbow: true })
];

const laser = (id, name, price, shape, hazard, hazardDark, hazardLight, extra = {}) => ({ id: `laser:${id}`, name, price, shape, hazard, hazardDark, hazardLight, ...extra });

export const LASERS = [
  laser('cyan', 'Cyan', 0, 'bolt', null, null, null),
  laser('lime', 'Lime', 30, 'bolt', '#84cc16', '#3f6212', '#ecfccb'),
  laser('pink', 'Pink', 40, 'bolt', '#f472b6', '#be185d', '#fce7f3'),
  laser('gold', 'Gold', 50, 'bolt', '#facc15', '#a16207', '#fef9c3'),
  laser('orb', 'Plasma', 60, 'orb', '#a78bfa', '#6d28d9', '#ede9fe'),
  laser('needle', 'Needle', 60, 'needle', '#f8fafc', '#94a3b8', '#ffffff'),
  laser('fire', 'Fireball', 80, 'orb', '#fb923c', '#c2410c', '#fef08a'),
  laser('toxic', 'Toxic', 80, 'orb', '#4ade80', '#15803d', '#dcfce7'),
  laser('ruby', 'Ruby', 100, 'needle', '#f43f5e', '#9f1239', '#ffe4e6'),
  laser('rainbow', 'Rainbow', 250, 'bolt', '#a78bfa', '#6d28d9', '#ffffff', { rainbow: true })
];

export const ITEMS = [...SKINS, ...TRAILS, ...LASERS, ...WORLDS];

export const GIFT_GROUPS = [
  ['Colours', SKINS],
  ['Trails', TRAILS],
  ['Lasers', LASERS],
  ['Worlds', WORLDS]
];

export const KINDS = ['skin', 'trail', 'laser', 'world'];

export const DEFAULT_EQUIPPED = { skin: 'skin:silver', trail: 'trail:flame', laser: 'laser:cyan', world: 'world:deep' };

export const DEFAULT_OWNED = Object.values(DEFAULT_EQUIPPED);

const ALL = ITEMS;
const BY_ID = new Map(ALL.map(item => [item.id, item]));

export const findItem = id => (typeof id === 'string' ? BY_ID.get(id) || null : null);

export const kindOf = id => (typeof id === 'string' ? id.split(':')[0] : '');

export function resolveLook(equipped) {
  const pick = kind => findItem(equipped[kind]) || findItem(DEFAULT_EQUIPPED[kind]);
  return { skin: pick('skin'), trail: pick('trail'), laser: pick('laser'), world: pick('world') };
}

export function paletteFor(base, look, time = 0) {
  const palette = { ...base };
  const s = look.skin;
  if (s.rainbow) {
    const hue = (time * 70) % 360;
    palette.runner = `hsl(${hue}, 85%, 62%)`;
    palette.runnerDark = `hsl(${(hue + 20) % 360}, 70%, 40%)`;
    palette.scarf = '#ffffff';
  } else if (s.runner) {
    palette.runner = s.runner;
    palette.runnerDark = s.runnerDark;
    palette.visor = s.visor;
    palette.scarf = s.scarf;
  }
  const t = look.trail;
  palette.trailCore = t.core;
  palette.trailOuter = t.outer;
  palette.trailStyle = t.style;
  if (t.rainbow) {
    const hue = (time * 90) % 360;
    palette.trailCore = `hsl(${hue}, 90%, 85%)`;
    palette.trailOuter = `hsl(${(hue + 40) % 360}, 90%, 60%)`;
  }
  const l = look.laser;
  palette.laserShape = l.shape;
  if (l.rainbow) {
    const hue = (time * 120) % 360;
    palette.hazard = `hsl(${hue}, 90%, 62%)`;
    palette.hazardDark = `hsl(${(hue + 30) % 360}, 80%, 42%)`;
    palette.hazardLight = '#ffffff';
  } else if (l.hazard) {
    palette.hazard = l.hazard;
    palette.hazardDark = l.hazardDark;
    palette.hazardLight = l.hazardLight;
  }
  return palette;
}