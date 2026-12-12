import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './code-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './code-block.samples.ts';

describe('code-block', () => {
  it('renders bx-code-block with its defaults', async () => {
    const host = await mount('<bx-code-block></bx-code-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['more', 'toggle'],
  slots: [''],
  settings: ['maxLines'],
  classes: [
    'bx-code-block__more', 'bx-code-block__syntax--comment', 'bx-code-block__syntax--keyword', 'bx-code-block__syntax--number',
    'bx-code-block__syntax--property', 'bx-code-block__syntax--tag',
  ],
});
