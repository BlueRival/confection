// Where the tooltip of a chart goes. This module imports only the label rule, so the base class of the charts can use it.
import { boxesTouch } from './label-boxes';
import type { Box } from './label-boxes';

export interface TooltipAnchor {
  x: number;
  y: number;
  below?: number;
  half?: number;
}

export interface TooltipRequest {
  anchor: TooltipAnchor;
  size: readonly [number, number];
  bounds: readonly [number, number];
  labels?: readonly Box[];
}

export interface TooltipPlace {
  x: number;
  y: number;
}

/**
 * Where the tooltip of a mark goes: the first place, tried in this order, that is inside `bounds` ([width, height] of the plot) and keeps the label gap from every box
 * of `labels`: above the mark, below it, then above and below shifted along the plot, then right and left of the mark. Without such a place, above the mark when there
 * is room, else below. `anchor` is { x, y, below, half } as a chart sets it: the middle, the top, the bottom, and half the
 * width of the mark. `size` is [width, height] of the tooltip. Returns { x, y }.
 */
export function placeTooltip({ anchor, size: [w, h], bounds: [W, H], labels = [] }: TooltipRequest): TooltipPlace {
  const room = Math.max(0, W - w);
  const centered = Math.max(0, Math.min(room, anchor.x - w / 2));
  const above = anchor.y - h - 10;
  const below = (anchor.below ?? anchor.y) + 14;
  const shifts = [0, 1, -1, 2, -2, 3, -3].map((n) => Math.max(0, Math.min(room, centered + n * (w / 2))));
  const along = shifts.flatMap((x) => [above, below].map((y) => ({ x, y })));
  const gap = (anchor.half ?? 0) + 14;
  const beside = [anchor.x + gap, anchor.x - gap - w].map((x) => ({ x: Math.max(0, Math.min(room, x)), y: Math.max(0, Math.min(H - h, anchor.y)) }));
  const clear = ({ x, y }: TooltipPlace): boolean =>
    x >= 0 && y >= 0 && x + w <= W && y + h <= H && !labels.some((label) => boxesTouch({ x0: x, y0: y, x1: x + w, y1: y + h }, label, 4));
  return [...along, ...beside].find(clear) ?? { x: centered, y: above >= 0 ? above : below };
}
