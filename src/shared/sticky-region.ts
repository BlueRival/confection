// A menu that stays in view while the page moves keeps below a header that does the same: a band with `cf-band--sticky`. No style can ask for the height of
// another element, so this measures the header and gives the height to the page as `--_header-size`, which the styles of the menu and of the band read.
import { resizeObserver } from './observers';

const HEADER = '.cf-band--sticky';

export class StickyRegion {
  private header: HTMLElement | null = null;
  // The page is observed too: it changes its size when a header comes or goes, and when the window becomes too narrow for a header that stays.
  private readonly sizes = resizeObserver(() => this.measure());

  /** Watches the header for a menu that stays in view, and stops for one that does not. */
  watch(isSticky: boolean): void {
    this.stop();
    if (isSticky) {
      this.sizes.observe(document.documentElement);
    }
  }

  stop(): void {
    this.sizes.disconnect();
    this.header = null;
  }

  private measure(): void {
    const header = document.querySelector<HTMLElement>(HEADER);
    if (header && header !== this.header) {
      this.sizes.observe(header);
    }
    this.header = header;
    const size = header && getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
    document.documentElement.style.setProperty('--_header-size', `${size}px`);
  }
}
