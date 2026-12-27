import { profile } from '../core/profile.js';
import { SKINS, TRAILS, LASERS, WORLDS, DEFAULT_EQUIPPED, findItem, kindOf, paletteFor, resolveLook } from '../core/cosmetics.js';
import { World } from '../components/world.js';
import { drawShip, drawLaser } from '../components/ship.js';
import { mountAccount, signInFlow, showToast } from '../components/account.js';
import { mountSound } from '../components/sound.js';
import { readPalette, onThemeChange, detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio, audio } from '../core/audio.js';
import { bump, setShown } from '../core/motion.js';
import { mountVersion } from '../components/version.js';
import { initGamepadNav } from '../core/controls.js';
import { scrollTabs } from '../core/scrolltabs.js';

const $ = id => document.getElementById(id);

const ITEMS = { skin: SKINS, trail: TRAILS, laser: LASERS, world: WORLDS };
const PREVIEW_W = 320;
const PREVIEW_H = 210;

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  profile.init();
  scrollTabs($('tabs'));
  initAudio(1);
  mountSound(document.querySelector('.shop-bar-right'), { first: true });
  mountAccount($('account'));
  mountVersion(document.querySelector('.shop-inner'), { href: '../announcements/' });

  let kind = 'skin';
  let base = readPalette();
  const sel = { ...profile.state.equipped };
  const thumbs = new Map();

  const lookOf = () => resolveLook(sel);
  const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

  function fitCanvas(canvas, w, h) {
    const d = dpr();
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return ctx;
  }

  function drawThumb(canvas, item) {
    const size = 88;
    const ctx = fitCanvas(canvas, size, size);
    const own = kindOf(item.id);
    const neutral = resolveLook(DEFAULT_EQUIPPED);
    ctx.clearRect(0, 0, size, size);
    if (own === 'skin') {
      drawShip(ctx, paletteFor(base, { ...neutral, skin: item }), { x: size / 2, y: size / 2 - 2, scale: 1.25 });
    } else if (own === 'trail') {
      drawShip(ctx, paletteFor(base, { ...neutral, trail: item }, 1), { x: size / 2, y: size * 0.32, scale: 0.95, power: 1.5, time: 0.3 });
    } else if (own === 'laser') {
      const palette = paletteFor(base, { ...neutral, laser: item }, 1);
      drawLaser(ctx, size * 0.28, size * 0.58, palette, -0.2);
      drawLaser(ctx, size * 0.5, size * 0.42, palette);
      drawLaser(ctx, size * 0.72, size * 0.58, palette, 0.2);
    } else {
      const world = new World(item);
      world.resize(size, size);
      world.update(0, 0);
      world.draw(ctx);
    }
  }

  const preview = $('preview');
  let pctx = null;
  let pw = PREVIEW_W;
  const world = new World(lookOf().world);
  world.bindSky(mode => {
    preview.parentElement.dataset.sky = mode;
  });
  let time = 0;
  let last = performance.now();
  let bolts = [];
  let fireIn = 0;

  function sizePreview() {
    pw = Math.max(240, preview.clientWidth || PREVIEW_W);
    pctx = fitCanvas(preview, pw, PREVIEW_H);
    world.resize(pw, PREVIEW_H);
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    if (pctx) {
      const look = lookOf();
      world.update(dt, 1);
      world.draw(pctx);
      const palette = paletteFor(base, look, time);
      fireIn -= dt;
      const x = pw / 2;
      const y = PREVIEW_H * 0.66 + Math.sin(time * 2) * 3;
      if (fireIn <= 0) {
        fireIn = 0.3;
        bolts.push(y - 24);
      }
      bolts = bolts.map(b => b - 420 * dt).filter(b => b > -30);
      for (const b of bolts) drawLaser(pctx, x, b, palette);
      drawShip(pctx, palette, { x, y, time });
    }
    requestAnimationFrame(frame);
  }

  function renderGrid() {
    const grid = $('grid');
    grid.replaceChildren();
    thumbs.clear();
    ITEMS[kind].forEach((item, i) => {
      const card = document.createElement('button');
      card.className = 'item-card';
      card.style.setProperty('--n', i);
      card.dataset.id = item.id;
      const canvas = document.createElement('canvas');
      canvas.className = 'item-thumb';
      const name = document.createElement('span');
      name.className = 'item-name';
      name.textContent = item.name;
      const price = document.createElement('span');
      price.className = 'item-price';
      card.append(canvas, name, price);
      card.addEventListener('click', () => {
        card.blur();
        if (sel[kind] === item.id) return;
        sel[kind] = item.id;
        audio.sfx('click');
        if (kind === 'world') world.setTheme(findItem(item.id));
        renderState();
      });
      grid.appendChild(card);
      thumbs.set(item.id, { card, canvas, price, item });
      drawThumb(canvas, item);
    });
    renderState();
  }

  function renderState() {
    const owned = profile.state.owned;
    const equipped = profile.state.equipped;
    for (const { card, price, item } of thumbs.values()) {
      card.classList.toggle('selected', sel[kind] === item.id);
      const has = owned.includes(item.id);
      card.querySelector('.item-tag')?.remove();
      if (equipped[kind] === item.id) {
        const tag = document.createElement('span');
        tag.className = 'item-tag';
        tag.textContent = 'On';
        card.appendChild(tag);
      }
      price.replaceChildren();
      if (has) price.textContent = 'Owned';
      else {
        const dot = document.createElement('span');
        dot.className = 'coin-dot';
        price.append(dot, String(item.price));
      }
    }
    const item = findItem(sel[kind]);
    $('item-name').textContent = kind === 'world' ? findItem(sel.skin).name : item.name;
    $('item-world').textContent = findItem(sel.world).name;
    const btn = $('action-btn');
    const has = owned.includes(item.id);
    if (!profile.ready) {
      btn.textContent = has ? 'Equip' : `Buy · ${item.price}`;
      btn.disabled = true;
    } else if (equipped[kind] === item.id) {
      btn.textContent = 'Equipped';
      btn.disabled = true;
    } else if (has) {
      btn.textContent = 'Equip';
      btn.disabled = false;
    } else {
      btn.textContent = `Buy · ${item.price}`;
      btn.disabled = false;
    }
  }

  function renderChrome() {
    $('wallet').textContent = profile.state.coins;
    const { status } = profile.session;
    const note = $('note');
    let text = '';
    if (status === 'loading') text = '';
    else if (!profile.ready && !profile.session.syncing && (profile.session.error || status === 'unavailable')) text = 'Could not reach the shop. Check your connection.';
    else if (status === 'out') text = 'Playing as a guest. Sign in to keep your coins on any device.';
    setShown(note, !!text);
    if (text) $('note-text').textContent = text;
    $('note-signin').classList.toggle('hidden', !(profile.ready && status === 'out'));
    renderState();
  }

  $('action-btn').addEventListener('click', async e => {
    const btn = e.currentTarget;
    btn.blur();
    const item = findItem(sel[kind]);
    if (!item) return;
    if (!profile.state.owned.includes(item.id)) {
      btn.disabled = true;
      const result = await profile.buy(item.id);
      if (!result.ok) {
        showToast(result.reason === 'coins' ? 'Not enough coins yet.' : 'Could not buy that. Try again.');
        renderState();
        return;
      }
      audio.sfx('best');
      bump($('wallet').parentElement);
    }
    profile.equip(item.id);
    renderState();
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (kind === tab.dataset.kind) return;
      kind = tab.dataset.kind;
      const index = ['skin', 'trail', 'laser', 'world'].indexOf(kind);
      $('tabs').style.setProperty('--i', index);
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab);
      });
      renderGrid();
    });
  });

  $('note-signin').addEventListener('click', () => signInFlow());
  $('back-btn').addEventListener('click', () => navigateTo('../'));

  let equippedKey = JSON.stringify(profile.state.equipped);
  profile.subscribe(() => {
    const next = JSON.stringify(profile.state.equipped);
    if (next !== equippedKey) {
      equippedKey = next;
      Object.assign(sel, profile.state.equipped);
      world.setTheme(lookOf().world);
    }
    renderChrome();
  });

  onThemeChange(() => {
    base = readPalette();
        renderGrid();
  });
  window.addEventListener('resize', sizePreview);

  document.querySelectorAll('.leave-button').forEach(el => {
    el.addEventListener('touchstart', () => el.classList.add('hover'), { passive: true });
    const remove = () => el.classList.remove('hover');
    el.addEventListener('touchend', remove, { passive: true });
    el.addEventListener('touchcancel', remove, { passive: true });
  });

  sizePreview();
  renderGrid();
  renderChrome();
  requestAnimationFrame(frame);
});