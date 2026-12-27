import { expect, it } from 'vitest';
import { faultsOfFontFamily } from '../../../../spec-support/font-family.ts';

it('archivo-narrow has every font file that it lists, no other, and its license', () => {
  expect(faultsOfFontFamily(import.meta.dirname)).toEqual([]);
});
