// Tells when an element moves on the page or changes its size. The browser has no event for a move, so an IntersectionObserver looks at exactly the place of the
// element: as soon as the element is not fully in that place any more, it has moved, and the place is taken anew.
import { intersectionObserver, resizeObserver } from './observers';

/** The margins that make the area an observer looks at as large as the box, and no larger. */
const marginsOf = ({ top, right, bottom, left }: DOMRect): string => {
  const { clientWidth, clientHeight } = document.documentElement;
  return [-top, right - clientWidth, bottom - clientHeight, -left].map((edge) => `${Math.floor(edge)}px`).join(' ');
};

/** How long an element out of sight waits for the next look, in ms. */
const PAUSE = 1000;
/** The smallest part of an element that counts, for one that is out of sight. */
const NEARLY_NOTHING = 1e-7;

class MoveWatch {
  private readonly element: Element;
  private readonly moved: () => void;
  private readonly size = resizeObserver(() => {
    this.moved();
    this.look(1);
  });
  private place: Pick<IntersectionObserver, 'disconnect'> | undefined;
  private timer: ReturnType<typeof setTimeout> | undefined;
  // The part of the element that is in its place and in sight while nothing moves, and whether the observer has found it so.
  private part = 1;
  private isSettled = false;

  constructor(element: Element, moved: () => void) {
    this.element = element;
    this.moved = moved;
    this.size.observe(element);
    this.look(1);
  }

  stop(): void {
    this.size.disconnect();
    this.stopPlace();
  }

  private stopPlace(): void {
    clearTimeout(this.timer);
    this.place?.disconnect();
  }

  private look(part: number): void {
    this.stopPlace();
    const box = this.element.getBoundingClientRect();
    if (!box.width || !box.height) {
      return;
    }
    this.part = part;
    this.isSettled = false;
    const place = intersectionObserver(this.seen, { rootMargin: marginsOf(box), threshold: part });
    place.observe(this.element);
    this.place = place;
  }

  private readonly seen: IntersectionObserverCallback = ([entry]) => {
    const part = entry?.intersectionRatio ?? 0;
    if (part === this.part) {
      this.isSettled = true;
    } else if (this.isSettled) {
      this.moved();
      this.look(1);
    } else if (part > 0) {
      // A part of the element is out of sight. The part in sight is the measure from now on.
      this.look(part);
    } else {
      this.timer = setTimeout(() => this.look(NEARLY_NOTHING), PAUSE);
    }
  };
}

/** Calls back when the element moves or changes its size, until the call that this gives is made. */
export function watchMoves(element: Element, moved: () => void): () => void {
  const watch = new MoveWatch(element, moved);
  return () => watch.stop();
}
