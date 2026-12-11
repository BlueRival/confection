// The contrast of every text that the samples of a page draw, against what is drawn behind it, by the rule of WCAG 2.2 (1.4.3): 4.5 to 1, and 3
// to 1 for large text. The colors are the library's own, from its tokens and its styles, so this reads what the library draws.

/** How many texts of the samples were read, and the ones drawn with too little contrast. */
export interface Contrast {
  readonly checked: number;
  readonly below: string[];
}

/**
 * Runs in the page. A text that is not meant to be read is left out, as WCAG leaves it out: the text of a part that is not available, and text
 * that is hidden from assistive technology as decoration. So is a text that draws nothing (a skip link kept clear until it has the focus), and a
 * text whose backdrop is a picture or a pattern, which has no one color to measure against. The opacity of a group is not counted.
 */
export function textsBelowContrast(): Contrast {
  type Color = readonly [number, number, number, number];
  const paint = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  if (paint === null) throw new Error('The page has no canvas to read colors with');
  const colors = new Map<string, Color>();
  // Any color the browser can draw, in any notation, as red, green, and blue from 0 to 255 and an alpha from 0 to 1.
  const colorOf = (css: string): Color => {
    const known = colors.get(css);
    if (known !== undefined) return known;
    paint.clearRect(0, 0, 1, 1);
    paint.fillStyle = css;
    paint.fillRect(0, 0, 1, 1);
    const [red = 0, green = 0, blue = 0, alpha = 0] = paint.getImageData(0, 0, 1, 1).data;
    const color: Color = alpha === 0 ? [0, 0, 0, 0] : [red, green, blue, alpha / 255];
    colors.set(css, color);
    return color;
  };
  const mix = (top: number, below: number, alpha: number): number => top * alpha + below * (1 - alpha);
  const over = (top: Color, below: Color): Color => [mix(top[0], below[0], top[3]), mix(top[1], below[1], top[3]), mix(top[2], below[2], top[3]), 1];
  const linear = (channel: number): number => (channel / 255 <= 0.04045 ? channel / 255 / 12.92 : ((channel / 255 + 0.055) / 1.055) ** 2.4);
  const luminance = (color: Color): number => 0.2126 * linear(color[0]) + 0.7152 * linear(color[1]) + 0.0722 * linear(color[2]);
  // The element that draws behind one, across the edges of shadow trees: its slot, its parent, or the host of its tree.
  const behind = (one: Element): Element | null => {
    const root = one.getRootNode();
    return one.assignedSlot ?? one.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
  };
  const SKIPPED = '[aria-hidden="true"], :disabled, [disabled], [aria-disabled="true"], [inert]';
  const isSkipped = (one: Element): boolean => {
    // The label of a control that is not available is part of that control.
    for (let at: Element | null = one; at !== null; at = behind(at)) if (at.matches(SKIPPED) || (at instanceof HTMLLabelElement && at.control?.matches(':disabled') === true)) return true;
    return false;
  };
  // The layers of color behind an element, from the element down, until one covers all. Null when a layer is a picture or a gradient.
  const layersBehind = (one: Element | null): Color[] | null => {
    const layers: Color[] = [];
    for (let at = one; at !== null; at = behind(at)) {
      const style = getComputedStyle(at);
      if (style.backgroundImage !== 'none') return null;
      const color = colorOf(style.backgroundColor);
      if (color[3] > 0) layers.push(color);
      if (color[3] === 1) return layers;
    }
    return layers.concat([[255, 255, 255, 1]]);
  };
  // The shapes of the drawing that are drawn before a text of a drawing and under its middle, the nearest first. Null when one is a pattern.
  const shapesUnder = (text: SVGGraphicsElement): Color[] | null => {
    const box = text.getBoundingClientRect();
    const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
    const shapes = [...(text.ownerSVGElement?.querySelectorAll('rect, circle, ellipse, path, polygon') ?? [])].reverse();
    const layers: Color[] = [];
    for (const shape of shapes.filter((one) => one.compareDocumentPosition(text) & Node.DOCUMENT_POSITION_FOLLOWING)) {
      const place = shape.getBoundingClientRect();
      const style = getComputedStyle(shape);
      if (x < place.left || x > place.right || y < place.top || y > place.bottom || style.fill === 'none') continue;
      if (style.fill.startsWith('url(')) return null;
      const color = colorOf(style.fill);
      const alpha = color[3] * parseFloat(style.fillOpacity);
      layers.push([color[0], color[1], color[2], alpha]);
      if (alpha === 1) return layers;
    }
    return layers;
  };
  const backdropOf = (one: Element): Color | null => {
    const drawing = one instanceof SVGGraphicsElement && one.ownerSVGElement !== null;
    const top = drawing ? shapesUnder(one) : [];
    const below = layersBehind(drawing ? one.ownerSVGElement : one);
    if (top === null || below === null) return null;
    return top.concat(below).reduceRight<Color>((under, layer) => over(layer, under), [255, 255, 255, 1]);
  };
  // Every element that draws a text of its own, at any depth inside the samples, with the text it draws.
  const texts: [Element, string][] = [];
  const open: ParentNode[] = [...document.querySelectorAll('[data-sheet="sample"]')];
  for (let from = open.pop(); from !== undefined; from = open.pop()) {
    for (const one of from.querySelectorAll('*')) {
      if (one.shadowRoot !== null) open.push(one.shadowRoot);
      const own = [...one.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent ?? '').join('').trim();
      const value = one instanceof HTMLInputElement || one instanceof HTMLTextAreaElement ? one.value.trim() : '';
      if (own !== '' || value !== '') texts.push([one, own === '' ? value : own]);
    }
  }
  const sampleOf = (one: Element): string => {
    for (let at: Element | null = one; at !== null; at = behind(at)) if (at instanceof HTMLElement && at.dataset['sheet'] === 'sample') return at.title;
    return '';
  };
  const below: string[] = [];
  let checked = 0;
  for (const [one, text] of texts) {
    const box = one.getBoundingClientRect();
    if (box.width === 0 || box.height === 0 || !one.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || isSkipped(one)) continue;
    const style = getComputedStyle(one);
    const ink = colorOf(one instanceof SVGElement ? style.fill : style.color);
    const backdrop = backdropOf(one);
    if (ink[3] === 0 || backdrop === null) continue;
    checked += 1;
    const [back, front] = [luminance(backdrop), luminance(over(ink, backdrop))];
    const ratio = (Math.max(back, front) + 0.05) / (Math.min(back, front) + 0.05);
    const size = parseFloat(style.fontSize);
    const need = size >= 24 || (size >= 18.66 && parseFloat(style.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < need) below.push(`${sampleOf(one)}: "${text.slice(0, 40)}" ${ratio.toFixed(2)} of ${need}`);
  }
  return { checked, below };
}
