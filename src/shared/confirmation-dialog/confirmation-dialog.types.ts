import type { ConfirmationVariant } from '../setting-types';

// The settings of a confirmation dialog that `confirmDialog` opens.
export interface ConfirmationOptions {
  heading?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ConfirmationVariant;
  requireText?: string;
}
