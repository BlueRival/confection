/** The settings of a toast made by `showToast`. `duration` is in milliseconds; 0 keeps the toast until the user closes it. */
export interface ToastOptions {
  message?: string;
  variant?: string;
  actionLabel?: string;
  onAction?: (event: MouseEvent) => void;
  duration?: number;
}

/** The part of a `bx-toast` that `showToast` uses. */
export interface ToastApi {
  readonly leaving: boolean;
  dismiss(reason?: string): Promise<void>;
}
