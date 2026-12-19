export const GAME = {
  id: 'drift',
  name: 'Drift',
  author: 'Gabriel Longshaw',

  title: 'Drift | Asteroid Shooter Game',
  description: 'An asteroid shooter. Spin, thrust and drift through space, blast splitting asteroids, grab power-ups, earn coins, unlock ships, trails, lasers and worlds, and climb the leaderboard.',
  manifestDescription: 'An asteroid shooter. Spin, thrust and blast splitting asteroids, earn coins, shop for ships, trails, lasers and worlds, and climb the leaderboard.',
  keywords: 'Drift, asteroids game, space shooter, spaceship game, web game, browser game, Gabriel Longshaw',
  tagline: 'Spin. Thrust. Blast.',
  siteUrl: 'https://www.gabriellongshaw.co.uk/projects/Drift/',
  preview: { width: 1200, height: 630, alt: 'Drift: a silver spaceship firing lasers at drifting asteroids with a Play button' },
  orientation: null,

  playPath: 'play/',
  guide: false,

  theme: { light: '#fff7ed', dark: '#140a05', accent: '#f97316' },
  toast: {
    light: '--bg:#ffffff;--fg:#431407;--meta:rgba(67,20,7,.7);--line:#fed7aa;--soft:#ffedd5;--soft-hover:#fed7aa;--accent:#c2410c;--on-accent:#ffffff;--shadow:0 10px 30px rgba(249,115,22,.22),0 2px 8px rgba(67,20,7,.08)',
    dark: '--bg:#2a1508;--fg:#ffedd5;--meta:rgba(255,237,213,.6);--line:#4a2a14;--soft:#2f180a;--soft-hover:#44230f;--accent:#fb923c;--on-accent:#140a05;--shadow:0 10px 30px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.3)'
  },

  firestore: false,
  apiUrl: 'https://drift-beta-neon.vercel.app/api/game',
  origins: ['https://drift-beta-neon.vercel.app'],

  csp: { play: null },

  release: { repo: 'gabriellongshaw/Drift', tagPrefix: 'v' },

  copy: {
    players: 'players',
    lookDesc: 'Your ship colour, trail, lasers and world',
    lookAria: 'Ship look',
    shopDescription: 'Customise your Drift ship with colours, trails, lasers and worlds.'
  },
  messages: {
    saveError: {
      anon: 'Guest saves are not enabled yet. Sign in to save your coins.',
      server: 'The server could not load your save. Try again soon.',
      offline: 'Could not reach the server. Check your connection.'
    }
  },

  overrides: []
};