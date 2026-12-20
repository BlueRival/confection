// Finds arrows that point the same way in a page written right to left as in one written left to right. An arrow to the left or to the right
// means back or forward in the reading order, so it turns around with the page. An arrow that a component turns to point down stays down.
// Only arrows that are drawn are read: WebKit keeps the old style of one in a closed dialog until the dialog opens again.

/** What the check found: how many arrows it read, and each that did not turn, with the name of its sample. */
export interface ArrowReport {
  readonly checked: number;
  readonly notTurned: readonly string[];
}

/** Runs in the page. Reads every arrow to the left or right, turns the page right to left, reads them again, and turns the page back. */
export function arrowsNotTurned(): ArrowReport {
  const SIDEWAYS = ['arrow-left', 'arrow-right', 'chevron-left', 'chevron-right'];
  const arrows: SVGElement[] = [];
  const left: Element[] = [document.body];
  for (let at = left.pop(); at !== undefined; at = left.pop()) {
    if (at instanceof SVGElement && SIDEWAYS.includes(at.dataset['icon'] ?? '') && at.getClientRects().length > 0) {
      arrows.push(at);
    }
    left.push(...at.children, ...(at.shadowRoot?.children ?? []));
  }
  // The way the arrow points on the screen: the effect of its own turn, scale and transform, in the order CSS applies them, on a step to the right.
  const way = (arrow: SVGElement): string => {
    const style = getComputedStyle(arrow);
    const parts = [
      style.rotate === 'none' ? '' : `rotate(${style.rotate})`,
      style.scale === 'none' ? '' : `scale(${style.scale.split(' ').join(', ')})`,
      style.transform === 'none' ? '' : style.transform,
    ];
    const matrix = new DOMMatrix(parts.join(' ').trim() || 'none');
    const end = matrix.transformPoint(new DOMPoint(1, 0));
    const start = matrix.transformPoint(new DOMPoint(0, 0));
    return `${Math.round(end.x - start.x)} ${Math.round(end.y - start.y)}`;
  };
  const mirrored = (ltr: string): string => {
    const [x = 0, y = 0] = ltr.split(' ').map(Number);
    return `${-x === 0 ? 0 : -x} ${y}`;
  };
  const before = arrows.map(way);
  const root = document.documentElement;
  const dir = root.getAttribute('dir');
  root.setAttribute('dir', 'rtl');
  const after = arrows.map(way);
  if (dir === null) {
    root.removeAttribute('dir');
  } else {
    root.setAttribute('dir', dir);
  }
  const sampleOf = (arrow: Element): string => {
    let at: Node | null = arrow;
    while (at !== null && !(at instanceof HTMLElement && at.dataset['sheet'] === 'sample')) {
      at = at.parentNode instanceof ShadowRoot ? at.parentNode.host : at.parentNode;
    }
    return at instanceof HTMLElement ? at.title : '(no sample)';
  };
  const notTurned = arrows.flatMap((arrow, index) =>
    after[index] === mirrored(before[index] ?? '')
      ? []
      : [`${sampleOf(arrow)}: ${arrow.dataset['icon'] ?? ''} ${before[index] ?? ''} -> ${after[index] ?? ''}`],
  );
  return { checked: arrows.length, notTurned };
}
