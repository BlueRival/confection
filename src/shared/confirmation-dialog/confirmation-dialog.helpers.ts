// Opens a confirmation dialog from any code.
import type { ConfirmationOptions } from './confirmation-dialog.types';

// Opens a confirmation dialog on the page and resolves to true when the user confirms, false otherwise.
export function confirmDialog({ heading, message, confirmLabel, cancelLabel, variant, requireText }: ConfirmationOptions = {}): Promise<boolean> {
  return new Promise((resolve) => {
    const dialog = document.createElement('cf-confirmation-dialog');
    Object.assign(dialog, { heading, message });
    if (confirmLabel) {
      Object.assign(dialog, { confirmLabel });
    }
    if (cancelLabel) {
      Object.assign(dialog, { cancelLabel });
    }
    if (variant) {
      Object.assign(dialog, { variant });
    }
    if (requireText) {
      Object.assign(dialog, { requireText });
    }
    let confirmed = false;
    dialog.addEventListener('cf-confirm', () => {
      confirmed = true;
    });
    dialog.addEventListener('cf-close', () => {
      dialog.remove();
      resolve(confirmed);
    });
    document.body.append(dialog);
    const show: unknown = Reflect.get(dialog, 'show');
    if (typeof show === 'function') {
      void show.call(dialog);
    }
  });
}
