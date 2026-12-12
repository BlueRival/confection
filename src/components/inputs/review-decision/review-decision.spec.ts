import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './review-decision.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './review-decision.samples.ts';

describe('review-decision', () => {
  it('renders bx-review-decision with its defaults', async () => {
    const host = await mount('<bx-review-decision></bx-review-decision>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['resultHeading', 'resultText'],
  classes: ['bx-review-decision__page', 'bx-review-decision__result--rejected'],
});
