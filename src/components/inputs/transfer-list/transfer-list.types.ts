/** One item that the user can move between the two lists. */
export interface TransferItem {
  value: string;
  label: string;
  /** Keeps the item in the list it is in. */
  disabled?: boolean;
}
