import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './list-and-detail-item.tsx';
import './list-and-detail.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './list-and-detail.samples.ts';

interface LayoutHost extends HTMLElement {
  selected: string;
  view: string;
}

const ITEMS =
  '<cf-list-and-detail-item value="a" heading="Alpha" meta="First"></cf-list-and-detail-item><cf-list-and-detail-item value="b" heading="Beta"></cf-list-and-detail-item><cf-list-and-detail-item value="c" heading="Gamma"></cf-list-and-detail-item>';

// The layout of three records, its listbox, and the options.
async function records(
  settings: Record<string, SettingValue> = {},
  html = ITEMS,
): Promise<{ host: LayoutHost; list: HTMLElement; options: () => HTMLElement[] }> {
  const host = await mountElement<LayoutHost>('cf-list-and-detail', { heading: 'Records', selected: 'a', ...settings }, html);
  return { host, list: inside(host, '[role="listbox"]'), options: () => allInside(host, '[role="option"]') };
}

describe('list-and-detail', () => {
  it('renders cf-list-and-detail with its defaults', async () => {
    const host = await mount('<cf-list-and-detail></cf-list-and-detail>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('list and detail behavior', () => {
  it('moves the selection with the arrow keys, Home and End, stops at the ends, and tells the page each change once', async () => {
    const { host, list } = await records();
    const picks = heard(host, 'cf-select');
    const steps: string[] = [];
    for (const key of ['ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'Home', 'End']) {
      const event = await press(list, key);
      steps.push(`${host.selected}${event.defaultPrevented ? '' : '!'}`);
    }
    expect(steps).toEqual(['a', 'b', 'c', 'c', 'a', 'c']);
    expect(picks).toEqual([{ value: 'b' }, { value: 'c' }, { value: 'a' }, { value: 'c' }]);
    expect((await press(list, 'x')).defaultPrevented).toBe(false);
    expect(picks).toHaveLength(4);
  });

  it('starts at the first record when none is selected, and moves the focus to the selected option', async () => {
    const { host, options } = await records({ selected: '' });
    expect(options().map((option) => option.tabIndex)).toEqual([0, -1, -1]);
    await press(inside(host, '[role="listbox"]'), 'ArrowUp');
    expect(host.selected).toBe('a');
    host.selected = '';
    await click(host);
    await press(inside(host, '[role="listbox"]'), 'ArrowDown');
    expect(host.selected).toBe('a');
    expect(host.shadowRoot?.activeElement).toBe(options()[0]);
    await press(inside(host, '[role="listbox"]'), 'End');
    expect([host.shadowRoot?.activeElement === options()[2], options().map((option) => option.tabIndex)]).toEqual([true, [-1, -1, 0]]);
  });

  it('chooses the record that is clicked, opens its detail view once, and keeps the choice when it is clicked again', async () => {
    const { host, options } = await records();
    const [picks, views] = [heard(host, 'cf-select'), heard(host, 'cf-view-change')];
    await click(present(options()[1]));
    expect([host.selected, host.view, picks, views]).toEqual(['b', 'detail', [{ value: 'b' }], [{ view: 'detail' }]]);
    await click(present(options()[1]));
    expect([picks.length, views.length]).toEqual([1, 1]);
  });

  it('moves the focus to the title of the detail only when the detail replaces the list', async () => {
    const { host, options } = await records();
    await click(present(options()[1]));
    expect(host.shadowRoot?.activeElement).not.toBe(inside(host, '#detail-title'));
    inside(host, '.cf-list-and-detail__list-pane').style.display = 'none';
    await click(present(options()[2]));
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '#detail-title'));
  });

  it('opens the detail view with Enter and Space on the selected record without choosing again', async () => {
    const { host, list } = await records();
    const [picks, views] = [heard(host, 'cf-select'), heard(host, 'cf-view-change')];
    expect((await press(list, 'Enter')).defaultPrevented).toBe(true);
    expect([host.view, picks, views]).toEqual(['detail', [], [{ view: 'detail' }]]);
    await press(list, ' ');
    expect(views).toHaveLength(1);
  });

  it('returns to the list with the back button and with Escape only when the list is hidden, and says so once', async () => {
    const { host, options } = await records({ view: 'detail' });
    const views = heard(host, 'cf-view-change');
    await press(inside(host, 'section'), 'Escape');
    expect([host.view, views.length]).toEqual(['detail', 0]);
    inside(host, '.cf-list-and-detail__list-pane').style.display = 'none';
    await press(inside(host, 'section'), 'Escape');
    expect([host.view, views]).toEqual(['list', [{ view: 'list' }]]);
    expect(host.shadowRoot?.activeElement).toBe(options()[0]);
    await click(present(options()[0]));
    await click(inside(host, '[part="back"]'));
    expect([host.view, views.length, host.shadowRoot?.activeElement === options()[0]]).toEqual(['list', 3, true]);
  });

  it('shows the heading, the count, the eyebrow, and the detail of the selected record, and names the layout', async () => {
    const { host, options } = await records({ summary: '3 records', detailEyebrow: 'Record', status: 'Saved' }, `${ITEMS}<p slot="actions">Act</p>`);
    expect(textsOf(host, 'h2')).toEqual(['Records', 'Alpha']);
    expect(textsOf(host, '[part="summary"], [part="eyebrow"], [role="status"]')).toEqual(['3 records', 'Record', 'Saved']);
    expect(inside(host, 'section').getAttribute('aria-label')).toBe('Records');
    expect(textsOf(host, '.cf-list-and-detail__item-meta')).toEqual(['First']);
    expect(options().map((option) => option.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);
    expect(host.shadowRoot?.querySelector('[part="actions"]')).not.toBeNull();
    host.selected = 'b';
    await click(host);
    expect(textsOf(host, 'h2')).toEqual(['Records', 'Beta']);
    expect(options().map((option) => option.getAttribute('aria-selected'))).toEqual(['false', 'true', 'false']);
  });

  it('shows the empty text when nothing matches the selection, and when there are no records', async () => {
    const { host } = await records({ selected: 'zzz', emptyText: 'Pick one.' });
    expect(textsOf(host, '[part="empty"]')).toEqual(['Pick one.']);
    expect(host.shadowRoot?.querySelector('[part="back"]')).toBeNull();
    const none = await records({ selected: '' }, '');
    expect([allInside(none.host, '[role="option"]').length, textsOf(none.host, '[part="empty"]')]).toEqual([
      0,
      ['Select an item to see its details.'],
    ]);
    await press(none.list, 'ArrowDown');
    expect(none.host.selected).toBe('');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['emptyText'],
});
