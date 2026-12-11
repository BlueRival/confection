import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './export-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './export-button.samples.ts';

const TAGS = ['bx-export-button'];

describe('export-button', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-export-button with its defaults', async () => {
    const host = await mount('<bx-export-button></bx-export-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('names every format by what the file is, never by a product', async () => {
    const host = await mount('<bx-export-button open></bx-export-button>');
    const names = [...(host.shadowRoot?.querySelectorAll('[role="menuitem"]') ?? [])].map((one) => one.textContent?.trim());
    expect(names).toEqual(['CSV (.csv)', 'Spreadsheet (.xlsx)', 'PDF (.pdf)']);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
