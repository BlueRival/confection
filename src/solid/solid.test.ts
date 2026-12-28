// The entry for SolidJS: the settings of a component under the names that SolidJS knows.
import { describe, expect, it, vi } from 'vitest';
import { inSolid } from './names.ts';

const pick = vi.fn<() => void>();
const settings = { heading: 'Offices', onCfPageChange: pick, onClick: pick, onCfoClose: 'text' };

describe('the settings of a component', () => {
  const shown = inSolid(settings, 'cf-table');

  it('name an event of the library as SolidJS hears it, and leave every other name', () => {
    expect(Object.keys(shown)).toEqual(['heading', 'on:cf-page-change', 'onClick', 'onCfoClose']);
    expect(Reflect.get(shown, 'on:cf-page-change')).toBe(pick);
    expect('on:cf-page-change' in shown).toBe(true);
    expect('on:cf-close' in shown).toBe(false);
  });

  it('follow the prefix of the library', () => {
    expect(Object.keys(inSolid({ onAcmeClose: pick, onCfClose: pick }, 'acme-dialog'))).toEqual(['on:acme-close', 'onCfClose']);
  });

  it('are read when SolidJS reads them, so a change arrives', () => {
    let name = 'Denver';
    const live = inSolid(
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
