/** The keys that were held during a press of the mouse or of a key. */
export interface HeldKeys {
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly shiftKey: boolean;
}

/** A key that went down or came up. */
export interface KeyDetail extends HeldKeys {
  /** The name of the key, such as `a`, `Enter` or `ArrowDown`. */
  readonly key: string;
  /** The place of the key on the keyboard, such as `KeyA`, which is the same in every language. */
  readonly code: string;
  /** Whether the key is held and this is a repeat. */
  readonly repeat: boolean;
}
