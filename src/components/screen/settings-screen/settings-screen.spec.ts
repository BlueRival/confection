import { afterEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import './settings-actions.tsx';
import './settings-row.tsx';
import './settings-screen.tsx';
import './settings-section.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './settings-screen.samples.ts';

describe('settings-screen', () => {
  it('renders cf-settings-screen with its defaults', async () => {
    const host = await mount('<cf-settings-screen></cf-settings-screen>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const SECTIONS =
  '<cf-settings-section name="alerts" heading="Alerts" icon="bell"></cf-settings-section><cf-settings-section name="danger" heading="Danger zone" icon="nope" heading-level="3" irreversible></cf-settings-section>';
const screen = (settings: Record<string, SettingValue> = {}): Promise<HTMLElement> => mountElement('cf-settings-screen', settings, SECTIONS);
const linksSchema = z.array(z.object({ label: z.string(), href: z.string(), icon: z.string(), current: z.boolean() }));
const linksOf = (host: HTMLElement): z.infer<typeof linksSchema> => linksSchema.parse(Reflect.get(inside(host, 'cf-side-navigation'), 'items'));

describe('settings-screen behavior', () => {
  const scrolled: Element[] = [];
  const original = Reflect.get(Element.prototype, 'scrollIntoView');
  const stubScroll = (): void => {
    Reflect.set(Element.prototype, 'scrollIntoView', function scroll(this: Element) {
      scrolled.push(this);
    });
  };
  afterEach(() => {
    scrolled.length = 0;
    Reflect.set(Element.prototype, 'scrollIntoView', original);
    vi.restoreAllMocks();
  });

  it('adds one navigation link for each section, with its heading, address, and icon, and marks the current one', async () => {
    const host = await screen({ group: 'danger', navLabel: 'Project settings' });
    expect(linksOf(host)).toEqual([
      { label: 'Alerts', href: '#alerts', icon: 'bell', current: false },
      { label: 'Danger zone', href: '#danger', icon: 'info', current: true },
    ]);
    expect(Reflect.get(inside(host, 'cf-side-navigation'), 'label')).toBe('Project settings');
  });

  it('goes to a section by method: sets the group, tells the page, scrolls to the section, and moves focus to its heading', async () => {
    stubScroll();
    const host = await screen();
    const changes = heard(host, 'cf-group-change');
    const focused = vi.fn();
    const target = present(host.querySelectorAll('cf-settings-section')[1]);
    Reflect.set(target, 'focusHeading', focused);
    await Reflect.get(host, 'goTo').call(host, 'danger');
    await rendered();
    expect([host.getAttribute('group'), changes, scrolled, focused.mock.calls.length]).toEqual(['danger', [{ group: 'danger' }], [target], 1]);
    await Reflect.get(host, 'goTo').call(host, 'missing');
    await rendered();
    expect([host.getAttribute('group'), changes.length, scrolled.length, focused.mock.calls.length]).toEqual(['missing', 2, 1, 1]);
  });

  it('follows a link of the navigation without leaving the page', async () => {
    stubScroll();
    const host = await screen();
    const changes = heard(host, 'cf-group-change');
    const link = document.createElement('a');
    link.setAttribute('href', '#alerts');
    inside(host, '.cf-settings-screen__nav').append(link);
    const event = await click(link);
    expect([event.defaultPrevented, changes, host.getAttribute('group')]).toEqual([true, [{ group: 'alerts' }], 'alerts']);
    const other = await click(inside(host, '.cf-settings-screen__nav'));
    expect([other.defaultPrevented, changes.length]).toEqual([false, 1]);
  });

  it('moves focus to the heading of a section', async () => {
    const host = await mountElement('cf-settings-section', { heading: 'Alerts', description: 'What it does', headingLevel: 3 });
    const title = inside(host, '[part="title"]');
    expect([title.localName, textsOf(host, '[part="description"]')]).toEqual(['h3', ['What it does']]);
    await Reflect.get(host, 'focusHeading').call(host);
    expect(host.shadowRoot?.activeElement).toBe(title);
  });

  it('marks an irreversible section, and shows the status of a section or an actions row with the check mark only when saved', async () => {
    const danger = await mountElement('cf-settings-section', { heading: 'Danger', irreversible: true, status: 'Saved.', saved: true });
    expect(inside(danger, '[part="base"]').classList.contains('cf-settings-screen__section--irreversible')).toBe(true);
    expect([
      textsOf(danger, '[part="status"]'),
      allInside(danger, '[part="status"] svg, [part="status"] cf-icon, [part="status"] .cf-settings-screen__status-icon').length > 0,
    ]).toEqual([['Saved.'], true]);
    const plain = await mountElement('cf-settings-section', { heading: 'Plain', status: 'Unsaved changes' });
    expect(inside(plain, '[part="base"]').classList.contains('cf-settings-screen__section--irreversible')).toBe(false);
    expect(allInside(plain, '.cf-settings-screen__status-icon')).toEqual([]);
    const actions = await mountElement('cf-settings-actions', { status: 'Unsaved changes' });
    expect([textsOf(actions, '[part="status"]'), allInside(actions, '.cf-settings-screen__status-icon')]).toEqual([['Unsaved changes'], []]);
    const row = await mountElement('cf-settings-row', { heading: 'Archive', description: 'Hides it' });
    expect(textsOf(row, '[part="title"], [part="description"]')).toEqual(['Archive', 'Hides it']);
    expect(allInside(await mountElement('cf-settings-row', { heading: 'Archive' }), '[part="description"]')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['group'],
  classes: [
    'cf-settings-screen__description',
    'cf-settings-screen__footer',
    'cf-settings-screen__group',
    'cf-settings-screen__heading',
    'cf-settings-screen__row',
    'cf-settings-screen__row-text',
    'cf-settings-screen__row-title',
    'cf-settings-screen__section',
    'cf-settings-screen__section--irreversible',
    'cf-settings-screen__section-header',
    'cf-settings-screen__status',
    'cf-settings-screen__status--block',
    'cf-settings-screen__status--saved',
    'cf-settings-screen__status-icon',
  ],
});
