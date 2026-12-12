import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './pagination.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './pagination.samples.ts';

describe('pagination', () => {
  it('renders bx-pagination with its defaults', async () => {
    const host = await mount('<bx-pagination></bx-pagination>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['current', 'noun', 'pageSize', 'pageSizeOptions', 'pages', 'totalItems'],
});
