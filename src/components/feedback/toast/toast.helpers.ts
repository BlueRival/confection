// Shows a toast from any code. The first call places the toast region on the page.
import type { ToastApi, ToastOptions } from './toast.types';

const MAX_VISIBLE = 3;
const DEFAULT_DURATION = 6000;
// A new region waits this long before its first toast arrives. A live region must exist before its content arrives, or
// screen readers can miss the first toast.
const REGION_PRIME = 100;

// The regions that are still waiting, each with the promise that ends the wait.
const priming = new WeakMap<Element, Promise<void>>();

const isToast = (element: Element): element is HTMLElement & ToastApi =>
  'leaving' in element && typeof element.leaving === 'boolean' && 'dismiss' in element && typeof element.dismiss === 'function';

function regionOfPage(): Element {
  const found = document.querySelector('cf-toast-region');
  if (found) {
    return found;
  }
  const region = document.createElement('cf-toast-region');
  document.body.append(region);
  priming.set(
    region,
    new Promise<void>((ok) => {
      setTimeout(() => {
        priming.delete(region);
        ok();
      }, REGION_PRIME);
    }),
  );
  return region;
}

// Adds the toast to the region and dismisses the oldest visible ones beyond the limit.
function place(region: Element, toast: Element): void {
  region.append(toast);
  const visible = [...region.querySelectorAll('cf-toast')].filter(isToast).filter((t) => !t.leaving);
  visible.slice(0, Math.max(0, visible.length - MAX_VISIBLE)).forEach((t) => {
    void t.dismiss('limit');
  });
}

/**
 * Shows a toast in the shared region and returns the element. `duration` is in milliseconds; 0 keeps the toast until the
 * user closes it. An error toast never closes by itself. Toasts shown before the region is ready wait, so they arrive in
 * the order they were shown.
 */
export function showToast({ message, variant = 'info', actionLabel = '', onAction, duration = DEFAULT_DURATION }: ToastOptions = {}): HTMLElement &
  ToastApi {
  const toast = Object.assign(document.createElement('cf-toast'), { variant, actionLabel, duration });
  toast.textContent = message ?? '';
  if (onAction) {
    toast.addEventListener('cf-action', () => onAction());
  }
  if (!isToast(toast)) {
    throw new Error('cf-toast is not defined on this page');
  }
  const region = regionOfPage();
  const waiting = priming.get(region);
  if (waiting) {
    void waiting.then(() => place(region, toast));
  } else {
    place(region, toast);
  }
  return toast;
}
