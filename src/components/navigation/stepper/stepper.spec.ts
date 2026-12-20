import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './stepper-step.tsx';
import './stepper.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './stepper.samples.ts';

describe('stepper', () => {
  it('renders cf-stepper with its defaults', async () => {
    const host = await mount('<cf-stepper></cf-stepper>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('stepper behavior', () => {
  const steps = [
    { label: 'One', href: '#1' },
    { label: 'Two', href: '#2' },
    { label: 'Three', href: '#3' },
    { label: 'Four', href: '#4' },
  ];

  it('gives each step its state, marks only the current step for a screen reader, and links done and error steps', async () => {
    const host = await mountElement('cf-stepper', { steps, current: 3, errorStep: 2 });
    const states = allInside(host, '[part="step"]').map((step) => [step.className.replace(/.*--/, ''), step.getAttribute('aria-current')]);
    expect(states).toEqual([
      ['done', null],
      ['error', null],
      ['current', 'step'],
      ['upcoming', null],
    ]);
    expect(allInside(host, '[part="link"]').map((link) => link.getAttribute('href'))).toEqual(['#1', '#2']);
  });

  it('leaves out the links with noLinks, and reads the child tags and draws again when one changes', async () => {
    const host = await mountElement(
      'cf-stepper',
      { current: 2, noLinks: true },
      '<cf-stepper-step href="#a">A</cf-stepper-step><cf-stepper-step>B</cf-stepper-step>',
    );
    expect([textsOf(host, '[part="label"]'), host.shadowRoot?.querySelector('[part="link"]')]).toEqual([['A', 'B'], null]);
    Reflect.set(host, 'noLinks', false);
    await rendered();
    await rendered();
    expect(textsOf(host, '[part="link"]')).toEqual(['A']);
    host.querySelector('cf-stepper-step')?.setAttribute('href', '#z');
    await rendered();
    await rendered();
    expect(inside(host, '[part="link"]').getAttribute('href')).toBe('#z');
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
