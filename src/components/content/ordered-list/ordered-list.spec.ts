import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './ordered-list.tsx';
import '../unordered-list/unordered-list.tsx';
import { samples } from './ordered-list.samples.ts';

const classesOf = (host: Element): readonly string[] =>
  [...(host.shadowRoot?.querySelector('ol')?.classList ?? [])].filter((name) => /--(?:deep|letters|roman)$/.test(name));

describe('ordered-list', () => {
  it('takes a style of number for each level', async () => {
    const host = await mount('<cf-ordered-list markers="I i 1 a A"></cf-ordered-list>');
    const style = host.shadowRoot?.querySelector('ol')?.style;
    expect([1, 2, 3].map((level) => style?.getPropertyValue(`--_list-number-${level}`))).toEqual(['upper-roman', 'lower-roman', 'decimal']);
  });

  it('has letters in one ordered list and roman numbers in two', async () => {
    const host = await mount(
      '<cf-ordered-list><li><cf-ordered-list nested><li><cf-ordered-list nested></cf-ordered-list></li></cf-ordered-list></li></cf-ordered-list>',
    );
    expect([host, ...host.querySelectorAll('cf-ordered-list')].map(classesOf)).toEqual([
      [],
      ['cf-ordered-list--letters'],
      ['cf-ordered-list--deep', 'cf-ordered-list--roman'],
    ]);
  });

  it('has plain numbers with only bulleted lists around it', async () => {
    const host = await mount('<cf-unordered-list><li><cf-ordered-list nested></cf-ordered-list></li></cf-unordered-list>');
    expect([...host.querySelectorAll('cf-ordered-list')].map(classesOf)).toEqual([[]]);
  });
});

checkContract(import.meta.dirname, samples, { classes: ['cf-ordered-list--deep', 'cf-ordered-list--letters', 'cf-ordered-list--roman'] });
