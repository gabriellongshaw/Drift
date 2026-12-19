const VIEW_H = 560;
const VIEW_W = 360;
const MAX_SCALE = 2;
export const FIELD_W = 440;

export function fitStage(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = window.innerWidth;
  const ch = window.innerHeight;
  const scale = Math.min(ch / VIEW_H, cw / VIEW_W, MAX_SCALE);
  canvas.width = Math.round(cw * dpr);
  canvas.height = Math.round(ch * dpr);
  const viewW = cw / scale;
  const fieldW = Math.min(viewW, FIELD_W);
  return {
    viewW,
    viewH: ch / scale,
    scale,
    fieldX0: (viewW - fieldW) / 2,
    fieldX1: (viewW + fieldW) / 2,
    pxScale: dpr * scale
  };
}