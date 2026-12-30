// The contrast of every text that the samples of a page draw, against everything that can be drawn behind it, by the rule of WCAG 2.2 (1.4.3):
// 4.5 to 1, and 3 to 1 for large text. The colors are the library's own, from its tokens and its styles, so this reads what the library draws.
// The rule itself is in contrast-math.ts; this reads the colors of the page and hands them to it.
import type { Color, ContrastMath, Segment } from './contrast-math.ts';

/** How many kinds of text were measured, and the ones drawn with too little contrast or that could not be measured. */
export interface Contrast {
  readonly checked: number;
  readonly below: string[];
}

/**
 * Runs in the page, with the rule of contrast. A text that is not meant to be read is left out, as WCAG leaves it out: the text of a part that is
 * not available, and text that is hidden from assistive technology as decoration. So is a text that draws nothing (a skip link kept clear until
 * it has the focus). A gradient or a pattern behind a text is measured whole, every color of it, wherever the text falls on it. Texts with the
 * same color, size and backdrop are one kind, measured once. A backdrop it cannot read, such as a picture, fails. The opacity of a group is not
 * counted.
 */
export function textsBelowContrast(math: ContrastMath): Contrast {
  const paint = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  if (paint === null) {
    throw new Error('The page has no canvas to read colors with');
  }
  const colors = new Map<string, Color>();
  // Any color the browser can draw, in any notation, as red, green, and blue from 0 to 255 and an alpha from 0 to 1.
  const colorOf = (css: string, opacity = 1): Color => {
    const known = colors.get(css) ?? readColor(css);
    colors.set(css, known);
    return [known[0], known[1], known[2], known[3] * opacity];
  };
  const readColor = (css: string): Color => {
    paint.clearRect(0, 0, 1, 1);
    paint.fillStyle = css;
    paint.fillRect(0, 0, 1, 1);
    const [red = 0, green = 0, blue = 0, alpha = 0] = paint.getImageData(0, 0, 1, 1).data;
    return alpha === 0 ? [0, 0, 0, 0] : [red, green, blue, alpha / 255];
  };
  const plain = (color: Color): Segment[] => [[color, color]];
  // The element that draws behind one, across the edges of shadow trees: its slot, its parent, or the host of its tree.
  const behind = (one: Element): Element | null => {
    const root = one.getRootNode();
    return one.assignedSlot ?? one.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
  };
  const SKIPPED = '[aria-hidden="true"], :disabled, [disabled], [aria-disabled="true"], [inert]';
  const isSkipped = (one: Element): boolean => {
    // The label of a control that is not available is part of that control.
    for (let at: Element | null = one; at !== null; at = behind(at)) {
      if (at.matches(SKIPPED) || (at instanceof HTMLLabelElement && at.control?.matches(':disabled') === true)) {
        return true;
      }
    }
    return false;
  };
  // The layers behind an element, from the element down, until a plain opaque color covers all. A reason in place of the layers when one cannot be read.
  const layersBehind = (one: Element | null): Segment[][] | string => {
    const layers: Segment[][] = [];
    for (let at = one; at !== null; at = behind(at)) {
      const style = getComputedStyle(at);
      const stops = style.backgroundImage === 'none' ? [] : math.stopsOf(style.backgroundImage);
      if (stops === null) {
        return `a background it cannot read: ${style.backgroundImage.slice(0, 80)}`;
      }
      if (stops.length > 0) {
        layers.push(math.segmentsOf(stops.map((stop) => colorOf(stop))));
      }
      const color = colorOf(style.backgroundColor);
      if (color[3] > 0) {
        layers.push(plain(color));
      }
      if (color[3] === 1) {
        return layers;
      }
    }
    return layers.concat([plain([255, 255, 255, 1])]);
  };
  // What a shape of a drawing paints: a plain color, the parts of a gradient, or each color of a pattern and its gaps.
  const paintOf = (shape: Element, fill: string, opacity: number): Segment[] | string => {
    if (!fill.startsWith('url(')) {
      return plain(colorOf(fill, opacity));
    }
    const root = shape.getRootNode();
    const id = /#([^"')]+)/.exec(fill)?.[1] ?? '';
    const source = root instanceof Document || root instanceof ShadowRoot ? root.getElementById(id) : null;
    if (source instanceof SVGGradientElement) {
      return math.segmentsOf(
        [...source.querySelectorAll('stop')].map((stop) =>
          colorOf(getComputedStyle(stop).stopColor, opacity * Number.parseFloat(getComputedStyle(stop).stopOpacity)),
        ),
      );
    }
    if (!(source instanceof SVGPatternElement)) {
      return `a drawing paint it cannot read: ${fill}`;
    }
    return [...source.querySelectorAll('*')]
      .flatMap((part) => inksOf(part, opacity))
      .concat([[0, 0, 0, 0]])
      .flatMap(plain);
  };
  // The colors one shape inside a pattern draws, its fill and its line.
  const inksOf = (part: Element, opacity: number): Color[] => {
    const style = getComputedStyle(part);
    const fill = style.fill === 'none' ? [] : [colorOf(style.fill, opacity * Number.parseFloat(style.fillOpacity))];
    return style.stroke === 'none' ? fill : fill.concat([colorOf(style.stroke, opacity * Number.parseFloat(style.strokeOpacity))]);
  };
  // The shapes of the drawing that are drawn before a text of a drawing and under its middle, the nearest first.
  const shapesUnder = (text: SVGGraphicsElement): Segment[][] | string => {
    const box = text.getBoundingClientRect();
    const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
    const shapes = [...(text.ownerSVGElement?.querySelectorAll('rect, circle, ellipse, path, polygon') ?? [])].toReversed();
    const layers: Segment[][] = [];
    for (const shape of shapes.filter(
      (one) => one.compareDocumentPosition(text) & Node.DOCUMENT_POSITION_FOLLOWING && !one.closest('pattern, defs'),
    )) {
      const place = shape.getBoundingClientRect();
      const style = getComputedStyle(shape);
      if (x < place.left || x > place.right || y < place.top || y > place.bottom || style.fill === 'none') {
        continue;
      }
      const layer = paintOf(shape, style.fill, Number.parseFloat(style.fillOpacity));
      if (typeof layer === 'string') {
        return layer;
      }
      layers.push(layer);
      if (layer.length === 1 && layer[0]?.[0][3] === 1 && layer[0][1][3] === 1) {
        return layers;
      }
    }
    return layers;
  };
  // Every color that can be behind an element, as the parts of the rule of contrast, or the reason it cannot be read.
  const backdropOf = (one: Element): Segment[] | string => {
    const drawing = one instanceof SVGGraphicsElement && one.ownerSVGElement !== null;
    const top = drawing ? shapesUnder(one) : [];
    const below = layersBehind(drawing ? one.ownerSVGElement : one);
    if (typeof top === 'string') {
      return top;
    }
    if (typeof below === 'string') {
      return below;
    }
    let backdrop: Segment[] | null = plain([255, 255, 255, 1]);
    for (const layer of top.concat(below).toReversed()) {
      backdrop = backdrop === null ? null : math.compose(layer, backdrop);
    }
    return backdrop ?? 'a gradient over a gradient';
  };
  // What gives a text of an element its color and its backdrop. A text given to a component is drawn where the component places it, inside its
  // slot, so the slot is read. A text that the component gives no place is not drawn.
  const drawnIn = (one: Element): Element | null => {
    if (one.shadowRoot === null) {
      return one;
    }
    const placed = [...one.childNodes].find((node) => node instanceof Text && node.data.trim() !== '' && node.assignedSlot !== null);
    return placed instanceof Text ? placed.assignedSlot : one;
  };
  // Every element that draws a text of its own, at any depth inside the samples, with the text it draws.
  const texts: [Element, string][] = [];
  const open: ParentNode[] = [...document.querySelectorAll('[data-sheet="sample"]')];
  for (let from = open.pop(); from !== undefined; from = open.pop()) {
    for (const one of from.querySelectorAll('*')) {
      if (one.shadowRoot !== null) {
        open.push(one.shadowRoot);
      }
      const own = [...one.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent ?? '')
        .join('')
        .trim();
      const value = one instanceof HTMLInputElement || one instanceof HTMLTextAreaElement ? one.value.trim() : '';
      if (own !== '' || value !== '') {
        texts.push([one, own === '' ? value : own]);
      }
    }
  }
  const sampleOf = (one: Element): string => {
    for (let at: Element | null = one; at !== null; at = behind(at)) {
      if (at instanceof HTMLElement && at.dataset['sheet'] === 'sample') {
        return at.title;
      }
    }
    return '';
  };
  const below: string[] = [];
  const measured = new Set<string>();
  for (const [one, text] of texts) {
    const box = one.getBoundingClientRect();
    if (
      box.width === 0 ||
      box.height === 0 ||
      !one.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ||
      isSkipped(drawnIn(one) ?? one)
    ) {
      continue;
    }
    const drawn = drawnIn(one) ?? one;
    const style = getComputedStyle(drawn);
    const ink = colorOf(one instanceof SVGElement ? style.fill : style.color);
    if (ink[3] === 0) {
      continue;
    }
    const size = Number.parseFloat(style.fontSize);
    const need = size >= 24 || (size >= 18.66 && Number.parseFloat(style.fontWeight) >= 700) ? 3 : 4.5;
    const backdrop = backdropOf(drawn);
    const kind = JSON.stringify([ink, need, backdrop]);
    if (measured.has(kind)) {
      continue;
    }
    measured.add(kind);
    const ratio = typeof backdrop === 'string' ? null : math.worstRatio(ink, backdrop);
    const label = `${sampleOf(one)}: "${text.slice(0, 40)}"`;
    if (ratio === null) {
      below.push(`${label} cannot be measured: ${typeof backdrop === 'string' ? backdrop : 'text that lets a gradient show through'}`);
    } else if (ratio < need) {
      below.push(`${label} ${ratio.toFixed(2)} of ${need}`);
    }
  }
  return { checked: measured.size, below };
}
