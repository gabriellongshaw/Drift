import { World } from '../components/world.js';
import { drawShip, drawLaser } from '../components/ship.js';
import { FOES, makeRock, drawFoe } from '../components/foes.js';
import { fitStage } from '../components/stage.js';
import { mountSound } from '../components/sound.js';
import { mountVersion } from '../components/version.js';
import { readPalette, onThemeChange, detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio } from '../core/audio.js';
import { paletteFor } from '../core/cosmetics.js';
import { profile } from '../core/profile.js';
import { mountAccount } from '../components/account.js';
import { mountGameMenu } from '../components/game-menu.js';
import { currentLook } from '../components/look.js';
import { initGamepadNav } from '../core/controls.js';

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  initAudio(1);
  profile.init();
  mountAccount(document.getElementById('account'), './');
  mountGameMenu(document.querySelector('.home-nav'));
  mountSound(document.querySelector('.home-tools'), { first: true });
  mountVersion(document.querySelector('.credits-container'), { href: 'announcements/', inline: true });

  const bestEl = document.getElementById('home-best');
  const showStats = () => {
    const best = profile.bestScore;
    const { coins } = profile.state;
    bestEl.textContent = best > 0 || coins > 0 ? `Best ${best} · ${coins} coins` : '';
  };
  const badge = document.getElementById('quests-badge');
  const showBadge = () => {
    const ready = profile.readyQuests();
    badge.textContent = ready;
    badge.classList.toggle('hidden', ready === 0);
  };
  const friendsBadge = document.getElementById('friends-badge');
  let socialFetched = false;
  const showFriendsBadge = async () => {
    const { status, syncing } = profile.session;
    if (status !== 'in') {
      socialFetched = false;
      friendsBadge.classList.add('hidden');
      return;
    }
    if (syncing || socialFetched || !profile.social) return;
    socialFetched = true;
    try {
      const out = await profile.api('social');
      const waiting = out.incoming.length + out.gifts.length;
      friendsBadge.textContent = waiting;
      friendsBadge.classList.toggle('hidden', waiting === 0);
    } catch {
      socialFetched = false;
    }
  };
  profile.subscribe(showFriendsBadge);
  profile.subscribe(showStats);
  profile.subscribe(showBadge);
  profile.refreshQuests();
  showStats();
  showBadge();

  const canvas = document.getElementById('home-canvas');
  const ctx = canvas.getContext('2d');
  let look = currentLook();
  const world = new World(look.world);
  world.bindSky(mode => {
    document.documentElement.dataset.sky = mode;
  });
  let basePalette = readPalette();
  let palette = paletteFor(basePalette, look);
  let view;
  let time = 0;
  let last = performance.now();
  let fireIn = 0;
  let bolts = [];
  let rocks = [];

  const resize = () => {
    view = fitStage(canvas);
    world.resize(view.viewW, view.viewH);
    rocks = ['rockL', 'rockM', 'rockS', 'rockM', 'rockL'].map((type, i) => ({
      type,
      kind: 'rock',
      r: FOES[type].r,
      shape: makeRock(i + 3),
      x: Math.random() * view.viewW,
      y: Math.random() * view.viewH,
      vx: (Math.random() - 0.5) * 50,
      vy: (Math.random() - 0.5) * 50,
      angle: Math.random() * 6,
      spin: (Math.random() - 0.5) * 1.2,
      hit: 0
    }));
  };

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    world.update(dt, 0.3);
    const x = view.viewW / 2 + Math.sin(time * 0.6) * Math.min(view.viewW * 0.25, 80);
    const y = Math.max(view.viewH * 0.66, view.viewH - 170) + Math.sin(time * 2) * 5;
    const angle = Math.sin(time * 0.9) * 0.6;
    for (const f of rocks) {
      f.x = (f.x + f.vx * dt + view.viewW + f.r * 2) % (view.viewW + f.r * 2);
      f.y = (f.y + f.vy * dt + view.viewH + f.r * 2) % (view.viewH + f.r * 2);
      f.angle += f.spin * dt;
    }
    fireIn -= dt;
    if (fireIn <= 0) {
      fireIn = 0.32;
      bolts.push({ x: x + Math.sin(angle) * 24, y: y - Math.cos(angle) * 24, vx: Math.sin(angle) * 520, vy: -Math.cos(angle) * 520, a: angle });
    }
    for (const b of bolts) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    bolts = bolts.filter(b => b.y > -30 && b.x > -30 && b.x < view.viewW + 30);
    const p = look.skin.rainbow || look.trail.rainbow || look.laser.rainbow ? paletteFor(basePalette, look, time) : palette;
    ctx.setTransform(view.pxScale, 0, 0, view.pxScale, 0, 0);
    world.draw(ctx);
    for (const f of rocks) drawFoe(ctx, f);
    for (const b of bolts) drawLaser(ctx, b.x, b.y, p, b.a);
    drawShip(ctx, p, { x, y, time, angle });
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  profile.subscribe(() => {
    const next = currentLook();
    if (JSON.stringify(next) === JSON.stringify(look)) return;
    look = next;
    world.setTheme(look.world);
    basePalette = readPalette();
    palette = paletteFor(basePalette, look);
  });
  onThemeChange(() => {
    basePalette = readPalette();
    palette = paletteFor(basePalette, look);
  });
  requestAnimationFrame(frame);

  for (const link of document.querySelectorAll('#play-btn, #shop-btn, #quests-btn, #board-btn, #friends-btn, #polls-btn, #announcements-btn')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.getAttribute('href'));
    });
    link.addEventListener('touchstart', () => link.classList.add('hover'), { passive: true });
    link.addEventListener('touchend', () => link.classList.remove('hover'), { passive: true });
    link.addEventListener('touchcancel', () => link.classList.remove('hover'), { passive: true });
  }
});