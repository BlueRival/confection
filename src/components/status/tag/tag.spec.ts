import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard } from '../../../../spec-support/user.ts';
import './tag.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './tag.samples.ts';

describe('tag', () => {
  it('renders cf-tag with its defaults', async () => {
    const host = await mount('<cf-tag></cf-tag>');
    expect(host.classList.contains('hydrated')).toBe(true);
    expect(allInside(host, 'button, a')).toEqual([]);
  });

  it.each([
    ['a button with clickable', { clickable: true }, 'BUTTON', null],
    ['a link with href', { href: '/teams/records', clickable: true }, 'A', '/teams/records'],
  ])('makes the label %s', async (_name, settings, element, href) => {
    const host = await mountElement('cf-tag', { label: 'Records team', ...settings });
    const [control, ...more] = allInside(host, 'button, a');
    expect([control?.tagName, control?.getAttribute('href'), control?.textContent, more.length]).toEqual([element, href, 'Records team', 0]);
  });

  it('is filled with solid, and outlined without it', async () => {
    const hosts = [await mountElement('cf-tag', { label: 'Beta', solid: true }), await mountElement('cf-tag', { label: 'Beta' })];
    expect(hosts.map((host) => allInside(host, '.cf-tag--solid').length)).toEqual([1, 0]);
  });

  it('asks the page to remove it, and its click is not a click of the tag', async () => {
    const host = await mountElement('cf-tag', { label: 'Records team', clickable: true, removable: true });
    const [removed, clicked] = [heard(host, 'cf-remove'), heard(host, 'click')];
    const [control, remove] = allInside(host, 'button');
    expect(remove?.getAttribute('aria-label')).toBe('Remove Records team');
    await click(present(remove));
    expect([removed, clicked.length]).toEqual([[{ label: 'Records team' }], 0]);
    await click(present(control));
    expect([removed.length, clicked.length]).toEqual([1, 1]);
  });
});

checkContract(import.meta.dirname, samples);
