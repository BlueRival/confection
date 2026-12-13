import type { ToastVariant } from '../../../shared/setting-types';

/**
 * The settings of a toast made by `showToast`. `duration` is in milliseconds; 0 keeps the toast until the user closes it.
 * `onAction` runs when the user presses the action button.
 */
export interface ToastOptions {
  message?: string;
  variant?: ToastVariant;
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
}

/** The part of a `cf-toast` that `showToast` uses. */
export interface ToastApi {
  readonly leaving: boolean;
  dismiss(reason?: string): Promise<void>;
}
