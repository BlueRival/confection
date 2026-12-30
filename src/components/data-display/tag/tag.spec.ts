import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import './tag.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './tag.samples.ts';

const look = async (settings: Record<string, string | boolean>): Promise<string> => {
  const host = await mountElement('cf-tag', { label: 'Beta', ...settings });
  return inside(host, '[part="base"]').className;
};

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

  it('takes its color from the tone, is filled with solid, and stays neutral for a tone that it does not know', async () => {
    expect(await look({ tone: 'brand', solid: true })).toBe('cf-tag cf-tag--brand cf-tag--solid');
    expect(await look({ tone: 'odd', mark: 'odd' })).toBe('cf-tag');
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

describe('the mark of a tag', () => {
  it.each([
    ['none', 0, []],
    ['tone', 1, []],
    ['increase', 1, ['Increase']],
    ['decrease', 1, ['Decrease']],
    ['unchanged', 1, ['No change']],
  ])('draws the shape for %s, and says a direction to a screen reader', async (mark, shapes, words) => {
    const host = await mountElement('cf-tag', { label: '12.4%', mark });
    expect([allInside(host, '[part="mark"]').length, textsOf(host, '[part="hidden-text"]')]).toEqual([shapes, words]);
  });
});

describe('a tag with a count', () => {
  it('shows a count up to the highest number, and 0 too', async () => {
    const host = await mountElement('cf-tag', { count: 99, label: 'New' });
    expect([textsOf(host, '[part="base"]'), allInside(host, '[part="hidden-text"]').length]).toEqual([['99'], 0]);
    Reflect.set(host, 'count', 0);
    await rendered();
    expect(textsOf(host, '[part="base"]')).toEqual(['0']);
  });

  it('cuts a higher count, and gives a screen reader the whole one with what it counts', async () => {
    const host = await mountElement('cf-tag', { count: 1204 });
    expect([textsOf(host, '[aria-hidden]'), textsOf(host, '[part="hidden-text"]')]).toEqual([['99+'], ['1,204']]);
    Reflect.set(host, 'counts', 'open findings');
    await rendered();
    expect(textsOf(host, '[part="hidden-text"]')).toEqual(['1,204 open findings']);
  });

  it('shows the word when the count is no number', async () => {
    const host = await mountElement('cf-tag', { count: Number.NaN, label: 'New' });
    expect([textsOf(host, '[part="base"]'), inside(host, '[part="base"]').className]).toEqual([['New'], 'cf-tag']);
  });
});

// The first sample has no count.
checkContract(import.meta.dirname, samples, { settings: ['counts', 'max'] });
