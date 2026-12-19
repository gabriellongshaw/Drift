export const SUM_STATS = ['coins', 'runs', 'kills', 'pickups'];
export const MAX_STATS = ['score'];
export const CAP = 10000000;
export const COIN_RATE = 100;

export const coinsFor = score => Math.floor(score / COIN_RATE);

export const DAILY_COUNT = 4;
export const WEEKLY_COUNT = 3;
export const DAILY_REWARDS = [10, 20, 35, 55];

export const DAILY_POOL = [
  { key: 'kills', stat: 'kills', text: n => `Destroy ${n} asteroids`, tiers: [40, 80, 140, 220] },
  { key: 'score', stat: 'score', text: n => `Score ${n} in one run`, tiers: [1500, 3000, 6000, 10000] },
  { key: 'runs', stat: 'runs', text: n => `Play ${n} runs`, tiers: [3, 5, 8, 12] },
  { key: 'pickups', stat: 'pickups', text: n => `Collect ${n} power-ups`, tiers: [2, 4, 7, 10] }
];

export const WEEKLY_POOL = [
  { key: 'kills', stat: 'kills', text: n => `Destroy ${n} asteroids`, target: 800, reward: 70 },
  { key: 'runs', stat: 'runs', text: n => `Play ${n} runs`, target: 30, reward: 60 },
  { key: 'pickups', stat: 'pickups', text: n => `Collect ${n} power-ups`, target: 40, reward: 60 },
  { key: 'score', stat: 'score', text: n => `Score ${n} in one run`, target: 15000, reward: 100 }
];

export const runStats = run => ({
  sum: { coins: coinsFor(run.score), runs: 1, kills: run.kills, pickups: run.pickups },
  max: { score: run.score }
});