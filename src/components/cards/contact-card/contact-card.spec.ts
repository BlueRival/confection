import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './contact-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './contact-card.samples.ts';

describe('contact-card', () => {
  it('renders cf-contact-card with its defaults', async () => {
    const host = await mount('<cf-contact-card></cf-contact-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
