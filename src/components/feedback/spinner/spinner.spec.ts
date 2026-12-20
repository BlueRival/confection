import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import './spinner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './spinner.samples.ts';

describe('spinner', () => {
  it('renders cf-spinner with its defaults', async () => {
    const host = await mount('<cf-spinner></cf-spinner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('names what is loading in the language of the page, unless its label is set', async () => {
    defineLanguage('es', { loading: 'Cargando' });
    const label = (host: Element): string | undefined => host.shadowRoot?.querySelector('[part="label"]')?.textContent ?? undefined;
    const english = await mount('<cf-spinner></cf-spinner>');
    expect(label(english)).toBe('Loading');
    const spanish = await mount('<div lang="es"><cf-spinner></cf-spinner><cf-spinner label="Subiendo"></cf-spinner></div>');
    expect([...spanish.children].map(label)).toEqual(['Cargando', 'Subiendo']);
    spanish.setAttribute('lang', 'en');
    // The change of lang is seen in a microtask, which asks for the render; the render queue then runs in order.
    await Promise.resolve();
    await rendered();
    expect(label(present(spanish.children[0]))).toBe('Loading');
  });
});

checkContract(import.meta.dirname, samples);
