import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import './settings-actions.tsx';
import './settings-row.tsx';
import './settings-screen.tsx';
import './settings-section.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './settings-screen.samples.ts';

describe('settings-screen', () => {
  it('renders bx-settings-screen with its defaults', async () => {
    const host = await mount('<bx-settings-screen></bx-settings-screen>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const SECTIONS = '<bx-settings-section name="alerts" heading="Alerts" icon="bell"></bx-settings-section><bx-settings-section name="danger" heading="Danger zone" icon="nope" heading-level="3" irreversible></bx-settings-section>';
const screen = (settings: Record<string, unknown> = {}): Promise<HTMLElement> => mountElement('bx-settings-screen', settings, SECTIONS);
const linksOf = (host: HTMLElement): Array<Record<string, unknown>> => {
  const items: unknown = Reflect.get(inside(host, 'bx-side-navigation'), 'items');
  return Array.isArray(items) ? items.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null) : [];
};

describe('settings-screen behavior', () => {
  const scrolled: Element[] = [];
  const original = Reflect.get(Element.prototype, 'scrollIntoView');
  const stubScroll = (): void => {
    Reflect.set(Element.prototype, 'scrollIntoView', function scroll(this: Element) { scrolled.push(this); });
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
    expect(Reflect.get(inside(host, 'bx-side-navigation'), 'label')).toBe('Project settings');
  });

  it('goes to a section by method: sets the group, tells the page, scrolls to the section, and moves focus to its heading', async () => {
    stubScroll();
    const host = await screen();
    const changes = heard(host, 'bx-group-change');
    const focused = vi.fn();
    const target = host.querySelectorAll('bx-settings-section')[1]!;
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
    const changes = heard(host, 'bx-group-change');
    const link = document.createElement('a');
    link.setAttribute('href', '#alerts');
    inside(host, '.bx-settings-screen__nav').append(link);
    const event = await click(link);
    expect([event.defaultPrevented, changes, host.getAttribute('group')]).toEqual([true, [{ group: 'alerts' }], 'alerts']);
    const other = await click(inside(host, '.bx-settings-screen__nav'));
    expect([other.defaultPrevented, changes.length]).toEqual([false, 1]);
  });

  it('moves focus to the heading of a section', async () => {
    const host = await mountElement('bx-settings-section', { heading: 'Alerts', description: 'What it does', headingLevel: 3 });
    const title = inside(host, '[part="title"]');
    expect([title.localName, textsOf(host, '[part="description"]')]).toEqual(['h3', ['What it does']]);
    await Reflect.get(host, 'focusHeading').call(host);
    expect(host.shadowRoot?.activeElement).toBe(title);
  });

  it('marks an irreversible section, and shows the status of a section or an actions row with the check mark only when saved', async () => {
    const danger = await mountElement('bx-settings-section', { heading: 'Danger', irreversible: true, status: 'Saved.', saved: true });
    expect(inside(danger, '[part="base"]').classList.contains('bx-settings-screen__section--irreversible')).toBe(true);
    expect([textsOf(danger, '[part="status"]'), allInside(danger, '[part="status"] svg, [part="status"] bx-icon, [part="status"] .bx-settings-screen__status-icon').length > 0]).toEqual([['Saved.'], true]);
    const plain = await mountElement('bx-settings-section', { heading: 'Plain', status: 'Unsaved changes' });
    expect(inside(plain, '[part="base"]').classList.contains('bx-settings-screen__section--irreversible')).toBe(false);
    expect(allInside(plain, '.bx-settings-screen__status-icon')).toEqual([]);
    const actions = await mountElement('bx-settings-actions', { status: 'Unsaved changes' });
    expect([textsOf(actions, '[part="status"]'), allInside(actions, '.bx-settings-screen__status-icon')]).toEqual([['Unsaved changes'], []]);
    const row = await mountElement('bx-settings-row', { heading: 'Archive', description: 'Hides it' });
    expect(textsOf(row, '[part="title"], [part="description"]')).toEqual(['Archive', 'Hides it']);
    expect(allInside(await mountElement('bx-settings-row', { heading: 'Archive' }), '[part="description"]')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['group'],
  classes: [
    'bx-settings-screen__description', 'bx-settings-screen__footer', 'bx-settings-screen__group', 'bx-settings-screen__heading',
    'bx-settings-screen__row', 'bx-settings-screen__row-text', 'bx-settings-screen__row-title', 'bx-settings-screen__section',
    'bx-settings-screen__section--irreversible', 'bx-settings-screen__section-header', 'bx-settings-screen__status',
    'bx-settings-screen__status--block', 'bx-settings-screen__status--saved', 'bx-settings-screen__status-icon',
  ],
});
