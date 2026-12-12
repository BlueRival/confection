import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './list-and-detail-item.tsx';
import './list-and-detail.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './list-and-detail.samples.ts';

describe('list-and-detail', () => {
  it('renders bx-list-and-detail with its defaults', async () => {
    const host = await mount('<bx-list-and-detail></bx-list-and-detail>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['emptyText'],
});
