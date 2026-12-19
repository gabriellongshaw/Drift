export const ACTIONS = [
  { id: 'left', label: 'Turn left', hint: 'Rotate the ship left' },
  { id: 'right', label: 'Turn right', hint: 'Rotate the ship right' },
  { id: 'up', label: 'Thrust', hint: 'Fire the engine' },
  { id: 'fire', label: 'Fire', hint: 'Shoot, start a run and restart' },
  { id: 'start', label: 'Start', hint: 'Start a run and restart' },
  { id: 'pause', label: 'Pause', hint: 'Pause or resume' }
];

export const TOUCH_SCHEMES = {};
export const DEFAULT_TOUCH = {};
export const TOUCH_ROWS = [];
export const TOUCH_NOTE = '';

export const DEFAULT_KEYS = {
  left: ['ArrowLeft', 'KeyA', ''],
  right: ['ArrowRight', 'KeyD', ''],
  up: ['ArrowUp', 'KeyW', ''],
  fire: ['Space', 'KeyJ', ''],
  start: ['Enter', '', ''],
  pause: ['KeyP', 'Escape', '']
};

export const DEFAULT_PAD = {
  left: [14, -1],
  right: [15, -1],
  up: [12, 6],
  fire: [0, 7],
  start: [2, -1],
  pause: [9, -1]
};

const DEADZONE = 0.3;

export function stickActions(p) {
  const x = p.axes[0] || 0;
  const y = p.axes[1] || 0;
  const out = [];
  if (x < -DEADZONE) out.push('left');
  else if (x > DEADZONE) out.push('right');
  if (y < -DEADZONE) out.push('up');
  return out;
}

export const PAD_NOTE = 'The left stick turns and thrusts. The right trigger fires. In menus the D-pad moves, A selects and B goes back.';