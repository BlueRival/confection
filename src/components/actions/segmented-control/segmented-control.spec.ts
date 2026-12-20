import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './segmented-control-option.tsx';
import './segmented-control.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { allInside, click, heard, inside, press } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './segmented-control.samples.ts';

interface SegmentedHost extends HTMLElement {
  value: string;
  values: string[];
}

const OPTIONS =
  '<cf-segmented-control-option value="day">Day</cf-segmented-control-option><cf-segmented-control-option value="week">Week</cf-segmented-control-option><cf-segmented-control-option value="month" disabled>Month</cf-segmented-control-option>';

// The control of three periods, the last one off, and its segments.
async function period(settings: Record<string, SettingValue> = {}): Promise<{ host: SegmentedHost; segments: HTMLElement[] }> {
  const host = await mountElement<SegmentedHost>('cf-segmented-control', { label: 'Period', ...settings }, OPTIONS);
  await rendered();
  return { host, segments: allInside(host, '[role="radio"]') };
}

describe('segmented-control', () => {
  it('renders cf-segmented-control with its defaults', async () => {
    const host = await mount('<cf-segmented-control></cf-segmented-control>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('moves the choice and the focus with the arrow keys, skips a disabled option, and wraps at the ends', async () => {
    const { host, segments } = await period();
    const seen: string[] = [];
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'End', 'Home', 'ArrowUp', 'ArrowDown']) {
      const event = await press(seen.length === 0 ? present(segments[0]) : (host.shadowRoot?.activeElement ?? present(segments[0])), key);
      expect(event.defaultPrevented).toBe(true);
      seen.push(`${host.value}`);
    }
    expect(seen).toEqual(['week', 'day', 'week', 'week', 'day', 'week', 'day']);
    expect(host.shadowRoot?.activeElement).toBe(segments[0]);
    expect((await press(present(segments[0]), 'a')).defaultPrevented).toBe(false);
  });

  it('follows the direction of the page with the left and right arrows', async () => {
    const { host, segments } = await period({ value: 'day' });
    host.style.direction = 'rtl';
    await press(present(segments[0]), 'ArrowLeft');
    expect(host.value).toBe('week');
    await press(present(segments[1]), 'ArrowRight');
    expect(host.value).toBe('day');
  });

  it('tells the page once for each change with the exact value, and not when the chosen option is chosen again', async () => {
    const { host, segments } = await period();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await click(present(segments[1]));
    expect([host.value, inputs, changes]).toEqual(['week', [{ value: 'week' }], [{ value: 'week' }]]);
    await click(present(segments[1]));
    await click(present(segments[2]));
    expect([inputs.length, changes.length, host.value]).toEqual([1, 1, 'week']);
  });

  it('says which option is chosen, which is the Tab stop, and which cannot be used', async () => {
    const { host, segments } = await period();
    const state = (): string[][] =>
      segments.map((s) => [s.getAttribute('aria-checked') ?? '', s.getAttribute('tabindex') ?? '', s.getAttribute('aria-disabled') ?? '']);
    expect(state()).toEqual([
      ['false', '0', ''],
      ['false', '-1', ''],
      ['false', '-1', 'true'],
    ]);
    await click(present(segments[0]));
    expect(state()).toEqual([
      ['true', '0', ''],
      ['false', '-1', ''],
      ['false', '-1', 'true'],
    ]);
    expect([inside(host, '[role="radiogroup"]').getAttribute('aria-label'), host.value]).toEqual(['Period', 'day']);
  });

  it('sends the chosen value with the form, goes back to the first value on reset, and blocks all when disabled', async () => {
    const { host, segments } = await period({ value: 'week', name: 'period' });
    expect(internalsOf(host).value).toBe('week');
    await click(present(segments[0]));
    expect(internalsOf(host).value).toBe('day');
    Reflect.apply(Reflect.get(host, 'formResetCallback') as () => void, host, []);
    await rendered();
    expect([host.value, internalsOf(host).value]).toEqual(['week', 'week']);
    Reflect.apply(Reflect.get(host, 'formDisabledCallback') as (disabled: boolean) => void, host, [true]);
    await rendered();
    const [changes, group] = [heard(host, 'change'), inside(host, '[role="radiogroup"]')];
    await click(present(segments[0]));
    await press(present(segments[1]), 'ArrowRight');
    expect([host.value, changes.length, group.getAttribute('aria-disabled'), segments.map((s) => s.getAttribute('tabindex'))]).toEqual([
      'week',
      0,
      'true',
      ['-1', '-1', '-1'],
    ]);
  });

  it('turns each option on and off with multiple, keeps the order of the segments, and tells the page', async () => {
    const host = await mountElement<SegmentedHost>('cf-segmented-control', { label: 'Period', multiple: true, name: 'p' }, OPTIONS);
    const segments = allInside(host, '[part="segment"]');
    const changes = heard(host, 'change');
    for (const index of [1, 0, 2, 1]) {
      await click(present(segments[index]));
    }
    expect(changes).toEqual([
      { value: 'week', values: ['week'] },
      { value: 'day', values: ['day', 'week'] },
      { value: 'week', values: ['day'] },
    ]);
    expect(segments.map((s) => [s.getAttribute('role'), s.getAttribute('aria-pressed'), s.getAttribute('tabindex')])).toEqual([
      [null, 'true', '0'],
      [null, 'false', '0'],
      [null, 'false', '-1'],
    ]);
    expect([inside(host, '[part="container"]').getAttribute('role'), host.value]).toEqual(['group', '']);
    expect((await press(present(segments[0]), 'ArrowRight')).defaultPrevented).toBe(false);
  });

  it('sends every chosen value with the form, and goes back to the first values on reset', async () => {
    const host = await mountElement<SegmentedHost>(
      'cf-segmented-control',
      { label: 'Period', multiple: true, name: 'p', values: ['day', 'week'] },
      OPTIONS,
    );
    const sent = (): FormDataEntryValue[] => (internalsOf(host).value as FormData).getAll('p');
    expect(sent()).toEqual(['day', 'week']);
    await click(present(allInside(host, '[part="segment"]')[0]));
    expect(sent()).toEqual(['week']);
    Reflect.apply(Reflect.get(host, 'formResetCallback') as () => void, host, []);
    await rendered();
    expect([host.values, sent()]).toEqual([
      ['day', 'week'],
      ['day', 'week'],
    ]);
  });

  it('takes back its choice, or its choices with multiple, when the browser restores the form', async () => {
    const single = await period({ name: 'p', value: 'week' });
    const { host } = await period({ name: 'p', value: 'day' });
    await restoreForm(host, single.host);
    expect([host.value, internalsOf(host).value]).toEqual(['week', 'week']);
    const many = await mountElement<SegmentedHost>(
      'cf-segmented-control',
      { label: 'Period', multiple: true, name: 'p', values: ['day', 'month'] },
      OPTIONS,
    );
    const restored = await mountElement<SegmentedHost>(
      'cf-segmented-control',
      { label: 'Period', multiple: true, name: 'p', values: ['week'] },
      OPTIONS,
    );
    await restoreForm(restored, many);
    expect([restored.values, (internalsOf(restored).value as FormData).getAll('p')]).toEqual([
      ['day', 'month'],
      ['day', 'month'],
    ]);
  });

  it('takes its options from the setting, with the label as the value', async () => {
    const host = await mountElement<SegmentedHost>('cf-segmented-control', {
      label: 'View',
      options: [{ label: 'List' }, { value: 'b', label: 'Board', icon: 'chart' }],
    });
    expect(allInside(host, '[role="radio"]').map((s) => s.getAttribute('aria-label') ?? s.textContent)).toEqual(['List', 'Board']);
    await click(present(allInside(host, '[role="radio"]')[0]));
    expect(host.value).toBe('List');
    const empty = await mountElement<SegmentedHost>('cf-segmented-control', { label: 'None' });
    expect(allInside(empty, '[role="radio"]')).toHaveLength(0);
    await press(inside(empty, '[role="radiogroup"]'), 'ArrowRight');
    expect(empty.value).toBe('');
  });

  it('shows an option that a page adds inside it later, and lets it be chosen', async () => {
    const { host } = await period();
    const added = Object.assign(document.createElement('cf-segmented-control-option'), { value: 'year', textContent: 'Year' });
    host.append(added);
    await rendered();
    const segments = allInside(host, '[role="radio"]');
    expect(segments).toHaveLength(4);
    await click(present(segments[3]));
    expect(host.value).toBe('year');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name'],
});
