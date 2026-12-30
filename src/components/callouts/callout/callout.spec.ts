import { afterEach, describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './callout.tsx';
import { defineCallout } from './callout.helpers.ts';
import { samples } from './callout.samples.ts';

const TAG = 'cf-callout';
const baseOf = (host: Element) => inside(host, '[part="base"]');
const iconOf = (host: Element) => inside(host, '.cf-callout__icon').dataset['icon'];
const rendered = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('callout', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('lang');
  });

  it('is plain when the page asks for that: the line at the side only, with no icon and no fill', async () => {
    const plain = await mountElement(TAG, { plain: true, strong: true, variant: 'neutral' }, 'An aside.');
    expect([...baseOf(plain).classList]).toEqual(['cf-callout', 'cf-callout--neutral', 'cf-callout--plain']);
    expect(allInside(plain, '.cf-callout__icon')).toEqual([]);
    expect(allInside(await mountElement(TAG, {}, 'A note.'), '.cf-callout__icon')).toHaveLength(1);
  });

  it('lets a body of text flow as a sentence, and spaces the blocks of any other body', async () => {
    const text = await mount('<cf-callout>Read <a href="#guide">the guide</a> before Friday.</cf-callout>');
    const blocks = await mount('<cf-callout><p>Read the guide.</p> <p>Then ask.</p></cf-callout>');
    expect(inside(text, '[part="body"]').classList.contains('cf-callout__body--text')).toBe(true);
    expect(inside(blocks, '[part="body"]').classList.contains('cf-callout__body--text')).toBe(false);
  });

  it.each([
    ['info', 'info', ''],
    ['success', 'success', ''],
    ['warning', 'warning', ''],
    ['error', 'error', ''],
    ['neutral', 'info', ''],
    ['brand', 'info', ''],
    ['restricted', 'lock', 'Restricted'],
    ['insight', 'lightbulb', 'Key finding'],
    ['nobody-defined-this', 'info', ''],
    ['constructor', 'info', ''],
  ])('gives the type %s its icon and its title', async (variant, icon, title) => {
    const host = await mountElement(TAG, { variant }, 'Text');
    expect(iconOf(host)).toBe(icon);
    expect(textsOf(host, '[part="title"]')).toEqual(title ? [title] : []);
  });

  it('shows its own title, color and icon in place of those of the type, and no title for an empty text', async () => {
    const own = await mountElement(TAG, { variant: 'restricted', heading: 'Records', color: 'warning', icon: 'shield' }, 'Text');
    expect([textsOf(own, '[part="title"]'), iconOf(own), baseOf(own).className]).toEqual([['Records'], 'shield', 'cf-callout cf-callout--warning']);
    expect(allInside(await mountElement(TAG, { variant: 'restricted', heading: '' }, 'Text'), '[part="title"]')).toHaveLength(0);
  });

  it('takes a color of the chart palette, as a number or as the text of an attribute, and the color of the type for any other', async () => {
    const classes: string[] = [];
    for (const html of ['<cf-callout color="3"></cf-callout>', '<cf-callout variant="error" color="9"></cf-callout>']) {
      classes.push(baseOf(await mount(html)).className);
    }
    expect(classes).toEqual(['cf-callout cf-callout--palette', 'cf-callout cf-callout--error']);
    const host = await mountElement(TAG, { color: 3 });
    expect(baseOf(host).style.getPropertyValue('--_color')).toBe('var(--cf-color-dataviz-categorical-3)');
  });

  it('is a note on a page, and with live an alert for an error and a status for any other type', async () => {
    const roles: (string | null)[] = [];
    for (const settings of [{ variant: 'error' }, { variant: 'error', live: true }, { variant: 'success', live: true }]) {
      roles.push(baseOf(await mountElement(TAG, settings, 'Text')).getAttribute('role'));
    }
    expect(roles).toEqual(['note', 'alert', 'status']);
  });

  it('shows a type of the application by its name, also in a callout that was there before the type', async () => {
    const early = await mountElement(TAG, { variant: 'tip' }, 'Text');
    expect(iconOf(early)).toBe('info');
    defineCallout('tip', { color: 7, icon: 'star', heading: 'Tip', strong: true });
    await rendered();
    for (const host of [early, await mountElement(TAG, { variant: 'tip' }, 'Text')]) {
      expect([iconOf(host), textsOf(host, '[part="title"]'), baseOf(host).className]).toEqual([
        'star',
        ['Tip'],
        'cf-callout cf-callout--palette cf-callout--strong',
      ]);
    }
  });

  it('changes a part of a type that is there, and leaves the rest of it', async () => {
    defineCallout('brand', { icon: 'rocket' });
    const host = await mountElement(TAG, { variant: 'brand' }, 'Text');
    expect([iconOf(host), baseOf(host).className]).toEqual(['rocket', 'cf-callout cf-callout--brand']);
    defineCallout('brand', { icon: 'info' });
  });

  it('refuses a name that an attribute cannot be matched with, and a color it does not have', () => {
    expect(() => {
      defineCallout('My tip', {});
    }).toThrow('"My tip" is not a name for a type of callout');
    expect(() => {
      defineCallout('tip', JSON.parse('{ "color": "pink" }'));
    }).toThrow('"pink" is not a color of a callout');
  });
});

// The first sample is an error, so the color and the icon of an error change nothing in it.
checkContract(import.meta.dirname, samples, { settings: ['color', 'icon'] });
