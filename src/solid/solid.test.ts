// @vitest-environment happy-dom
// The entry for SolidJS: the settings of a component under the names that SolidJS knows.
import { describe, expect, it, vi } from 'vitest';
import { inSolid, inSolid1 } from './names.ts';

/** The refs of settings, which SolidJS 2 calls with the element when it has made it. */
const refOf = (of: object): ((element: Element) => void)[] => [Reflect.get(of, 'ref')].flat();
const pick = vi.fn<() => void>();
const settings = { heading: 'Offices', onCfPageChange: pick, onClick: pick, onCfoClose: 'text' };

describe('the settings of a component in SolidJS 1', () => {
  const shown = inSolid1(settings, 'cf-table');

  it('name an event of the library as SolidJS hears it, and leave every other name', () => {
    expect(Object.keys(shown)).toEqual(['heading', 'on:cf-page-change', 'onClick', 'onCfoClose']);
    expect(Reflect.get(shown, 'on:cf-page-change')).toBe(pick);
    expect('on:cf-page-change' in shown).toBe(true);
    expect('on:cf-close' in shown).toBe(false);
  });

  it('follow the prefix of the library', () => {
    expect(Object.keys(inSolid1({ onAcmeClose: pick, onCfClose: pick }, 'acme-dialog'))).toEqual(['on:acme-close', 'onCfClose']);
  });

  it('are read when SolidJS reads them, so a change arrives', () => {
    let name = 'Denver';
    const live = inSolid1(
      {
        get heading() {
          return name;
        },
      },
      'cf-card',
    );
    name = 'Boulder';
    expect(live.heading).toBe('Boulder');
    expect(Object.entries(live)).toEqual([['heading', 'Boulder']]);
  });
});

// SolidJS 2 writes each setting of a spread as an attribute and hears only events whose names have no hyphen. A list cannot be an attribute, and an
// attribute `serviceName` is not the attribute `service-name` of the component.
describe('the settings of a component in SolidJS 2', () => {
  class Table extends HTMLElement {}
  Object.defineProperty(Table.prototype, 'rows', { configurable: true, writable: true, value: [] });
  Object.defineProperty(Table.prototype, 'heading', { configurable: true, writable: true, value: '' });
  customElements.define('cf2-table', Table);
  const heard = vi.fn<(event: Event) => void>();
  const made = vi.fn<(element: Element) => void>();
  const given = { heading: 'Offices', rows: ['Denver'], id: 'offices', class: 'wide', onCf2PageChange: heard, onClick: pick, ref: made };
  const shown = inSolid(given, 'cf2-table');

  it('gives each setting of the component as a property, and every other setting as SolidJS takes it', () => {
    expect(Object.keys(shown)).toEqual(['prop:heading', 'prop:rows', 'id', 'class', 'onClick', 'ref']);
    expect(Reflect.get(shown, 'prop:rows')).toEqual(['Denver']);
    expect('prop:rows' in shown).toBe(true);
    expect('rows' in shown).toBe(false);
  });

  it('hears an event of the library on the element itself, and tells SolidJS nothing of it', () => {
    const element = document.createElement('cf2-table');
    refOf(shown).forEach((ref) => ref(element));
    element.dispatchEvent(new CustomEvent('cf2-page-change'));
    expect(heard).toHaveBeenCalledTimes(1);
    expect(Object.keys(shown).join(' ')).not.toMatch(/PageChange|page-change/u);
  });

  it('calls the handler that the setting holds when the event comes, so a handler that changed is the one that hears it', () => {
    const [first, second] = [vi.fn<() => void>(), vi.fn<() => void>()];
    let handler = first;
    const live = inSolid(
      {
        get onCf2Close() {
          return handler;
        },
      },
      'cf2-table',
    );
    const element = document.createElement('cf2-table');
    refOf(live).forEach((ref) => ref(element));
    handler = second;
    element.dispatchEvent(new CustomEvent('cf2-close'));
    expect([first.mock.calls.length, second.mock.calls.length]).toEqual([0, 1]);
  });

  it('keeps the ref of the application beside its own', () => {
    const element = document.createElement('cf2-table');
    refOf(shown).forEach((ref) => ref(element));
    expect(made).toHaveBeenCalledWith(element);
  });

  it('has a ref of its own when the application gives none', () => {
    expect(Object.keys(inSolid({ onCf2Close: pick }, 'cf2-table'))).toEqual(['ref']);
  });

  it('leaves the names as they are where no element is registered, as on a server', () => {
    expect(Object.keys(inSolid({ heading: 'Offices', id: 'offices' }, 'cf2-unknown'))).toEqual(['heading', 'id', 'ref']);
  });

  it('reads a setting when SolidJS reads it, so a change arrives', () => {
    let name = 'Denver';
    const live = inSolid(
      {
        get heading() {
          return name;
        },
      },
      'cf2-table',
    );
    name = 'Boulder';
    expect(Reflect.get(live, 'prop:heading')).toBe('Boulder');
  });
});
