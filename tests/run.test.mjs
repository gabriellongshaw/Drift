import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanRun, checkRun, maxKills } from '../api/game.js';

test('a run needs a score, kills and pickups', () => {
  assert.deepEqual(cleanRun({ score: 3000, kills: 40, pickups: 1 }), { score: 3000, kills: 40, pickups: 1 });
  assert.equal(cleanRun({ score: 30, kills: 15 }), null);
});

test('a fair run passes', () => {
  assert.equal(checkRun({ score: 4000, kills: 60, pickups: 4 }, 90), null);
});

test('kills faster than asteroids can be shot are refused', () => {
  assert.equal(checkRun({ score: 8000, kills: 200, pickups: 0 }, 10), 'kills');
  assert.ok(maxKills(60) > maxKills(30));
});

test('score must match what kills can be worth', () => {
  assert.equal(checkRun({ score: 100, kills: 10, pickups: 0 }, 30), 'score-low');
  assert.equal(checkRun({ score: 2500, kills: 10, pickups: 0 }, 30), 'score-high');
  assert.equal(checkRun({ score: 400, kills: 10, pickups: 11 }, 30), 'pickups');
});

test('runs that are too short are refused', () => {
  assert.equal(checkRun({ score: 0, kills: 0, pickups: 0 }, 1), 'too-short');
});