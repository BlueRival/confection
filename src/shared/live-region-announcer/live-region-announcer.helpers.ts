// Announces a message from any code, without a reference to the announcer. The first call places the announcer on the page.
import type { Politeness } from './live-region-announcer.types';
import type { Printable } from '../printable';

const TAG = 'cf-live-region-announcer';

interface Announcer extends HTMLElement {
  announce(message: string, politeness?: string): Promise<void>;
}

const isAnnouncer = (element: Element | null): element is Announcer =>
  element !== null && 'announce' in element && typeof element.announce === 'function';

// Finds the page's announcer, or places a new one at the end of the body. The tag is written out in createElement because
// the compiler reads it there to define the announcer with every component that announces.
function announcerOfPage(): Element {
  const found = document.querySelector(TAG);
  if (found) {
    return found;
  }
  const created = document.createElement('cf-live-region-announcer');
  document.body.append(created);
  return created;
}

/** Finds the page's announcer, or places a new one at the end of the body, and queues the message on it. */
export function announce(message: Printable, options: { politeness?: Politeness } = {}): void {
  const text = String(message ?? '').trim();
  if (!text) {
    return;
  }
  const announcer = announcerOfPage();
  if (isAnnouncer(announcer)) {
    void announcer.announce(text, options.politeness ?? 'polite');
  }
}
