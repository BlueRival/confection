import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside } from '../../../../spec-support/user.ts';
import './form-layout.tsx';
import { samples } from './form-layout.samples.ts';

// The number of columns that the styles get for a value of the setting.
const columnsFor = async (columns: number): Promise<string> => {
  const host = await mountElement('cf-form-layout', { columns });
  return inside(host, '.cf-form-layout').style.getPropertyValue('--_columns');
};

describe('form-layout', () => {
  it('has as many columns as it is told, from 1 to 12', async () => {
    expect([await columnsFor(3), await columnsFor(12)]).toEqual(['3', '12']);
    expect([await columnsFor(0), await columnsFor(-2), await columnsFor(Number.NaN), await columnsFor(40)]).toEqual(['1', '1', '1', '12']);
  });

  it('has two columns, and lets fields move down in a form narrower than 35rem, when it is told nothing', async () => {
    const { style } = inside(await mountElement('cf-form-layout', {}), '.cf-form-layout');
    expect([style.getPropertyValue('--_columns'), style.getPropertyValue('--_wrap-below')]).toEqual(['2', '35rem']);
  });
});

checkContract(import.meta.dirname, samples);
