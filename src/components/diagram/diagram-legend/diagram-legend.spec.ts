import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './diagram-legend.tsx';
import './diagram-legend-item.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './diagram-legend.samples.ts';

const legend = (items: string, settings = ''): Promise<HTMLElement> => mount(`<cf-diagram-legend ${settings}>${items}</cf-diagram-legend>`);
const item = (settings: string): string => `<cf-diagram-legend-item label="Meaning" ${settings}></cf-diagram-legend-item>`;

describe('diagram-legend', () => {
  it('is a list with a name and one entry for each item', async () => {
    const host = await legend(item('') + item('symbol="step"'), 'label="Legend"');
    expect(textsOf(host, '.cf-diagram-legend__label')).toEqual(['Meaning', 'Meaning']);
    expect(inside(host, 'ul').getAttribute('aria-labelledby')).toBe(inside(host, 'p').id);
    expect(allInside(await legend(item('')), 'p')).toEqual([]);
  });

  it('draws the symbol with the look of what it explains', async () => {
    const host = await legend(
      item('shape="cylinder" color="3"') + item('symbol="connector" line="dashed"') + item('symbol="group" border="dashed"') + item('symbol="step"'),
    );
    const wanted = ['.cf-diagram-node--cylinder.cf-diagram-node--colored', '.cf-connector--dashed', '.cf-diagram-group--dashed', 'circle'];
    expect(wanted.map((look) => allInside(host, look).length)).toEqual([1, 1, 1, 1]);
  });

  it('gives a connector its arrowheads', async () => {
    const host = await legend(['end', 'start', 'both', 'none'].map((arrows) => item(`symbol="connector" arrows="${arrows}"`)).join(''));
    const ends = allInside(host, '.cf-connector__line').map((line) => [line.hasAttribute('marker-start'), line.hasAttribute('marker-end')]);
    expect(ends).toEqual([
      [false, true],
      [true, false],
      [true, true],
      [false, false],
    ]);
  });

  it('draws again when an entry changes', async () => {
    const host = await legend(item(''));
    host.firstElementChild?.setAttribute('label', 'Service');
    await vi.waitFor(() => expect(textsOf(host, '.cf-diagram-legend__label')).toEqual(['Service']));
  });
});

checkContract(import.meta.dirname, samples);
