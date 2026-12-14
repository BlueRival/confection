// Finds slots whose content is laid out for the wrong width. A component in a slot follows the width of the container around it. WebKit looks for that
// container among the parents on the page and passes over the ones inside the component with the slot, so a card in a narrow column was laid out for the
// whole page. The width around a slot is measured here, and the engine is then asked, with a container query in the slot, whether it sees that width.

/** Runs in the page. The slots that do not see the width around them, one of each name in each component, and how many slots were asked. */
export function slotsWithWrongWidth(): { asked: number; wrong: string[] } {
  // The borders and the padding between a component and its inner container may differ. A difference above this part of the width is a fault.
  const TOLERANCE = 0.1;
  const flatParent = (one: Element): Element | null => one.assignedSlot ?? one.parentElement ?? (one.parentNode instanceof ShadowRoot ? one.parentNode.host : null);
  const isContainer = (one: Element): boolean => {
    const { containerType, display } = getComputedStyle(one);
    return containerType === 'inline-size' && display !== 'contents';
  };
  const widthAround = (one: Element): number | null => {
    let at: Element | null = one;
    while (at !== null && !isContainer(at)) at = flatParent(at);
    if (at === null) return null;
    const style = getComputedStyle(at);
    const edges = [style.paddingLeft, style.paddingRight, style.borderLeftWidth, style.borderRightWidth].map(Number.parseFloat);
    return Number.parseFloat(style.width) - (style.boxSizing === 'border-box' ? edges.reduce((sum, edge) => sum + edge, 0) : 0);
  };
  const slotsOf = (top: Element): HTMLSlotElement[] => {
    const found: HTMLSlotElement[] = [];
    const left = [top];
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      if (at instanceof HTMLSlotElement && at.getRootNode() instanceof ShadowRoot) found.push(at);
      left.push(...at.children, ...(at.shadowRoot?.children ?? []));
    }
    return found;
  };
  // An element in the slot that takes no room, with a line that is drawn only when the engine sees the width around it.
  const seesWidth = (slot: HTMLSlotElement, host: Element): boolean | null => {
    const probe = document.createElement('div');
    probe.slot = slot.name;
    probe.style.cssText = 'position: absolute; inline-size: 100%';
    const style = document.createElement('style');
    const line = document.createElement('b');
    probe.attachShadow({ mode: 'open' }).append(style, line);
    host.append(probe);
    const width = probe.assignedSlot === slot && line.getClientRects().length > 0 ? widthAround(probe) : null;
    style.textContent = `@container (min-width: ${(width ?? 0) * (1 - TOLERANCE)}px) and (max-width: ${(width ?? 0) * (1 + TOLERANCE)}px) { b { order: 1; } }`;
    const sees = width === null ? null : getComputedStyle(line).order === '1';
    probe.remove();
    return sees;
  };
  const answers = new Map<string, boolean>();
  for (const slot of [...document.querySelectorAll('[data-sheet="sample"]')].flatMap(slotsOf)) {
    const root = slot.getRootNode();
    if (!(root instanceof ShadowRoot)) continue;
    const name = `${root.host.localName} [${slot.name}]`;
    const sees = answers.has(name) ? null : seesWidth(slot, root.host);
    if (sees !== null) answers.set(name, sees);
  }
  return { asked: answers.size, wrong: [...answers].filter(([, sees]) => !sees).map(([name]) => name) };
}
