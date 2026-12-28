// The work of a visitor, kept while the browser tab is open, so that a reload does not lose it.
import { z } from 'zod';
import { readBrand, textOf } from './brand-file.ts';
import type { Brand } from './brand-file.ts';

const KEY = 'confection-brand-builder';
const draftSchema = z.object({ start: z.string(), text: z.string() });

/** The brand file as the visitor left it, when they started from the same theme. */
export function draftOf(store: Storage, start: string): Brand | undefined {
  try {
    const draft = draftSchema.parse(JSON.parse(store.getItem(KEY) ?? ''));
    const read = readBrand(draft.text);
    return draft.start === start && 'brand' in read ? read.brand : undefined;
  } catch {
    // No draft, or a browser that keeps nothing.
    return undefined;
  }
}

export function keepDraft(store: Storage, start: string, brand: Brand): void {
  try {
    store.setItem(KEY, JSON.stringify({ start, text: textOf(brand) }));
  } catch {
    // A browser that keeps nothing: the builder works all the same.
  }
}
