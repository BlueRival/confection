import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './inline-message.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside } from '../../../../spec-support/user.ts';
import { samples } from './inline-message.samples.ts';

// The classes of the message line, for some settings.
const classes = async (settings: Parameters<typeof mountElement>[1]): Promise<string[]> => [
  ...inside(await mountElement('cf-inline-message', settings, 'Enter a date.'), '[part="base"]').classList,
];

describe('inline-message', () => {
  it('renders cf-inline-message with its defaults', async () => {
    const host = await mount('<cf-inline-message></cf-inline-message>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('is plain when the page asks for that: a line in the color of its kind, as under a field', async () => {
    expect(await classes({ plain: true, variant: 'error' })).toEqual(['cf-inline-message', 'cf-inline-message--error', 'cf-inline-message--plain']);
    expect(await classes({ variant: 'error' })).toEqual(['cf-inline-message', 'cf-inline-message--error']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['actionHref'],
});
