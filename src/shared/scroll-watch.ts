// Tells whether a box has more content than room across the page, so it is a stop of the Tab key only while it scrolls.
import { resizeObserver } from './observers';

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
