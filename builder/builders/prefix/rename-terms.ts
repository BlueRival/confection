// The word of a config in the source of the library. The source uses the word `account` for whom a service is run, and
// that word is part of names. A config with another word gets a copy of the source with it renamed, in the names only: a setting, an attribute, a part, a class, and a value
// of an email template. A sentence is left as it is.
// Decided here, without a file.

/** The word, as a config gives it: lower case words with one space between them. */
export interface Terms {
  readonly tenant: string;
}

/** The word the source is written with. */
export const SOURCE_TERMS: Terms = { tenant: 'account' };

const wordsOf = (text: string): readonly string[] => text.split(' ');
const capitalized = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1);
const kebab = (text: string): string => wordsOf(text).join('-');
const snake = (text: string): string => wordsOf(text).join('_');
const camel = (text: string): string =>
  wordsOf(text)
    .map((word, index) => (index === 0 ? word : capitalized(word)))
    .join('');

/** True when a config has a word that the source is not written with. */
export const hasTermRenames = (terms: Terms): boolean => terms.tenant !== SOURCE_TERMS.tenant;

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

const applied = (text: string, forms: readonly (readonly [RegExp, string])[]): string =>
  forms.reduce((result, [form, to]) => result.replace(form, to), text);

/** The text of a source file in the words of a config. */
export function renameTerms(text: string, terms: Terms): string {
  return terms.tenant === SOURCE_TERMS.tenant ? text : applied(text, tenantForms(terms.tenant));
}
