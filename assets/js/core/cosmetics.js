import { WORLDS } from './worlds.js';

export { WORLDS };

const skin = (id, name, price, runner, runnerDark, visor, scarf, extra = {}) => ({ id: `skin:${id}`, name, price, runner, runnerDark, visor, scarf, ...extra });

export const SKINS = [
  skin('silver', 'Silver', 0, null, null, null, null),
  skin('sky', 'Sky', 40, '#38bdf8', '#0369a1', '#e0f2fe', '#fde68a'),
  skin('violet', 'Violet', 40, '#a78bfa', '#6d28d9', '#ede9fe', '#f9a8d4'),
  skin('coral', 'Coral', 40, '#fb7185', '#be123c', '#ffe4e6', '#fde68a'),
  skin('lemon', 'Lemon', 40, '#fde047', '#ca8a04', '#fef9c3', '#f43f5e'),
  skin('ruby', 'Ruby', 40, '#e11d48', '#87112b', '#fadde4', '#fde68a'),
  skin('scarlet', 'Scarlet', 45, '#dc2626', '#841717', '#fadede', '#f9a8d4'),
  skin('mint', 'Mint', 50, '#6ee7b7', '#047857', '#d1fae5', '#fef9c3'),
  skin('orange', 'Orange', 50, '#fb923c', '#c2410c', '#ffedd5', '#fef08a'),
  skin('cherry', 'Cherry', 50, '#b91c1c', '#6f1111', '#f4dddd', '#fef9c3'),
  skin('maroon', 'Maroon', 50, '#7f1d1d', '#4c1111', '#ecdddd', '#bae6fd'),
  skin('wine', 'Wine', 55, '#9f1239', '#5f0b22', '#f1dbe1', '#ffffff'),
  skin('crimson', 'Crimson', 60, '#ef4444', '#991b1b', '#fee2e2', '#fde68a'),
  skin('aqua', 'Aqua', 60, '#2dd4bf', '#0f766e', '#ccfbf1', '#fef08a'),
  skin('raspberry', 'Raspberry', 65, '#db2777', '#831747', '#fadfeb', '#fed7aa'),
  skin('berry', 'Berry', 70, '#be185d', '#720e38', '#f5dce7', '#fde68a'),
  skin('flamingo', 'Flamingo', 75, '#fb7185', '#974450', '#feeaed', '#f9a8d4'),
  skin('blush', 'Blush', 80, '#f9a8d4', '#95657f', '#fef2f9', '#fef9c3'),
  skin('salmon', 'Salmon', 90, '#f87171', '#954444', '#feeaea', '#bae6fd'),
  skin('graphite', 'Graphite', 100, '#475569', '#1e293b', '#fb923c', '#fb923c'),
  skin('midnight', 'Midnight', 100, '#1e3a8a', '#172554', '#93c5fd', '#93c5fd'),
  skin('snow', 'Snow', 100, '#f8fafc', '#94a3b8', '#38bdf8', '#38bdf8'),
  skin('tangerine', 'Tangerine', 100, '#f97316', '#95450d', '#feeadc', '#ffffff'),
  skin('rust', 'Rust', 110, '#c2410c', '#742707', '#f6e2db', '#fed7aa'),
  skin('copper', 'Copper', 120, '#b45309', '#6c3205', '#f4e5da', '#fde68a'),
  skin('amber', 'Amber', 130, '#f59e0b', '#935f07', '#fef0da', '#f9a8d4'),
  skin('honey', 'Honey', 140, '#d97706', '#824704', '#f9ebda', '#fef9c3'),
  skin('obsidian', 'Obsidian', 150, '#1f2937', '#0b1020', '#f472b6', '#f472b6'),
  skin('galaxy', 'Galaxy', 150, '#6366f1', '#312e81', '#e0e7ff', '#c4b5fd'),
  skin('sunflower', 'Sunflower', 155, '#eab308', '#8c6b05', '#fcf4da', '#bae6fd'),
  skin('butter', 'Butter', 170, '#fde68a', '#988a53', '#fffbed', '#ffffff'),
  skin('saffron', 'Saffron', 185, '#fbbf24', '#977316', '#fef5de', '#fed7aa'),
  skin('olive', 'Olive', 205, '#65a30d', '#3d6208', '#e8f1db', '#fde68a'),
  skin('chartreuse', 'Chartreuse', 225, '#a3e635', '#628a20', '#f1fbe1', '#f9a8d4'),
  skin('apple', 'Apple', 245, '#84cc16', '#4f7a0d', '#edf7dc', '#fef9c3'),
  skin('gold', 'Gold', 250, '#facc15', '#a16207', '#fffbeb', '#ffffff'),
  skin('fern', 'Fern', 265, '#16a34a', '#0d622c', '#dcf1e4', '#bae6fd'),
  skin('emerald', 'Emerald', 290, '#10b981', '#0a6f4d', '#dbf4ec', '#ffffff'),
  skin('jade', 'Jade', 320, '#059669', '#035a3f', '#daefe8', '#fed7aa'),
  skin('prism', 'Prism', 400, '#a78bfa', '#6d28d9', '#ffffff', '#ffffff', { rainbow: true })
];

const trail = (id, name, price, core, outer, style = 'flame', extra = {}) => ({ id: `trail:${id}`, name, price, core, outer, style, ...extra });

export const TRAILS = [
  trail('flame', 'Flame', 0, '#fde68a', '#f97316'),
  trail('ion', 'Ion', 40, '#e0f2fe', '#38bdf8'),
  trail('apple', 'Apple', 40, '#edf7dc', '#84cc16', 'flame'),
  trail('toxic', 'Toxic', 50, '#ecfccb', '#84cc16'),
  trail('rose', 'Rose', 50, '#ffe4e6', '#f43f5e'),
  trail('fern', 'Fern', 50, '#dcf1e4', '#16a34a', 'spark'),
  trail('violet', 'Violet', 60, '#ede9fe', '#8b5cf6'),
  trail('emerald', 'Emerald', 60, '#dbf4ec', '#10b981', 'comet'),
  trail('jade', 'Jade', 75, '#daefe8', '#059669', 'flame'),
  trail('spark', 'Sparks', 80, '#fff7ed', '#fbbf24', 'spark'),
  trail('pine', 'Pine', 90, '#dce8e1', '#166534', 'spark'),
  trail('comet', 'Comet', 100, '#ffffff', '#67e8f9', 'comet'),
  trail('ember', 'Ember', 100, '#fecaca', '#dc2626', 'spark'),
  trail('moss', 'Moss', 110, '#e4ebdb', '#4d7c0f', 'comet'),
  trail('seafoam', 'Seafoam', 135, '#e7fcf9', '#5eead4', 'flame'),
  trail('teal', 'Teal', 165, '#dbefed', '#0d9488', 'spark'),
  trail('lagoon', 'Lagoon', 200, '#dcf4f2', '#14b8a6', 'comet'),
  trail('turquoise', 'Turquoise', 245, '#daf4f9', '#06b6d4', 'flame'),
  trail('rainbow', 'Rainbow', 250, '#ffffff', '#a78bfa', 'flame', { rainbow: true }),
  trail('glacier', 'Glacier', 300, '#e8fcfe', '#67e8f9', 'spark')
];

const laser = (id, name, price, shape, hazard, hazardDark, hazardLight, extra = {}) => ({ id: `laser:${id}`, name, price, shape, hazard, hazardDark, hazardLight, ...extra });

export const LASERS = [
  laser('cyan', 'Cyan', 0, 'bolt', null, null, null),
  laser('lime', 'Lime', 30, 'bolt', '#84cc16', '#3f6212', '#ecfccb'),
  laser('orchid', 'Orchid', 30, 'bolt', '#c084fc', '#6a498b', '#f2e6fe'),
  laser('lilac', 'Lilac', 35, 'orb', '#d8b4fe', '#77638c', '#f7f0ff'),
  laser('pink', 'Pink', 40, 'bolt', '#f472b6', '#be185d', '#fce7f3'),
  laser('plum', 'Plum', 45, 'needle', '#86198f', '#4a0e4f', '#e7d1e9'),
  laser('gold', 'Gold', 50, 'bolt', '#facc15', '#a16207', '#fef9c3'),
  laser('grape', 'Grape', 55, 'bolt', '#6b21a8', '#3b125c', '#e1d3ee'),
  laser('orb', 'Plasma', 60, 'orb', '#a78bfa', '#6d28d9', '#ede9fe'),
  laser('needle', 'Needle', 60, 'needle', '#f8fafc', '#94a3b8', '#ffffff'),
  laser('mauve', 'Mauve', 70, 'orb', '#a855f7', '#5c2f88', '#eeddfd'),
  laser('fire', 'Fireball', 80, 'orb', '#fb923c', '#c2410c', '#fef08a'),
  laser('toxic', 'Toxic', 80, 'orb', '#4ade80', '#15803d', '#dcfce7'),
  laser('lavender', 'Lavender', 85, 'needle', '#c4b5fd', '#6c648b', '#f3f0ff'),
  laser('ruby', 'Ruby', 100, 'needle', '#f43f5e', '#9f1239', '#ffe4e6'),
  laser('bubblegum', 'Bubblegum', 105, 'bolt', '#f472b6', '#863f64', '#fde3f0'),
  laser('cotton', 'Cotton', 130, 'orb', '#fbcfe8', '#8a7280', '#fef5fa'),
  laser('chestnut', 'Chestnut', 160, 'needle', '#92400e', '#502308', '#e9d9cf'),
  laser('mocha', 'Mocha', 195, 'bolt', '#78350f', '#421d08', '#e4d7cf'),
  laser('dune', 'Dune', 245, 'orb', '#d4a373', '#755a3f', '#f6ede3'),
  laser('rainbow', 'Rainbow', 250, 'bolt', '#a78bfa', '#6d28d9', '#ffffff', { rainbow: true }),
  laser('clay', 'Clay', 300, 'needle', '#b7791f', '#654311', '#f1e4d2')
];

export const ITEMS = [...SKINS, ...TRAILS, ...LASERS, ...WORLDS];

const priceFor = base => Math.max(100, Math.round((base * base) / 200) * 5);

for (const item of ITEMS) if (item.price > 0) item.price = priceFor(item.price);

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