import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './review-decision.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './review-decision.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';

describe('review-decision', () => {
  it('renders bx-review-decision with its defaults', async () => {
    const host = await mount('<bx-review-decision></bx-review-decision>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how a review decision shows a decision', () => {
  it('lists each check with its result, and shows the decision panel until a decision is recorded', async () => {
    const evidence = [{ name: 'Budget', result: 'Passed', detail: 'Active' }, { name: 'Network', result: 'Failed', detail: 'Public' }];
    const host = await mountElement('bx-review-decision', { evidence }, '<form slot="decision">form</form>');
    expect(textsOf(host, '[part="check"] .bx-status-pill')).toEqual(['Passed', 'Failed']);
    expect(allInside(host, '.bx-status-pill--error')).toHaveLength(1);
    expect([allInside(host, '[part="decision"]').length, allInside(host, '[part="result"]').length]).toEqual([1, 0]);
    Reflect.set(host, 'result', 'rejected');
    Reflect.set(host, 'resultHeading', 'Rejected');
    await rendered();
    expect([allInside(host, '[part="decision"]').length, textsOf(host, '[part="result"] .bx-status-pill')]).toEqual([0, ['Rejected']]);
  });

  it('moves the focus to the result heading when a decision is recorded, and not when it is there at load', async () => {
    const host = await mountElement('bx-review-decision', { result: 'approved', resultHeading: 'Approved' });
    expect(host.shadowRoot?.activeElement).toBeNull();
    Reflect.set(host, 'result', 'returned');
    await rendered();
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '[part="result-title"]'));
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['resultHeading', 'resultText'],
  classes: ['bx-review-decision__page', 'bx-review-decision__result--rejected'],
});
