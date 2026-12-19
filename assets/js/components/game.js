import { World } from './world.js';
import { Particles } from './particles.js';
import { fitStage } from './stage.js';
import { drawShip, drawLaser } from './ship.js';
import { FOES, makeRock, drawFoe, drawPickup } from './foes.js';
import { readPalette } from '../core/theme.js';
import { paletteFor } from '../core/cosmetics.js';
import { currentLook } from './look.js';
import { clamp, rand } from '../core/utils.js';
import { audio } from '../core/audio.js';
import * as rules from './rules.js';

const SHIP_R = 11;
const POWER_TIME = 9;
const INVULN = 2.2;
const RESPAWN = 1;
const UFO_SHOT_SPEED = 230;

const hit = (a, b, r) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 < r * r;

export class Game {
  constructor(canvas, hooks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.hooks = hooks;
    this.best = hooks.best || 0;
    this.look = currentLook();
    this.world = new World(this.look.world);
    this.world.bindSky(mode => {
      document.documentElement.dataset.sky = mode;
    });
    this.basePalette = readPalette();
    this.palette = paletteFor(this.basePalette, this.look);
    this.particles = new Particles();
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.held = { left: false, right: false, up: false, fire: false };
    this.time = 0;
    this.last = 0;
    this.state = 'ready';
    this.frame = this.frame.bind(this);
    this.resize();
    this.reset();
    requestAnimationFrame(t => {
      this.last = t;
      this.frame(t);
    });
  }

  resize() {
    this.view = fitStage(this.canvas);
    this.world.resize(this.view.viewW, this.view.viewH);
  }

  setLook() {
    this.look = currentLook();
    this.world.setTheme(this.look.world);
    this.setPalette();
  }

  setPalette() {
    this.basePalette = readPalette();
    this.palette = paletteFor(this.basePalette, this.look);
  }

  get cx() {
    return (this.view.fieldX0 + this.view.fieldX1) / 2;
  }

  get cy() {
    return this.view.viewH / 2;
  }

  placeShip() {
    this.ship = { x: this.cx, y: this.cy, vx: 0, vy: 0, angle: 0, thrusting: false };
  }

  reset() {
    this.score = -1;
    this.kills = 0;
    this.pickups = 0;
    this.lives = rules.START_LIVES;
    this.wave = 0;
    this.nextLife = rules.EXTRA_LIFE_EVERY;
    this.placeShip();
    this.alive = true;
    this.respawn = 0;
    this.bullets = [];
    this.foes = [];
    this.shots = [];
    this.drops = [];
    this.power = { spread: 0, rapid: 0 };
    this.shield = false;
    this.inv = 0;
    this.fire = 0.3;
    this.elapsed = 0;
    this.waveWait = 0.8;
    this.ufoTimer = rules.ufoDelay(1);
    this.shake = 0;
    this.flash = 0;
    this.seed = 1;
    this.particles.clear();
    this.state = 'ready';
    this.emitScore(0);
    this.hooks.onLives?.(this.lives);
    this.hooks.onWave?.(0);
    this.demoRocks();
  }

  demoRocks() {
    for (let i = 0; i < 4; i++) {
      const f = this.spawnFoe(i % 2 ? 'rockM' : 'rockL', rand(this.view.fieldX0, this.view.fieldX1), rand(0, this.view.viewH));
      this.aim(f, 0.7);
    }
  }

  start() {
    this.reset();
    this.foes = [];
    this.state = 'playing';
  }

  pause() {
    if (this.state !== 'playing') return false;
    this.state = 'paused';
    this.held = { left: false, right: false, up: false, fire: false };
    return true;
  }

  resume() {
    if (this.state === 'paused') this.state = 'playing';
  }

  hold(name, down) {
    if (name in this.held) this.held[name] = down;
  }

  emitScore(value) {
    if (value === this.score) return;
    this.score = value;
    this.hooks.onScore(value);
  }

  aim(f, factor) {
    const speed = {
      rockL: rand(35, 65),
      rockM: rand(55, 95),
      rockS: rand(85, 140)
    }[f.type] * factor;
    const a = rand(0, Math.PI * 2);
    f.vx = Math.cos(a) * speed;
    f.vy = Math.sin(a) * speed;
  }

  spawnFoe(type, x, y) {
    const spec = FOES[type];
    const foe = { type, kind: spec.kind, r: spec.r, hp: spec.hp, points: spec.points, x, y, vx: 0, vy: 0, age: 0, hit: 0, angle: rand(0, 6.28), spin: rand(-1.2, 1.2), shot: 1.2 };
    if (spec.kind === 'rock') foe.shape = makeRock(this.seed++);
    this.foes.push(foe);
    return foe;
  }

  startWave() {
    this.wave++;
    this.hooks.onWave?.(this.wave);
    const v = this.view;
    const factor = rules.speedForWave(this.wave);
    const count = rules.rocksForWave(this.wave);
    for (let i = 0; i < count; i++) {
      let x = 0;
      let y = 0;
      for (let tries = 0; tries < 12; tries++) {
        const edge = Math.floor(Math.random() * 4);
        x = edge === 0 ? v.fieldX0 : edge === 1 ? v.fieldX1 : rand(v.fieldX0, v.fieldX1);
        y = edge === 2 ? 0 : edge === 3 ? v.viewH : rand(0, v.viewH);
        if (!this.alive || hit({ x, y }, this.ship, 150)) continue;
        break;
      }
      const f = this.spawnFoe('rockL', x, y);
      this.aim(f, factor);
    }
  }

  spawnUfo() {
    const v = this.view;
    const fromLeft = Math.random() < 0.5;
    const f = this.spawnFoe('ufo', fromLeft ? v.fieldX0 - 20 : v.fieldX1 + 20, rand(v.viewH * 0.2, v.viewH * 0.8));
    f.vx = (fromLeft ? 1 : -1) * rand(70, 95);
    f.baseY = f.y;
    f.phase = rand(0, 6.28);
    f.shot = rand(0.8, 1.4);
    f.spin = 0;
    this.ufoTimer = rules.ufoDelay(this.wave);
  }

  fireShots(dt) {
    this.fire -= dt;
    if (!this.held.fire || !this.alive || this.fire > 0) return;
    const rapid = this.power.rapid > 0;
    if (this.bullets.length >= (rapid ? rules.RAPID_BULLETS : rules.MAX_BULLETS)) return;
    this.fire = rapid ? rules.RAPID_GAP : rules.FIRE_GAP;
    const s = this.ship;
    const angles = this.power.spread > 0 ? [-0.22, 0, 0.22] : [0];
    for (const off of angles) {
      const a = s.angle + off;
      this.bullets.push({ x: s.x + Math.sin(s.angle) * 16, y: s.y - Math.cos(s.angle) * 16, vx: Math.sin(a) * rules.BULLET_SPEED + s.vx * 0.3, vy: -Math.cos(a) * rules.BULLET_SPEED + s.vy * 0.3, a, life: rules.BULLET_LIFE });
    }
    audio.sfx('shoot');
  }

  burst(x, y, colors, n = 6, speed = 200) {
    for (const color of colors) this.particles.emit(x, y, n, { s0: 40, s1: speed, l0: 0.3, l1: 0.8, z0: 1.5, z1: 3.5, color });
  }

  killFoe(f) {
    this.kills++;
    const next = rules.splitOf(f.type);
    this.emitScore(this.score + f.points);
    if (this.score >= this.nextLife) {
      this.nextLife += rules.EXTRA_LIFE_EVERY;
      if (this.lives < rules.MAX_LIVES) {
        this.lives++;
        this.hooks.onLives?.(this.lives);
        audio.sfx('pickup');
      }
    }
    audio.sfx('boom');
    if (f.kind === 'rock') this.burst(f.x, f.y, ['#7c7a99', '#c4c2e0'], Math.ceil(f.r / 6));
    else this.burst(f.x, f.y, ['#a855f7', '#fde047', '#e9d5ff'], 6);
    if (next) {
      for (let i = 0; i < 2; i++) {
        const child = this.spawnFoe(next, f.x + rand(-4, 4), f.y + rand(-4, 4));
        const a = Math.atan2(f.vy, f.vx) + (i ? 1 : -1) * rand(0.5, 1.1);
        const sp = Math.max(Math.hypot(f.vx, f.vy) * 1.25, 55);
        child.vx = Math.cos(a) * sp;
        child.vy = Math.sin(a) * sp;
      }
    }
    const chance = f.type === 'ufo' ? 0.5 : f.type === 'rockL' ? 0.1 : f.type === 'rockM' ? 0.06 : 0.04;
    if (Math.random() < chance) {
      const types = this.lives < rules.MAX_LIVES ? ['spread', 'spread', 'spread', 'rapid', 'rapid', 'rapid', 'shield', 'shield', 'heart', 'heart'] : ['spread', 'rapid', 'shield'];
      this.drops.push({ x: f.x, y: f.y, type: types[Math.floor(Math.random() * types.length)], vx: rand(-25, 25), vy: rand(-25, 25), life: 10 });
    }
  }

  hurt() {
    if (this.inv > 0 || !this.alive) return;
    if (this.shield) {
      this.shield = false;
      this.inv = 0.9;
      audio.sfx('shield');
      this.burst(this.ship.x, this.ship.y, ['#a78bfa'], 10, 180);
      return;
    }
    this.lives--;
    this.hooks.onLives?.(this.lives);
    this.shake = this.reducedMotion ? 0 : 0.8;
    this.flash = this.reducedMotion ? 0 : 0.7;
    audio.sfx('hurt');
    try {
      navigator.vibrate?.(30);
    } catch {}
    const { x, y } = this.ship;
    this.burst(x, y, [this.palette.runner, this.palette.runnerDark, '#fde68a', '#f97316'], 8, 300);
    this.alive = false;
    this.power = { spread: 0, rapid: 0 };
    if (this.lives <= 0) this.die();
    else this.respawn = RESPAWN;
  }

  die() {
    this.state = 'over';
    audio.sfx('hit');
    this.shake = this.reducedMotion ? 0 : 1;
    const isBest = this.score > this.best;
    if (isBest) this.best = this.score;
    this.hooks.onOver({ score: this.score, best: this.best, isBest, kills: this.kills, pickups: this.pickups, wave: Math.max(1, this.wave) });
  }

  collect(p) {
    this.pickups++;
    audio.sfx('pickup');
    if (p.type === 'heart') {
      this.lives = Math.min(rules.MAX_LIVES, this.lives + 1);
      this.hooks.onLives?.(this.lives);
    } else if (p.type === 'shield') this.shield = true;
    else this.power[p.type] = POWER_TIME;
    this.burst(p.x, p.y, ['#ffffff'], 8, 140);
  }

  wrapEntity(e, pad) {
    const v = this.view;
    e.x = rules.wrap(e.x, v.fieldX0, v.fieldX1, pad);
    e.y = rules.wrap(e.y, 0, v.viewH, pad);
  }

  update(dt) {
    const v = this.view;
    const s = this.ship;
    this.elapsed += dt;
    this.inv = Math.max(0, this.inv - dt);
    this.power.spread = Math.max(0, this.power.spread - dt);
    this.power.rapid = Math.max(0, this.power.rapid - dt);

    if (this.alive) {
      const turn = (this.held.right ? 1 : 0) - (this.held.left ? 1 : 0);
      s.angle += turn * rules.ROT_SPEED * dt;
      s.thrusting = this.held.up;
      if (s.thrusting) {
        s.vx += Math.sin(s.angle) * rules.THRUST * dt;
        s.vy -= Math.cos(s.angle) * rules.THRUST * dt;
        const sp = Math.hypot(s.vx, s.vy);
        if (sp > rules.MAX_SPEED) {
          s.vx *= rules.MAX_SPEED / sp;
          s.vy *= rules.MAX_SPEED / sp;
        }
        if (Math.random() < dt * 60) this.particles.emit(s.x - Math.sin(s.angle) * 18, s.y + Math.cos(s.angle) * 18, 1, { a0: s.angle + Math.PI / 2 + 0.4, a1: s.angle + Math.PI / 2 + 0.6, s0: 60, s1: 130, l0: 0.15, l1: 0.3, z0: 1, z1: 2, color: this.palette.trailOuter });
      }
      const drag = Math.exp(-rules.DRAG * dt);
      s.vx *= drag;
      s.vy *= drag;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      this.wrapEntity(s, 12);
    } else if (this.respawn > 0) {
      this.respawn -= dt;
      if (this.respawn <= 0) {
        this.placeShip();
        this.alive = true;
        this.inv = INVULN;
      }
    }

    if (this.foes.filter(f => f.kind === 'rock').length === 0) {
      this.waveWait -= dt;
      if (this.waveWait <= 0) {
        this.startWave();
        this.waveWait = rules.WAVE_DELAY;
      }
    } else this.waveWait = rules.WAVE_DELAY;

    if (this.wave >= 2 && !this.foes.some(f => f.kind === 'ufo')) {
      this.ufoTimer -= dt;
      if (this.ufoTimer <= 0) this.spawnUfo();
    }

    this.fireShots(dt);

    for (const b of this.bullets) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
      this.wrapEntity(b, 4);
    }

    for (const f of this.foes) {
      f.age += dt;
      f.hit = Math.max(0, f.hit - dt);
      f.angle += f.spin * dt;
      if (f.kind === 'ufo') {
        f.x += f.vx * dt;
        f.y = clamp(f.baseY + Math.sin(f.age * 1.6 + f.phase) * 50, 20, v.viewH - 20);
        f.shot -= dt;
        if (f.shot <= 0 && this.alive) {
          f.shot = Math.max(0.9, 1.8 - this.wave * 0.08);
          const a = Math.atan2(s.y - f.y, s.x - f.x) + rand(-1, 1) * rules.ufoAim(this.wave);
          this.shots.push({ x: f.x, y: f.y, vx: Math.cos(a) * UFO_SHOT_SPEED, vy: Math.sin(a) * UFO_SHOT_SPEED, life: 2.6 });
        }
        if (f.x < v.fieldX0 - 40 || f.x > v.fieldX1 + 40) f.hp = 0;
      } else {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        this.wrapEntity(f, f.r);
      }
    }

    for (const b of this.bullets) {
      for (const f of this.foes) {
        if (f.hp <= 0 || b.life <= 0 || !hit(b, f, f.r + 3)) continue;
        f.hp = 0;
        b.life = 0;
        this.killFoe(f);
        break;
      }
    }
    const fresh = this.foes.filter(f => f.hp > 0);
    this.foes = fresh;
    this.bullets = this.bullets.filter(b => b.life > 0);

    if (this.alive && this.inv <= 0) {
      for (const f of this.foes) {
        if (!hit(f, s, f.r * 0.82 + SHIP_R * 0.8)) continue;
        if (f.kind === 'rock') {
          f.hp = 0;
          this.killFoe(f);
        }
        this.hurt();
        break;
      }
      this.foes = this.foes.filter(f => f.hp > 0);
    }

    for (const e of this.shots) {
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.life -= dt;
      if (this.alive && hit(e, s, SHIP_R + 4)) {
        e.life = 0;
        this.hurt();
      }
    }
    this.shots = this.shots.filter(e => e.life > 0 && e.x > v.fieldX0 - 20 && e.x < v.fieldX1 + 20 && e.y > -20 && e.y < v.viewH + 20);

    for (const p of this.drops) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      this.wrapEntity(p, 12);
      if (this.alive && hit(p, s, 28)) {
        p.life = 0;
        this.collect(p);
      }
    }
    this.drops = this.drops.filter(p => p.life > 0);
  }

  frame(now) {
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    if (this.state !== 'paused') {
      this.time += dt;
      this.world.update(dt, 0.2);
      if (this.state === 'playing') this.update(dt);
      else if (this.state === 'ready') {
        this.ship.angle = Math.sin(this.time * 0.8) * 0.25;
        this.ship.thrusting = false;
        this.driftFoes(dt);
      } else this.driftFoes(dt);
      this.particles.update(dt);
      this.shake = Math.max(0, this.shake - dt * 2.5);
      this.flash = Math.max(0, this.flash - dt * 3.5);
    }
    this.draw();
    requestAnimationFrame(this.frame);
  }

  driftFoes(dt) {
    for (const f of this.foes) {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.angle += f.spin * dt;
      this.wrapEntity(f, f.r);
    }
  }

  draw() {
    const ctx = this.ctx;
    const v = this.view;
    ctx.setTransform(v.pxScale, 0, 0, v.pxScale, 0, 0);
    if (this.shake > 0) ctx.translate((Math.random() - 0.5) * this.shake * 8, (Math.random() - 0.5) * this.shake * 8);
    this.world.draw(ctx);
    if (v.fieldX0 > 1) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(-40, -40, v.fieldX0 + 40, v.viewH + 80);
      ctx.fillRect(v.fieldX1, -40, v.viewW - v.fieldX1 + 40, v.viewH + 80);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(v.fieldX0 - 1, 0, 1, v.viewH);
      ctx.fillRect(v.fieldX1, 0, 1, v.viewH);
    }
    const palette = this.look.skin.rainbow || this.look.trail.rainbow || this.look.laser.rainbow ? paletteFor(this.basePalette, this.look, this.time) : this.palette;
    for (const p of this.drops) drawPickup(ctx, p, this.time);
    for (const f of this.foes) drawFoe(ctx, f);
    for (const e of this.shots) {
      ctx.fillStyle = '#ff5d5d';
      ctx.beginPath();
      ctx.arc(e.x, e.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe1e1';
      ctx.beginPath();
      ctx.arc(e.x, e.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const b of this.bullets) drawLaser(ctx, b.x, b.y, palette, b.a);
    this.particles.draw(ctx);
    if (this.state !== 'over' && this.alive) {
      const blink = this.inv > 0 && Math.floor(this.time * 14) % 2 === 0;
      drawShip(ctx, palette, { x: this.ship.x, y: this.ship.y, angle: this.ship.angle, time: this.time, power: this.ship.thrusting ? 1 : 0.25, alpha: blink ? 0.35 : 1 });
      if (this.shield) {
        ctx.strokeStyle = '#a78bfa';
        ctx.lineWidth = 2.5;
        ctx.globalAlpha = 0.6 + Math.sin(this.time * 8) * 0.25;
        ctx.beginPath();
        ctx.arc(this.ship.x, this.ship.y, 28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    if (this.flash > 0) {
      ctx.globalAlpha = this.flash * 0.35;
      ctx.fillStyle = '#ff4d4d';
      ctx.fillRect(-30, -30, v.viewW + 60, v.viewH + 60);
      ctx.globalAlpha = 1;
    }
  }
}