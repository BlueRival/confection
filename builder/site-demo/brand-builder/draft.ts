// The work of a visitor, kept while the browser tab is open, so that a reload does not lose it.
import { z } from 'zod';
import { readBrand, textOf } from './brand-file.ts';
import type { Brand } from './brand-file.ts';

const KEY = 'confection-brand-builder';
const draftSchema = z.object({ start: z.string(), text: z.string(), began: z.string().optional() });

/** The work of a visitor: the brand file as it is, and the one that they started with, which says which colors they set. */
export interface Draft {
  readonly brand: Brand;
  readonly began: Brand;
}

/** The brand file as the visitor left it, when they started from the same theme. A draft that was kept without its start counts as the start. */
export function draftOf(store: Storage, start: string): Draft | undefined {
  try {
    const draft = draftSchema.parse(JSON.parse(store.getItem(KEY) ?? ''));
    const read = readBrand(draft.text);
    if (draft.start !== start || !('brand' in read)) {
      return undefined;
    }
    const began = readBrand(draft.began ?? draft.text);
    return { brand: read.brand, began: 'brand' in began ? began.brand : read.brand };
  } catch {
    // No draft, or a browser that keeps nothing.
    return undefined;
  }
}

export function keepDraft(store: Storage, start: string, { brand, began }: Draft): void {
  try {
    store.setItem(KEY, JSON.stringify({ start, text: textOf(brand), began: textOf(began) }));
  } catch {
    // A browser that keeps nothing: the builder works all the same.
  }
}
