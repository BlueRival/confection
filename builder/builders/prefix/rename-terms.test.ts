import { describe, expect, it } from 'vitest';
import { SOURCE_TERMS, hasTermRenames, renameTermPath, renameTerms } from './rename-terms.ts';

const TERMS = { tenant: 'service area', identifier: 'county' };

describe('renameTerms', () => {
  it.each([
    ['the element of a class', '.cf-app-header__account {', '.cf-app-header__service_area {'],
    ['the class of the user menu', 'cf-user-menu__identity-account', 'cf-user-menu__identity-service-area'],
    ['the class of the email header', 'class="account-name"', 'class="service-area-name"'],
    ['a setting with a longer name', "@Prop() accountName = '';", "@Prop() serviceAreaName = '';"],
    ['a setting where it is declared', "@Prop() account = '';", "@Prop() serviceArea = '';"],
    ['a setting with options where it is declared', "@Prop({ reflect: true }) account = '';", "@Prop({ reflect: true }) serviceArea = '';"],
    ['a setting where it is read', '{this.account}', '{this.serviceArea}'],
    ['a setting where it is set', '<x-y account={name}>', '<x-y serviceArea={name}>'],
    ['a part', '<p part="account">', '<p part="service-area">'],
    ['a documented part', ' * @part account - The name.', ' * @part service-area - The name.'],
    ['a value of an email template', '{{account}} {{footer.account}}', '{{serviceArea}} {{footer.serviceArea}}'],
    ['the tag of the identifier', '<cf-site-identifier>', '<cf-county-identifier>'],
    ['a class of the identifier', '.cf-site-identifier__inner', '.cf-county-identifier__inner'],
    ['the name of the component', 'class SiteIdentifier {', 'class CountyIdentifier {'],
    ['the label of the identifier', 'aria-label="Site identifier"', 'aria-label="County identifier"'],
  ])('renames %s', (_what, from, to) => {
    expect(renameTerms(from, TERMS)).toBe(to);
  });

  it.each([
    ['a sentence', 'The account button opens the account menu.'],
    ['a longer word', 'accounting, accounts, website-identifier'],
    ['another template value', '{{accountant}}'],
  ])('leaves %s as it is', (_what, text) => {
    expect(renameTerms(text, TERMS)).toBe(text);
  });

  it('renames one word and leaves the other when only one differs', () => {
    expect(renameTerms('this.account <cf-site-identifier>', { ...SOURCE_TERMS, identifier: 'campus' })).toBe('this.account <cf-campus-identifier>');
    expect(renameTerms('this.account <cf-site-identifier>', { ...SOURCE_TERMS, tenant: 'customer' })).toBe('this.customer <cf-site-identifier>');
  });

  it('gives the text back for the words of the source', () => {
    expect(renameTerms('this.account <cf-site-identifier>', SOURCE_TERMS)).toBe('this.account <cf-site-identifier>');
  });
});

describe('renameTermPath', () => {
  it('renames the folder and the file of the identifier', () => {
    expect(renameTermPath('brand-identity/site-identifier/site-identifier.types.ts', TERMS)).toBe(
      'brand-identity/county-identifier/county-identifier.types.ts',
    );
  });

  it('leaves every other path', () => {
    expect(renameTermPath('navigation/app-footer/app-footer.tsx', TERMS)).toBe('navigation/app-footer/app-footer.tsx');
  });
});

describe('hasTermRenames', () => {
  it.each([
    [SOURCE_TERMS, false],
    [{ ...SOURCE_TERMS, tenant: 'customer' }, true],
    [{ ...SOURCE_TERMS, identifier: 'campus' }, true],
  ])('%o: %s', (terms, expected) => {
    expect(hasTermRenames(terms)).toBe(expected);
  });
});
