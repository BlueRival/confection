import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './print-this-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside } from '../../../../spec-support/user.ts';
import { samples } from './print-this-page.samples.ts';

describe('print-this-page', () => {
  it('renders cf-print-this-page with its defaults', async () => {
    const host = await mount('<cf-print-this-page></cf-print-this-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens the print dialog on a click, but not when the page cancels cf-print', async () => {
    const original = Object.getOwnPropertyDescriptor(window, 'print');
    const print = vi.fn();
    Object.defineProperty(window, 'print', { value: print, configurable: true, writable: true });
    try {
      const host = await mountElement('cf-print-this-page');
      const heardPrint = heard(host, 'cf-print');
      await click(inside(host, 'button'));
      expect([print.mock.calls.length, heardPrint.length]).toEqual([1, 1]);
      host.addEventListener('cf-print', (event) => event.preventDefault());
      await click(inside(host, 'button'));
      expect(print).toHaveBeenCalledTimes(1);
    } finally {
      if (original === undefined) {
        Reflect.deleteProperty(window, 'print');
      } else {
        Object.defineProperty(window, 'print', original);
      }
    }
  });
});

checkContract(import.meta.dirname, samples);
