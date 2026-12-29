// The brand file as text, which the visitor can edit. Everything that the steps do not ask for is set here.
import { readBrand, textOf } from '../brand-file.ts';
import type { Brand } from '../brand-file.ts';
import { heldBy, make, setAll } from './dom.ts';

export interface FileView {
  readonly element: HTMLElement;
  readonly show: (brand: Brand) => void;
}

/** The text of the brand file. A text that is a brand file replaces the brand of the builder. */
export function makeFileView(replace: (brand: Brand) => void): FileView {
  const hint = 'Every setting of a brand can be written here. The steps on the left ask only for the most common ones.';
  const field = make('cf-textarea', { label: 'Brand file', hint, rows: 22, spellcheck: 'false', autocomplete: 'off', className: 'builder__file' });
  let typed: string | undefined;
  field.addEventListener('input', () => {
    typed = heldBy(field).value;
    const read = readBrand(typed);
    setAll(field, { error: 'problem' in read ? read.problem : '' });
    if ('brand' in read) {
      replace(read.brand);
    }
  });
  field.addEventListener('change', () => {
    typed = undefined;
  });
  return {
    element: make('div', { className: 'builder__file-view' }, field),
    show: (brand) => {
      // The text that the visitor is typing stays as they typed it.
      if (typed === undefined) {
        setAll(field, { value: textOf(brand), error: '' });
      }
    },
  };
}
