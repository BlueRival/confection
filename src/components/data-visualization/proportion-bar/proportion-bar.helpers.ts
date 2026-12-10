export const MAX_PARTS = 6;
export const GAP = 2;
export const FONT = 13;
export const TALL = 28;
export const THIN = 8;
export const DENSE = 4;
export const MIN_TARGET = 24;
// The gold slot takes a dark label; every other slot takes a white one.
export const DARK_LABEL_SLOT = 4;

export const pct = (share: number): string => `${share.toFixed(1)}%`;

// A block from x0 to x1 with its own radius at the left and right ends.
export function block(x0: number, x1: number, y: number, h: number, left: number, right: number): string {
  const w = x1 - x0;
  const rl = Math.min(left, w / 2, h / 2);
  const rr = Math.min(right, w / 2, h / 2);
  const arc = (r: number, x: number, yy: number): string => (r ? `A${r},${r} 0 0 1 ${x},${yy}` : '');
  return `M${x0 + rl},${y}H${x1 - rr}${arc(rr, x1, y + rr)}V${y + h - rr}${arc(rr, x1 - rr, y + h)}H${x0 + rl}${arc(rl, x0, y + h - rl)}V${y + rl}${arc(rl, x0 + rl, y)}Z`;
}
