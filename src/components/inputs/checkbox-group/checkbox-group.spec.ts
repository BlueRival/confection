import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './checkbox-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './checkbox-group.samples.ts';

const OPTIONS = [
  { value: 'dev', label: 'Development' },
  { value: 'test', label: 'Test' },
  { value: 'prod', label: 'Production' },
];

interface GroupHost extends HTMLElement {
  value: string[];
}

// The group of three environments with these settings, and its checkboxes.
async function envs(settings: Record<string, SettingValue>): Promise<{ host: GroupHost; boxes: HTMLElement[] }> {
  const host = await mountElement<GroupHost>('cf-checkbox-group', { label: 'Environments', options: OPTIONS, ...settings });
  return { host, boxes: allInside(host, 'input[data-option]') };
}

// What the form gets from the group, under its name.
const sent = (host: HTMLElement): FormDataEntryValue[] => {
  const data = internalsOf(host).value;
  return data instanceof FormData ? data.getAll(Reflect.get(host, 'name') as string) : [];
};

describe('checkbox-group', () => {
  it('renders cf-checkbox-group with its defaults', async () => {
    const host = await mount('<cf-checkbox-group></cf-checkbox-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('checks and unchecks an option, tells the page once for each act, and sends every checked value under the name', async () => {
    const { host, boxes } = await envs({ name: 'env' });
    const changes = heard(host, 'change');
    await click(present(boxes[2]));
    await click(present(boxes[0]));
    expect([host.value, changes.length]).toEqual([['prod', 'dev'], 2]);
    expect(sent(host)).toEqual(['prod', 'dev']);
    await click(present(boxes[2]));
    expect([host.value, changes.length, sent(host)]).toEqual([['dev'], 3, ['dev']]);
    expect(boxes.map((b) => (b as HTMLInputElement).checked)).toEqual([true, false, false]);
  });

  it('reads the checked values from the value attribute, a list with commas', async () => {
    const host = await mount<GroupHost>('<cf-checkbox-group label="Environments" name="env" value="dev, prod,"></cf-checkbox-group>');
    expect([host.value, sent(host)]).toEqual([
      ['dev', 'prod'],
      ['dev', 'prod'],
    ]);
  });

  it('sends nothing without a name, goes back to the first value on reset, and takes back a saved state', async () => {
    const nameless = await envs({});
    expect(internalsOf(nameless.host).value).toBeNull();
    const { host, boxes } = await envs({ name: 'env', value: ['test'] });
    await click(present(boxes[0]));
    Reflect.apply(Reflect.get(host, 'formResetCallback') as () => void, host, []);
    await rendered();
    expect([host.value, sent(host)]).toEqual([['test'], ['test']]);
    const saved = new FormData();
    saved.append('env', 'prod');
    Reflect.apply(Reflect.get(host, 'formStateRestoreCallback') as (state: FormData | null) => void, host, [saved]);
    await rendered();
    expect(host.value).toEqual(['prod']);
  });

  it('reads the value attribute as a list, and shows what is chosen', async () => {
    const host = await mount('<cf-checkbox-group label="Environments" value="dev, prod"></cf-checkbox-group>', (holder) => {
      Reflect.set(present(holder.firstElementChild), 'options', OPTIONS);
    });
    await rendered();
    expect(allInside(host, 'input').map((i) => (i as HTMLInputElement).checked)).toEqual([true, false, true]);
  });

  it('is invalid when it is required and nothing is checked, and valid with one checked', async () => {
    const { host, boxes } = await envs({ required: true });
    expect([internalsOf(host).validity, internalsOf(host).validationMessage]).toEqual([{ valueMissing: true }, 'Select at least one option']);
    await click(present(boxes[1]));
    expect(internalsOf(host).validity).toEqual({});
    Reflect.set(host, 'error', 'Pick one');
    await rendered();
    expect([internalsOf(host).validity, internalsOf(host).validationMessage]).toEqual([{ customError: true }, 'Pick one']);
  });

  it('selects every enabled option and clears them again, keeps a disabled option as it is, and shows a part choice', async () => {
    const { host } = await envs({ selectAll: true, value: ['locked'], options: [...OPTIONS, { value: 'locked', label: 'Locked', disabled: true }] });
    const all = inside<HTMLInputElement>(host, '#select-all');
    expect([all.checked, all.indeterminate]).toEqual([false, false]);
    await click(all);
    expect([host.value, all.checked]).toEqual([['locked', 'dev', 'test', 'prod'], true]);
    await click(inside(host, '#option-1'));
    expect([all.checked, all.indeterminate]).toEqual([false, true]);
    await click(all);
    expect(host.value).toEqual(['locked', 'dev', 'test', 'prod']);
    await click(all);
    expect(host.value).toEqual(['locked']);
  });

  it('blocks every checkbox when it is disabled, and one checkbox when only that option is', async () => {
    const some = await envs({ options: [...OPTIONS.slice(0, 2), { ...present(OPTIONS[2]), disabled: true }] });
    expect(allInside(some.host, 'input').map((i) => (i as HTMLInputElement).disabled)).toEqual([false, false, true]);
    const off = await envs({ disabled: true });
    expect(allInside(off.host, 'input').every((i) => (i as HTMLInputElement).disabled)).toBe(true);
  });

  it('says its name, hint, and error to a screen reader, and shows no checkbox when it has no options', async () => {
    const { host } = await envs({ label: 'Environments', hint: 'Choose some.', error: 'Pick one', optional: true });
    expect(textsOf(host, 'legend')).toEqual(['Environments (optional)']);
    expect(inside(host, 'fieldset').getAttribute('aria-describedby')).toBe('hint error');
    expect(textsOf(host, '#error')).toEqual(['Error: Pick one']);
    const none = await envs({ options: [] });
    expect(allInside(none.host, 'input')).toHaveLength(0);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['name', 'optional', 'required', 'selectAllLabel'],
});
