// Finds words that look apart on the page and are read as one. A margin between two pieces of text on one line draws a gap that only the eye
// sees: "4.2" and "Required labels" become "4.2Required labels" for a screen reader, and in the text a person copies. A space has to be there.

/** Runs in the page. The pairs of texts with a drawn gap and no space between them, each with the name of its sample. */
export function wordsReadAsOne(): string[] {
  const parentOf = (one: Node): Element | null => {
    if (one instanceof Element || one instanceof Text) {
      if (one.assignedSlot !== null) {
        return one.assignedSlot;
      }
    }
    return one.parentElement ?? (one.parentNode instanceof ShadowRoot ? one.parentNode.host : null);
  };
  const nearest = (from: Node, found: (one: Element) => boolean): Element | null => {
    let at = parentOf(from);
    while (at !== null && !found(at)) {
      at = parentOf(at);
    }
    return at;
  };
  const isInline = (one: Element): boolean => ['inline', 'contents'].includes(getComputedStyle(one).display);
  const isHidden = (one: Element): boolean => {
    const { display, visibility } = getComputedStyle(one);
    return display === 'none' || visibility === 'hidden' || one.getAttribute('aria-hidden') === 'true' || one instanceof SVGElement;
  };
  const childrenOf = (one: Element): Node[] => {
    if (one.shadowRoot !== null) {
      return [...one.shadowRoot.childNodes];
    }
    const given = one instanceof HTMLSlotElement ? one.assignedNodes() : [];
    return given.length > 0 ? given : [...one.childNodes];
  };
  // The texts of a sample in the order they are read. One that is only white space stands for the space it draws.
  const textsOf = (sample: Element): Text[] => {
    const found: Text[] = [];
    const left = childrenOf(sample).toReversed();
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      if (at instanceof Text) {
        found.push(at);
      } else if (at instanceof Element && !isHidden(at)) {
        left.push(...childrenOf(at).toReversed());
      }
    }
    return found;
  };
  const boxes = (text: Text): DOMRect[] => {
    const range = document.createRange();
    range.selectNodeContents(text);
    return [...range.getClientRects()];
  };
  const isGap = (first: Text, second: Text): boolean => {
    const [before, after] = [boxes(first).at(-1), boxes(second)[0]];
    if (before === undefined || after === undefined) {
      return false;
    }
    return before.top < after.bottom && after.top < before.bottom && after.left - before.right >= 1;
  };
  // Two links or two buttons are two things to a screen reader, which speaks each on its own.
  const controlOf = (text: Text): Element | null => nearest(text, (one) => one.matches('a, button'));
  const areTwoControls = (first: Text, second: Text): boolean =>
    controlOf(first) !== null && controlOf(second) !== null && controlOf(first) !== controlOf(second);
  // Punctuation belongs to the word before it, and so does the raised mark of a footnote. Neither has a space before it in writing.
  const belongsToWordBefore = (text: Text): boolean => /^[.,;:!?)]/.test(text.data) || nearest(text, (one) => one.localName === 'sup') !== null;
  return [...document.querySelectorAll<HTMLElement>('[data-sheet="sample"]')].flatMap((sample) => {
    const texts = textsOf(sample);
    return texts.flatMap((second, index) => {
      const first = texts[index - 1];
      if (first === undefined || /\s$/.test(first.data) || /^\s/.test(second.data) || belongsToWordBefore(second)) {
        return [];
      }
      const line = nearest(first, (one) => !isInline(one));
      if (line !== nearest(second, (one) => !isInline(one)) || areTwoControls(first, second) || !isGap(first, second)) {
        return [];
      }
      return [`${sample.title}: ${first.data.slice(-30)}|${second.data.slice(0, 30)}`];
    });
  });
}
