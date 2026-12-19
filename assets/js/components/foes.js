import { seeded } from '../core/utils.js';

export const FOES = {
  rockS: { r: 11, hp: 1, points: 100, kind: 'rock' },
  rockM: { r: 20, hp: 1, points: 50, kind: 'rock' },
  rockL: { r: 34, hp: 1, points: 20, kind: 'rock' },
  ufo: { r: 17, hp: 1, points: 200, kind: 'ufo' }
};

export const makeRock = seed => {
  const rnd = seeded(seed);
  return Array.from({ length: 9 }, () => 0.78 + rnd() * 0.32);
};

const rock = (ctx, f) => {
  ctx.rotate(f.angle);
  ctx.beginPath();
  f.shape.forEach((m, i) => {
    const a = (i / f.shape.length) * Math.PI * 2;
    ctx.lineTo(Math.cos(a) * f.r * m, Math.sin(a) * f.r * m);
  });
  ctx.closePath();
  ctx.fillStyle = '#7c7a99';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#4b4a66';
  ctx.stroke();
  ctx.fillStyle = '#4b4a66';
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.arc(-f.r * 0.25, -f.r * 0.15, f.r * 0.2, 0, Math.PI * 2);
  ctx.arc(f.r * 0.22, f.r * 0.28, f.r * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};

const ufo = (ctx, f) => {
  const r = f.r;
  ctx.fillStyle = '#7e22ce';
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.25, r * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#581c87';
  ctx.beginPath();
  ctx.ellipse(0, r * 0.18, r * 1.25, r * 0.4, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#c084fc';
  ctx.beginPath();
  ctx.ellipse(0, -r * 0.28, r * 0.58, r * 0.5, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  for (const x of [-0.75, 0, 0.75]) {
    ctx.beginPath();
    ctx.arc(x * r, r * 0.05, r * 0.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#581c87';
  ctx.fillRect(-r * 0.14, r * 0.45, r * 0.28, r * 0.42);
};

export function drawFoe(ctx, f) {
  ctx.save();
  ctx.translate(f.x, f.y);
  if (f.kind === 'rock') rock(ctx, f);
  else ufo(ctx, f);
  if (f.hit > 0) {
    ctx.globalAlpha = Math.min(1, f.hit * 8) * 0.7;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, f.r * 0.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export const PICKUPS = {
  spread: { color: '#38bdf8' },
  rapid: { color: '#facc15' },
  shield: { color: '#a78bfa' },
  heart: { color: '#fb7185' }
};

export function drawPickup(ctx, p, time) {
  const color = PICKUPS[p.type].color;
  const pulse = 1 + Math.sin(time * 6 + p.x) * 0.08;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(pulse, pulse);
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#0b1030';
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (p.type === 'spread') {
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.lineTo(0, -6);
    ctx.moveTo(0, 5);
    ctx.lineTo(-6, -4);
    ctx.moveTo(0, 5);
    ctx.lineTo(6, -4);
    ctx.stroke();
  } else if (p.type === 'rapid') {
    ctx.beginPath();
    ctx.moveTo(2, -7);
    ctx.lineTo(-4, 1);
    ctx.lineTo(0, 1);
    ctx.lineTo(-2, 7);
    ctx.lineTo(4, -2);
    ctx.lineTo(0, -2);
    ctx.closePath();
    ctx.fill();
  } else if (p.type === 'shield') {
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(6, -4);
    ctx.quadraticCurveTo(6, 4, 0, 8);
    ctx.quadraticCurveTo(-6, 4, -6, -4);
    ctx.closePath();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-9, 0, -6, -7, 0, -3);
    ctx.bezierCurveTo(6, -7, 9, 0, 0, 6);
    ctx.fill();
  }
  ctx.restore();
}