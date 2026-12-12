import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './inline-message.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './inline-message.samples.ts';

describe('inline-message', () => {
  it('renders bx-inline-message with its defaults', async () => {
    const host = await mount('<bx-inline-message></bx-inline-message>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['actionHref', 'live', 'variant'],
  classes: ['bx-inline-message--warning'],
});
