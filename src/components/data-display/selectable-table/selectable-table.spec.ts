import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import { spanish } from '../../../shared/language/spanish.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import './selectable-table.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './selectable-table.samples.ts';

describe('selectable-table', () => {
  it('renders cf-selectable-table with its defaults', async () => {
    const host = await mount('<cf-selectable-table></cf-selectable-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('counts the chosen rows in the language of the page', async () => {
    defineLanguage('es', spanish);
    const page = await mount(
      '<div><cf-selectable-table></cf-selectable-table><cf-selectable-table lang="es" item-name="proyectos"></cf-selectable-table></div>',
    );
    expect([...page.children].flatMap((table) => textsOf(table, '[part="summary"]'))).toEqual([
      '0 of 0 rows selected',
      'Selección: 0 de 0 proyectos',
    ]);
  });
});

checkContract(import.meta.dirname, samples, { slots: ['detail-<id>'] });
