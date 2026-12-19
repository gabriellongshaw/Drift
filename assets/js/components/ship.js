const mirror = (ctx, draw) => {
  draw();
  ctx.save();
  ctx.scale(-1, 1);
  draw();
  ctx.restore();
};

const flame = (ctx, p, time, power) => {
  const style = p.trailStyle;
  const flick = 0.85 + Math.sin(time * 38) * 0.15 + Math.sin(time * 23) * 0.1;
  const length = (style === 'comet' ? 46 : style === 'spark' ? 15 : 22) * flick * power;
  const width = style === 'comet' ? 4 : 6;
  const g = ctx.createLinearGradient(0, 16, 0, 16 + length);
  g.addColorStop(0, p.trailCore);
  g.addColorStop(0.45, p.trailOuter);
  g.addColorStop(1, p.trailOuter + '00');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-width, 16);
  ctx.quadraticCurveTo(-width * 0.5, 16 + length * 0.6, 0, 16 + length);
  ctx.quadraticCurveTo(width * 0.5, 16 + length * 0.6, width, 16);
  ctx.closePath();
  ctx.fill();
  if (style === 'spark') {
    ctx.fillStyle = p.trailCore;
    for (let i = 0; i < 5; i++) {
      const t = (time * 2.2 + i / 5) % 1;
      ctx.globalAlpha = 1 - t;
      ctx.fillRect(Math.sin(i * 12.9 + time) * 6 - 1, 20 + t * 30, 2, 2);
    }
    ctx.globalAlpha = 1;
  }
};

export function drawShip(ctx, palette, { x = 0, y = 0, scale = 1, tilt = 0, angle = 0, time = 0, power = 1, alpha = 1 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(angle + tilt * 0.22);
  ctx.globalAlpha = alpha;
  flame(ctx, palette, time, power);
  mirror(ctx, () => {
    ctx.fillStyle = palette.runnerDark;
    ctx.beginPath();
    ctx.moveTo(5, -4);
    ctx.lineTo(22, 15);
    ctx.lineTo(22, 22);
    ctx.lineTo(8, 17);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = palette.scarf;
    ctx.beginPath();
    ctx.moveTo(19, 13);
    ctx.lineTo(22, 16);
    ctx.lineTo(22, 22);
    ctx.lineTo(18, 20);
    ctx.closePath();
    ctx.fill();
  });
  ctx.fillStyle = palette.runnerDark;
  ctx.fillRect(-4.5, 14, 9, 4);
  ctx.fillStyle = palette.runner;
  ctx.beginPath();
  ctx.moveTo(0, -25);
  ctx.quadraticCurveTo(7, -12, 8, 14);
  ctx.lineTo(0, 18);
  ctx.lineTo(-8, 14);
  ctx.quadraticCurveTo(-7, -12, 0, -25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.globalAlpha = alpha * 0.22;
  ctx.fillRect(-1.2, -14, 2.4, 26);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = palette.visor;
  ctx.beginPath();
  ctx.ellipse(0, -7, 3.6, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.globalAlpha = alpha * 0.55;
  ctx.beginPath();
  ctx.ellipse(-1.1, -9, 1, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawLaser(ctx, x, y, palette, angle = 0) {
  const shape = palette.laserShape;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = palette.hazard;
  ctx.globalAlpha = 0.28;
  if (shape === 'orb') {
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = palette.hazardLight;
    ctx.beginPath();
    ctx.arc(0, 0, 2.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (shape === 'needle') {
    ctx.beginPath();
    ctx.roundRect(-3.5, -14, 7, 28, 3.5);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(2.2, 8);
    ctx.lineTo(-2.2, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = palette.hazardLight;
    ctx.fillRect(-0.7, -8, 1.4, 12);
  } else {
    ctx.beginPath();
    ctx.roundRect(-5, -11, 10, 22, 5);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.roundRect(-2.6, -9, 5.2, 18, 2.6);
    ctx.fill();
    ctx.fillStyle = palette.hazardLight;
    ctx.beginPath();
    ctx.roundRect(-1.1, -7, 2.2, 12, 1.1);
    ctx.fill();
  }
  ctx.restore();
}