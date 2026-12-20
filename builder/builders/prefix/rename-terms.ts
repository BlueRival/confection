// The words of a config in the source of the library. The source is written with two words that are part of names: `account`, the word for whom a
// service is run for, and `site`, the word for what an identifier names. A config with other words gets a copy of the source with both renamed, in
// the names only: a setting, an attribute, a part, a class, a tag, a file, and a value of an email template. A sentence is left as it is.
// Decided here, without a file.

/** The two words, as a config gives them: lower case words with one space between them. */
export interface Terms {
  readonly tenant: string;
  readonly identifier: string;
}

/** The words the source is written with. */
export const SOURCE_TERMS: Terms = { tenant: 'account', identifier: 'site' };

const wordsOf = (text: string): readonly string[] => text.split(' ');
const capitalized = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1);
const kebab = (text: string): string => wordsOf(text).join('-');
const snake = (text: string): string => wordsOf(text).join('_');
const pascal = (text: string): string => wordsOf(text).map(capitalized).join('');
const camel = (text: string): string =>
  wordsOf(text)
    .map((word, index) => (index === 0 ? word : capitalized(word)))
    .join('');

/** True when a config has a word that the source is not written with. */
export const hasTermRenames = (terms: Terms): boolean => terms.tenant !== SOURCE_TERMS.tenant || terms.identifier !== SOURCE_TERMS.identifier;

// Each form in which the word for the account is part of a name, with what it becomes. `$1` and `$2` are the text kept around the word.
function tenantForms(word: string): readonly (readonly [RegExp, string])[] {
  return [
    // The element of a class: `cf-app-header__account`.
    [/(__)account\b/g, `$1${snake(word)}`],
    // The class of the user menu, and the class of the email header: `identity-account`, `account-name`.
    [/(identity-)account\b/g, `$1${kebab(word)}`],
    [/\baccount(-name)\b/g, `${kebab(word)}$1`],
    // The settings, where they are declared, read and set: `accountName`, `@Prop() account`, `this.account`, ` account={`.
    [/\baccount(Name)\b/g, `${camel(word)}$1`],
    [/(@Prop\([^)]*\) )account\b/g, `$1${camel(word)}`],
    [/(this\.)account\b/g, `$1${camel(word)}`],
    [/(\s)account(=\{)/g, `$1${camel(word)}$2`],
    // The part, where it is set and where it is documented.
    [/(part=")account(")/g, `$1${kebab(word)}$2`],
    [/(@part )account\b/g, `$1${kebab(word)}`],
    // The value of an email template: `{{account}}`, `{{footer.account}}`.
    [/(\{\{(?:footer\.)?)account(\}\})/g, `$1${camel(word)}$2`],
  ];
}

// The name of the identifier in a tag, a class or a file. The element of a class may follow it: `cf-site-identifier__inner`.
const IDENTIFIER_NAME = /\bsite(-identifier)(?![A-Za-z0-9])/g;

// The forms in which the word for the identifier is part of a name: the tag, the classes and the files, the name of the component, and its label.
function identifierForms(word: string): readonly (readonly [RegExp, string])[] {
  return [
    [IDENTIFIER_NAME, `${kebab(word)}$1`],
    [/\bSite(Identifier)\b/g, `${pascal(word)}$1`],
    [/(aria-label=")Site( identifier")/g, `$1${capitalized(word)}$2`],
  ];
}

const applied = (text: string, forms: readonly (readonly [RegExp, string])[]): string =>
  forms.reduce((result, [form, to]) => result.replace(form, to), text);

/** The text of a source file in the words of a config. */
export function renameTerms(text: string, terms: Terms): string {
  const tenant = terms.tenant === SOURCE_TERMS.tenant ? text : applied(text, tenantForms(terms.tenant));
  return terms.identifier === SOURCE_TERMS.identifier ? tenant : applied(tenant, identifierForms(terms.identifier));
}

/** The path of a source file in the words of a config: a folder and a file named after the identifier take its word. */
export const renameTermPath = (relative: string, terms: Terms): string => relative.replace(IDENTIFIER_NAME, `${kebab(terms.identifier)}$1`);
