import { describe, expect, it } from 'vitest';
import './clock-face.tsx';
import '../../actions/button/button.tsx';
import '../../actions/button-group/button-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { allInside, click, heard, inside, press, sendSlotted, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './clock-face.samples.ts';

interface ClockHost extends HTMLElement {
  value: string;
}

const clock = (settings: Record<string, SettingValue> = {}): Promise<ClockHost> => mountElement<ClockHost>('cf-clock-face', settings);
const number = (host: HTMLElement, name: string): HTMLElement => inside(host, `[role="option"][aria-label="${name}"]`);
const tabStop = (host: HTMLElement): string[] => allInside(host, '[role="option"][tabindex="0"]').map((one) => one.getAttribute('aria-label') ?? '');
const chosen = (host: HTMLElement): string[] =>
  allInside(host, '[role="option"][aria-selected="true"]').map((one) => one.getAttribute('aria-label') ?? '');
const shown = (host: HTMLElement): string => textsOf(host, '.cf-clock-face__unit').join(':');
const dial = (host: HTMLElement): string | null => inside(host, '[role="listbox"]').getAttribute('aria-label');
const focused = (host: HTMLElement): string | null => host.shadowRoot?.activeElement?.getAttribute('aria-label') ?? null;
const blocked = (host: HTMLElement): string[] => allInside(host, '[role="option"][aria-disabled="true"]').map((one) => one.textContent ?? '');
const chooseHalf = (host: HTMLElement, text: 'a.m.' | 'p.m.'): Promise<MouseEvent> =>
  sendSlotted(inside(host, `[part="half"] > :nth-child(${text === 'a.m.' ? 1 : 2})`), new MouseEvent('click', { bubbles: true, cancelable: true }));

describe('clock-face', () => {
  it('takes the hour, then the minute, and gives a time only when it has both', async () => {
    const host = await clock();
    const heardTimes = heard(host, 'cf-change');
    expect([shown(host), dial(host)]).toEqual(['--:--', 'Hours']);
    await click(number(host, '9 a.m.'));
    expect([host.value, shown(host), dial(host), heardTimes.length]).toEqual(['', '9:--', 'Minutes', 0]);
    await click(number(host, '9:35 a.m.'));
    expect([host.value, shown(host), heardTimes]).toEqual(['09:35', '9:35', [{ value: '09:35' }]]);
  });

  it('counts 24 hours on two rings and has no a.m. or p.m. where the language counts the day that way', async () => {
    const host = await clock({ lang: 'es' });
    const hours = allInside(host, '[role="option"]');
    expect([allInside(host, 'cf-button-group').length, hours.length]).toEqual([0, 24]);
    expect(hours.map((one) => `${one.textContent}${one.classList.contains('cf-clock-face__option--inner') ? 'i' : ''}`)).toEqual([
      ...Array.from({ length: 12 }, (_, i) => String(i)),
      ...Array.from({ length: 12 }, (_, i) => `${i + 12}i`),
    ]);
    await click(number(host, '15'));
    await click(number(host, '15:30'));
    expect([host.value, shown(host)]).toEqual(['15:30', '15:30']);
    await click(inside(host, '.cf-clock-face__unit'));
    expect([chosen(host), tabStop(host)]).toEqual([['15'], ['15']]);
  });

  it('moves around the dial with the keys, chooses with Enter and Space, and takes the focus to the minutes', async () => {
    const host = await clock();
    const steps: string[] = [];
    for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'End', 'Home']) {
      await press(number(host, tabStop(host)[0] ?? ''), key);
      steps.push(`${tabStop(host).join(',')} ${focused(host)}`);
    }
    expect(steps).toEqual(['11 a.m. 11 a.m.', '12 a.m. 12 a.m.', '1 a.m. 1 a.m.', '12 a.m. 12 a.m.', '11 a.m. 11 a.m.', '12 a.m. 12 a.m.']);
    const enter = await press(number(host, '12 a.m.'), 'Enter');
    expect([enter.defaultPrevented, focused(host)]).toEqual([true, '12:00 a.m.']);
    await press(number(host, '12:00 a.m.'), 'ArrowRight');
    await press(number(host, '12:05 a.m.'), ' ');
    expect([host.value, (await press(number(host, '12:05 a.m.'), 'Tab')).defaultPrevented]).toEqual(['00:05', false]);
    await click(inside(host, '[aria-label="Hour, 12"]'));
    await press(number(host, '3 a.m.'), 'ArrowRight');
    await press(number(host, '4 a.m.'), 'Enter');
    expect([tabStop(host), focused(host)]).toEqual([['4:05 a.m.'], '4:05 a.m.']);
  });

  it('keeps the minute when the hour changes, and keeps both when the half of the day changes', async () => {
    const host = await clock({ value: '09:35' });
    await click(number(host, '11 a.m.'));
    expect(host.value).toBe('11:35');
    await chooseHalf(host, 'p.m.');
    expect(host.value).toBe('23:35');
    await chooseHalf(host, 'a.m.');
    expect(host.value).toBe('11:35');
  });

  it('keeps the choice of p.m. made before the hour, and turns an hour without a minute to the other half', async () => {
    const host = await clock();
    await chooseHalf(host, 'p.m.');
    await click(number(host, '12 p.m.'));
    await chooseHalf(host, 'a.m.');
    expect([host.value, tabStop(host)]).toEqual(['', ['12:00 a.m.']]);
    await chooseHalf(host, 'p.m.');
    await click(number(host, '12:30 p.m.'));
    expect(host.value).toBe('12:30');
  });

  it('crosses out the hours and minutes outside the limits, and does not choose them', async () => {
    const host = await clock({ min: '08:50', max: '17:00', step: 15 });
    expect(blocked(host)).toEqual(['12', '1', '2', '3', '4', '5', '6', '7', '8']);
    expect(tabStop(host)).toEqual(['9 a.m.']);
    await click(number(host, '8 a.m.'));
    expect(dial(host)).toBe('Hours');
    await chooseHalf(host, 'p.m.');
    await click(number(host, '5 p.m.'));
    expect(blocked(host)).toEqual(['15', '30', '45']);
    await press(number(host, '5:15 p.m.'), 'Enter');
    expect(host.value).toBe('');
  });

  it('takes the nearest open time when the new hour or half of the day does not allow the old one', async () => {
    const host = await clock({ min: '08:30', max: '17:00', value: '10:10' });
    await click(number(host, '8 a.m.'));
    expect(host.value).toBe('08:30');
    await chooseHalf(host, 'p.m.');
    expect(host.value).toBe('17:00');
  });

  it('shows the afternoon and blocks a.m. when every open time is after noon', async () => {
    const host = await clock({ min: '13:00' });
    expect(tabStop(host)).toEqual(['1 p.m.']);
    await chooseHalf(host, 'a.m.');
    expect(tabStop(host)).toEqual(['1 p.m.']);
  });

  it('ignores a key pressed on the dial where there is no number', async () => {
    const host = await clock();
    const before = tabStop(host);
    await press(inside(host, '[role="listbox"]'), 'ArrowRight');
    expect(tabStop(host)).toEqual(before);
  });

  it('shows a minute between two numbers of the dial, with the hand on it and no number chosen', async () => {
    const host = await clock({ value: '21:37' });
    expect([shown(host), chosen(host)]).toEqual(['9:37', ['9 p.m.']]);
    expect(inside(host, 'line').getAttribute('x2')).toBe('-37.00');
    await click(inside(host, '[aria-label="Minute, 37"]'));
    expect([dial(host), chosen(host)]).toEqual(['Minutes', []]);
    expect([inside(host, 'line').getAttribute('x2'), inside(host, 'line').getAttribute('y2')]).toEqual(['-24.76', '27.50']);
  });

  it('follows a value the page sets, drops a half chosen time, and reads text that is no time as empty', async () => {
    const host = await clock();
    await click(number(host, '9 a.m.'));
    host.value = '15:20';
    await rendered();
    expect([shown(host), chosen(host)]).toEqual(['3:20', ['3:20 p.m.']]);
    host.value = '25:99';
    await rendered();
    expect([shown(host), inside(host, '[role="group"]').getAttribute('aria-label')]).toEqual(['--:--', 'Time']);
  });

  it('names the group with the chosen time, and keeps the events of the a.m. and p.m. control inside', async () => {
    const host = await clock({ label: 'Start', value: '09:00' });
    const inputs = heard(host, 'input');
    const times = heard(host, 'cf-change');
    await chooseHalf(host, 'p.m.');
    expect([inputs, times]).toEqual([[], [{ value: '21:00' }]]);
    expect(inside(host, '[role="group"]').getAttribute('aria-label')).toBe('Start, 9:00 p.m.');
  });

  it('reads a key pressed before the minutes are drawn as a key on the minutes', async () => {
    const host = await clock({ step: 15 });
    const ten = number(host, '10 a.m.');
    const down = (key: string): boolean => ten.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key }));
    down('Enter');
    down('ArrowRight');
    down('Enter');
    await rendered();
    expect(host.value).toBe('10:15');
  });

  it('chooses no minute from the second click of a double click, or from an Enter key held down', async () => {
    const host = await clock();
    await click(number(host, '10 a.m.'), { detail: 1 });
    await click(number(host, '10:50 a.m.'), { detail: 2 });
    await press(number(host, '10:00 a.m.'), 'Enter', { repeat: true });
    expect([host.value, dial(host)]).toEqual(['', 'Minutes']);
  });

  it('reads a step that is not on the dial as 5 minutes', async () => {
    const host = await clock({ value: '09:00', step: 7 });
    await click(inside(host, '[aria-label="Minute, 00"]'));
    expect(textsOf(host, '[role="option"]')).toHaveLength(12);
  });
});

// The inner ring shows only in a language that counts 24 hours. A sample cannot set the language, which is not a setting, so the test of the
// 24-hour dial above checks it.
checkContract(import.meta.dirname, samples, {
  settings: ['max', 'min', 'step'],
  classes: ['cf-clock-face__mark--minute', 'cf-clock-face__option--inner'],
});
