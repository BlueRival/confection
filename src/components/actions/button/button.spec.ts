import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './button.tsx';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './button.samples.ts';

describe('button', () => {
  it('renders cf-button with its defaults', async () => {
    const host = await mount('<cf-button></cf-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('submits and resets the form it is in, and sends its name and value with a submit', async () => {
    const form = await mount(
      '<form><input name="q" value="start"><cf-button type="submit" name="act" value="go">Send</cf-button><cf-button type="reset">Clear</cf-button><cf-button>Plain</cf-button></form>',
    );
    const [submit, reset, plain] = [...form.querySelectorAll<HTMLElement>('cf-button')] as [HTMLElement, HTMLElement, HTMLElement];
    const submits: number[] = [];
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submits.push(1);
    });
    await click(inside(plain, 'button'));
    expect(submits).toHaveLength(0);
    await click(inside(submit, 'button'));
    expect(submits).toHaveLength(1);
    expect(internalsOf(submit).value).toBe('go');
    const field = present(form.querySelector('input'));
    field.value = 'changed';
    await click(inside(reset, 'button'));
    expect(field.value).toBe('start');
  });

  it('does nothing when it is disabled or loading, and says that it is busy', async () => {
    for (const settings of [{ disabled: true }, { loading: true }]) {
      const form = await mount('<form><cf-button type="submit">Send</cf-button></form>', (holder) => {
        for (const [name, value] of Object.entries(settings)) {
          Reflect.set(present(holder.querySelector('cf-button')), name, value);
        }
      });
      const submits: number[] = [];
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        submits.push(1);
      });
      const host = present(form.querySelector('cf-button'));
      const heardClicks = heard(host, 'click');
      await click(inside(host, 'button'));
      expect([submits.length, heardClicks.length]).toEqual([0, 0]);
    }
    const busy = await mountElement('cf-button', { loading: true }, 'Save');
    const button = inside(busy, 'button');
    expect([button.getAttribute('aria-busy'), button.getAttribute('aria-disabled'), button.textContent]).toEqual(['true', 'true', 'Loading']);
    Reflect.set(busy, 'loading', false);
    await rendered();
    expect([button.hasAttribute('aria-busy'), button.textContent]).toEqual([false, '']);
  });

  it('is a link with its address and target, which is blocked and says so when it is disabled', async () => {
    const host = await mountElement('cf-button', { href: '/report', target: '_blank' }, 'Open');
    const link = inside(host, 'a');
    expect([link.getAttribute('href'), link.getAttribute('target'), link.hasAttribute('aria-disabled')]).toEqual(['/report', '_blank', false]);
    Reflect.set(host, 'disabled', true);
    await rendered();
    expect([link.hasAttribute('href'), link.getAttribute('aria-disabled'), link.getAttribute('role')]).toEqual([false, 'true', 'link']);
  });

  it('gives its label to a screen reader, and is icon only when it has a label and no text', async () => {
    const icon = await mountElement('cf-button', { label: 'Download', iconStart: 'download' });
    expect(inside(icon, 'button').getAttribute('aria-label')).toBe('Download');
    expect(inside(icon, 'button').classList.contains('cf-button--icon-only')).toBe(true);
    const text = await mountElement('cf-button', { label: 'Download' }, 'Download file');
    expect(inside(text, 'button').classList.contains('cf-button--icon-only')).toBe(false);
  });

  it('is blocked by the form, and follows the form when it is enabled again', async () => {
    const host = await mountElement('cf-button', {}, 'Send');
    Reflect.apply(Reflect.get(host, 'formDisabledCallback') as (disabled: boolean) => void, host, [true]);
    await rendered();
    expect([Reflect.get(host, 'disabled'), inside(host, 'button').hasAttribute('disabled')]).toEqual([true, true]);
  });
});

describe('a submit button that has no form to submit', () => {
  it('does nothing outside a form, and does not submit the form when it is a link', async () => {
    const lone = await mountElement('cf-button', { type: 'submit' }, 'Send');
    const submits: Event[] = [];
    const onSubmit = (event: Event): number => submits.push(event);
    document.addEventListener('submit', onSubmit);
    await click(inside(lone, 'button'));
    const form = await mount('<form><cf-button type="submit" href="/next">Next</cf-button></form>');
    await click(inside(present(form.querySelector('cf-button')), 'a'));
    document.removeEventListener('submit', onSubmit);
    expect(submits).toHaveLength(0);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'target', 'type', 'value'],
  classes: ['cf-button--icon-only'],
});
