export const MIN_GAP = { shoot: 0.09, boom: 0.05, tick: 0.05, pickup: 0.08, hurt: 0.2, shield: 0.2 };

export function createEffects({ blip, bus, now }) {
  return {
    shoot: () => blip(bus(), { type: 'square', from: 880, to: 440, dur: 0.07, vol: 0.035 }),
    tick: () => blip(bus(), { type: 'triangle', from: 300, to: 220, dur: 0.04, vol: 0.06 }),
    boom: () => {
      blip(bus(), { type: 'sawtooth', from: 220, to: 60, dur: 0.22, vol: 0.12 });
      blip(bus(), { type: 'square', from: 140, to: 50, dur: 0.18, vol: 0.08 });
    },
    pickup: () => {
      blip(bus(), { from: 520, dur: 0.07, vol: 0.14 });
      blip(bus(), { from: 780, dur: 0.07, vol: 0.14, t: now() + 0.06 });
      blip(bus(), { from: 1040, dur: 0.14, vol: 0.14, t: now() + 0.12 });
    },
    shield: () => blip(bus(), { type: 'triangle', from: 700, to: 200, dur: 0.25, vol: 0.14 }),
    hurt: () => blip(bus(), { type: 'sawtooth', from: 200, to: 70, dur: 0.3, vol: 0.16 })
  };
}