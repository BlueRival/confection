// The control that lets a person change each kind of setting in the browser of the library.
import { describe, expect, it } from 'vitest';
import type { Component, Property } from '../../boundaries/library-description.ts';
import { controlOf } from './controls.ts';

const ICONS = ['add', 'close'];
const TYPES: Component['types'] = [
  { name: 'DataRow', declaration: 'export interface DataRow { id: string; }' },
  { name: 'DateDisabled', declaration: '(iso: string) => boolean' },
  { name: 'ComboFilter', declaration: 'export type ComboFilter = (query: string) => void' },
];
const setting = (type: string, more: Partial<Property> = {}): Property => ({ name: 'one', type, description: 'One.', ...more });
const control = (type: string, more?: Partial<Property>) => controlOf(setting(type, more), { icons: ICONS, types: TYPES });

describe('the control of a setting', () => {
  it('is a switch, a number or a line of text for a setting of that type', () => {
    expect(control('boolean', { attribute: 'one' })).toEqual({ control: 'boolean' });
    expect(control('number | null', { attribute: 'one' })).toEqual({ control: 'number' });
    expect(control('string', { attribute: 'one' })).toEqual({ control: 'text' });
  });

  it('is a list of the values when they are fixed', () => {
    expect(control('Size', { values: ['sm', 'lg'] })).toEqual({ control: 'select', options: ['sm', 'lg'] });
    expect(control("'' | 'yes' | 'no'")).toEqual({ control: 'select', options: ['', 'yes', 'no'] });
  });

  it('is a list of the icons for the name of an icon', () => {
    expect(control("IconName | ''")).toEqual({ control: 'select', options: ['', 'add', 'close'] });
    expect(control('IconName')).toEqual({ control: 'select', options: ['', 'add', 'close'] });
  });

  it('is an editor of the data for a list or an object', () => {
    expect(control('DataRow[]')).toEqual({ control: 'object' });
    expect(control('Array<{ href: string }>')).toEqual({ control: 'object' });
  });

  it('is a line of text for a setting with an attribute that takes more than one type', () => {
    expect(control('string | number[]', { attribute: 'one' })).toEqual({ control: 'object' });
    expect(control("'' | ThemeChoice", { attribute: 'one' })).toEqual({ control: 'text' });
  });

  it('is nothing for a function, which a page cannot hold as data', () => {
    expect(control('DateDisabled | null')).toEqual({ control: false });
    expect(control('ComboFilter | null')).toEqual({ control: false });
  });
});
