// Tells whether a box has more content than room across the page, so it is a stop of the Tab key only while it scrolls.
import { resizeObserver } from './observers';

/** The attributes of a box that can scroll. */
export interface ScrollBox {
  readonly role: string | undefined;
  readonly 'aria-label': string | undefined;
  readonly tabindex: 0 | undefined;
}

/**
 * The attributes of a box that can scroll. While it scrolls it is a stop of the Tab key, although it is no control: without that, a person who works with
 * the keyboard alone could not see what is cut off (WCAG 2.1.1).
 */
export const scrollBox = (role: 'group' | 'region' | undefined, label: string, scrolls: boolean): ScrollBox => ({
  role,
  'aria-label': label || undefined,
  tabindex: scrolls ? 0 : undefined,
});

export class ScrollWatch {
  private readonly boxOf: () => HTMLElement | undefined;
  private readonly changed: (scrolls: boolean) => void;
  private readonly size = resizeObserver(() => this.measure());

  constructor(boxOf: () => HTMLElement | undefined, changed: (scrolls: boolean) => void) {
    this.boxOf = boxOf;
    this.changed = changed;
  }

  /** Starts to watch. The box is there after the first render. */
  connect(): void {
    const box = this.boxOf();
    if (box) {
      this.size.observe(box);
    }
  }

  disconnect(): void {
    this.size.disconnect();
  }

  measure(): void {
    const box = this.boxOf();
    this.changed(box !== undefined && box.scrollWidth > box.clientWidth);
  }
}
