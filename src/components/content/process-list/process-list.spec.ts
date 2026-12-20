import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './process-list-step.tsx';
import './process-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './process-list.samples.ts';

describe('process-list', () => {
  it('renders cf-process-list with its defaults', async () => {
    const host = await mount('<cf-process-list></cf-process-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('draws the steps of the list and then those between the tags, and a detail only for a step that has one', async () => {
    const host = await mountElement(
      'cf-process-list',
      { steps: [{ heading: 'Apply', detail: 'Online or by post.' }, { heading: 'Wait' }], headingLevel: 2 },
      '<cf-process-list-step heading="Reply">By <b>letter</b>.</cf-process-list-step><cf-process-list-step heading="Done"></cf-process-list-step>',
    );
    expect(textsOf(host, 'h2[part="title"]')).toEqual(['Apply', 'Wait', 'Reply', 'Done']);
    const details = allInside(host, '[part="step"]').map((step) => step.querySelector('[part="detail"]'));
    expect(details.map((detail) => detail?.textContent ?? null)).toEqual(['Online or by post.', null, '', null]);
    expect(details[2]?.querySelector('slot')?.name).toBe(host.firstElementChild?.slot);
  });

  it('marks the current step for a screen reader in its place and in its words', async () => {
    const host = await mountElement('cf-process-list', { steps: [{ heading: 'Apply' }, { heading: 'Wait' }], current: 2 });
    expect(allInside(host, '[part="step"]').map((step) => step.getAttribute('aria-current'))).toEqual([null, 'step']);
    expect(textsOf(host, '[part="title"]')).toEqual(['Apply', 'Wait (current step)']);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
