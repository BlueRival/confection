import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './unordered-list.tsx';
import { samples } from './unordered-list.samples.ts';

const base = (host?: Element): HTMLElement => {
  const list = host?.shadowRoot?.querySelector('ul');
  if (!list) {
    throw new Error('the list is not drawn');
  }
  return list;
};
const marker = (host: Element | undefined, name: string): string => base(host).style.getPropertyValue(`--_list-${name}`);

describe('unordered-list', () => {
  it('has no markers of its own by default', async () => {
    const host = await mount('<cf-unordered-list><li>One</li></cf-unordered-list>');
    expect(base(host).getAttribute('style') ?? '').toBe('');
  });

  it('takes a character, a style of number and an icon, one for each level', async () => {
    const host = await mount('<cf-unordered-list markers="-  A check"></cf-unordered-list>');
    expect(marker(host, 'bullet-1')).toBe('"-\u00A0\u00A0"');
    expect(marker(host, 'number-2')).toBe('upper-alpha');
    expect(marker(host, 'bullet-3')).toBe('""');
    expect(decodeURIComponent(marker(host, 'icon-3'))).toContain('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
  });

  it('keeps a character that ends a text in the text', async () => {
    const host = await mount(`<cf-unordered-list markers='"'></cf-unordered-list>`);
    expect(marker(host, 'bullet-1')).toBe('"\\"\u00A0\u00A0"');
  });

  it('turns an arrow in a language written right to left, and no other icon', async () => {
    const host = await mount('<cf-unordered-list style="direction: rtl" markers="arrow-right check"></cf-unordered-list>');
    expect(decodeURIComponent(marker(host, 'icon-1'))).toContain('matrix(-1 0 0 1 24 0)');
    expect(decodeURIComponent(marker(host, 'icon-2'))).not.toContain('matrix');
  });

  it('draws an icon with the lines and the corners of the brand', async () => {
    const brand = '--cf-icon-stroke-width: 3; --cf-icon-corner-radius: 5';
    const host = await mount(`<cf-unordered-list style="${brand}" markers="copy"></cf-unordered-list>`);
    const drawing = decodeURIComponent(marker(host, 'icon-1'));
    expect(drawing).toContain('stroke-width="3"');
    expect(drawing).toContain('rx:5');
    expect(drawing).not.toContain('var(');
  });

  it('gives the markers of a list inside others to its own level', async () => {
    const host = await mount(
      '<cf-unordered-list><li><cf-unordered-list nested><li><cf-unordered-list nested markers="+"></cf-unordered-list></li></cf-unordered-list></li></cf-unordered-list>',
    );
    const [second, third] = host.querySelectorAll('cf-unordered-list');
    expect(base(second).classList.contains('cf-unordered-list--deep')).toBe(false);
    expect(base(third).classList.contains('cf-unordered-list--deep')).toBe(true);
    expect(marker(third, 'bullet-3')).toBe('"+\u00A0\u00A0"');
  });
});

checkContract(import.meta.dirname, samples, { classes: ['cf-unordered-list--deep'] });
