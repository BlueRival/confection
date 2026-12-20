import { describe, expect, it } from 'vitest';
import { classesOf, descriptionIn, renameSample, titleOf } from './source-items.ts';

describe('classesOf', () => {
  it('sorts the classes of the stylesheets into whole elements, elements inside them, and variants, each once', () => {
    const css =
      '/* .cf-no */ @layer cf.elements { .cf-card, .cf-card--on-brand:hover .cf-card__title--small { x: .5em } .cf-card-grid { } .other .cf-card { } }';
    expect(classesOf([css, '.cf-card__body {}'], 'cf')).toEqual({
      blocks: ['cf-card', 'cf-card-grid'],
      elements: ['cf-card__body'],
      variants: ['cf-card--on-brand', 'cf-card__title--small'],
    });
  });
});

describe('descriptionIn', () => {
  it('reads the documentation comment of a stylesheet as one line, and no other comment', () => {
    expect(descriptionIn('/* Implements x. */\n/**\n * A stack places its children\n * in one column.\n */\n.a {}')).toBe(
      'A stack places its children in one column.',
    );
    expect(descriptionIn('/* Implements x. */ .a {}')).toBeUndefined();
  });
});

describe('titleOf', () => {
  it.each([
    ['modal-dialog', 'Modal dialog'],
    ['kpi-slide', 'KPI slide'],
    ['two-column-slide', 'Two-column slide'],
    ['sign-in-page', 'Sign-in page'],
  ])('writes %s as %s', (id, title) => {
    expect(titleOf(id)).toBe(title);
  });
});

describe('renameSample', () => {
  const rename = (text: string): string =>
    text
      .replace(/\bcf-/g, 'zz-')
      .replace(/this\.account\b/g, 'this.serviceArea')
      .replace(/\baccountName\b/g, 'serviceAreaName')
      .replace(/\baccount-name\b/g, 'service-area-name');

  it('gives the tag, the HTML, and the names of the settings the names of the config, and leaves what the settings say', () => {
    const sample = {
      name: 'Account open',
      tag: 'cf-menu',
      settings: { account: 'this account', items: [{ account: 'a' }] },
      html: '<cf-icon account-name="b"></cf-icon>',
      inner: { one: { accountName: 'c' } },
    };
    expect(renameSample(sample, rename)).toEqual({
      name: 'Account open',
      tag: 'zz-menu',
      settings: { serviceArea: 'this account', items: [{ account: 'a' }] },
      html: '<zz-icon service-area-name="b"></zz-icon>',
      inner: { one: { serviceAreaName: 'c' } },
    });
  });
});
