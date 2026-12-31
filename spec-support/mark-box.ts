// The box a drawn mark covers, read from its path. The paths of the charts use only the absolute commands M, H, V, L, Q, C and Z. A curve counts with its two ends.
export interface MarkBox {
  readonly x0: number;
  readonly x1: number;
  readonly y0: number;
  readonly y1: number;
  readonly width: number;
  readonly height: number;
}

/** The box of a path, or null for an empty path. */
export function boxOfPath(d: string | null | undefined): MarkBox | null {
  if (!d) {
    return null;
  }
  const xs: number[] = [];
  const ys: number[] = [];
  let x = 0;
  let y = 0;
  for (const [, command = '', rest = ''] of d.matchAll(/([MHVLQC])([^MHVLQCZ]*)/g)) {
    const numbers = rest
      .split(/[\s,]+/)
      .filter((n) => n !== '')
      .map(Number);
    if (command === 'H') {
      x = numbers[0] ?? x;
    } else if (command === 'V') {
      y = numbers[0] ?? y;
    } else {
      for (let i = 0; i + 1 < numbers.length; i += 2) {
        x = numbers[i] ?? x;
        y = numbers[i + 1] ?? y;
      }
    }
    xs.push(x);
    ys.push(y);
  }
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  return { x0, x1, y0, y1, width: x1 - x0, height: y1 - y0 };
}

/** The boxes of all marks that match a selector, in drawing order; a mark with no path gives null. */
export const boxesOf = (root: ParentNode, selector: string): Array<MarkBox | null> =>
  [...root.querySelectorAll(selector)].map((mark) => boxOfPath(mark.getAttribute('d')));
