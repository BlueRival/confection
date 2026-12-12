import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './card-collection.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './card-collection.samples.ts';

describe('card-collection', () => {
  it('renders bx-card-collection with its defaults', async () => {
    const host = await mount('<bx-card-collection></bx-card-collection>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['emptyMessage', 'nounSingular'],
});
