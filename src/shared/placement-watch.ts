// Keeps an open menu where it belongs. Its place is measured from the sizes of the trigger and the menu, and these change after the first measure: a font
// arrives, the items arrive, or the window changes.
import { resizeObserver } from './observers';

/** What a component does with the watch: start it when the menu opens, and stop it when the menu closes or leaves the page. */
export interface PlacementWatch {
  readonly start: (parts: readonly Element[]) => void;
  readonly stop: () => void;
}

/** A watch that calls `place` each time one of the parts or the window changes size. */
export function placementWatch(place: () => void): PlacementWatch {
  const sizes = resizeObserver(place);
  const stop = (): void => {
    sizes.disconnect();
    window.removeEventListener('resize', place);
  };
  const start = (parts: readonly Element[]): void => {
    stop();
    for (const part of parts) {
      sizes.observe(part);
    }
    window.addEventListener('resize', place);
  };
  return { start, stop };
}
