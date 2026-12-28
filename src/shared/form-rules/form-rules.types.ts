// The rules of a form as a page writes them.

/** One text or file that a field sends. */
export type AnswerPart = string | File;
/** What a field sends: one text or file, or a list when it sends more than one. A field that sends nothing has an empty text. */
export type Answer = AnswerPart | readonly AnswerPart[];
/** The answers of a form by the names they are sent under. */
export type Answers = Readonly<Record<string, Answer>>;

/** A limit of an answer: a number, a date such as 2026-10-30, a time such as 14:30, or the answer of another field. */
export type Limit = number | string | { readonly field: string };

/** What a condition wants of one answer: a value, one of a list of values, `true` for any answer, `false` for none, or a comparison. */
export type Wanted =
  | string
  | number
  | boolean
  | readonly (string | number)[]
  | { readonly min?: Limit; readonly max?: Limit; readonly not?: string | number | readonly (string | number)[] };

/** The answers that other fields must have. All names of an object must hold, and one object of a list. */
export type Condition = Readonly<Record<string, Wanted>> | readonly Readonly<Record<string, Wanted>>[] | ((answers: Answers) => boolean);

/** The rules that can have a message of their own. */
export type RuleName = 'required' | 'minLength' | 'maxLength' | 'min' | 'max' | 'after' | 'before' | 'format' | 'pattern' | 'same' | 'check';

/** A check of the page: it gives what is wrong as a text, and an empty text when nothing is. It can give a promise, for a question to a server. */
export type AnswerCheck = (answer: Answer, answers: Answers) => string | Promise<string>;

/** The rules of one field, or of a group of fields. An empty answer meets every rule except `required`. */
export interface FieldRules {
  /** The field must have an answer: always, or while a condition holds. */
  readonly required?: boolean | Condition;
  /** The field or the group is shown only while the condition holds. Otherwise it is not checked and not sent. */
  readonly show?: Condition;
  /** The field or the group cannot be used while the condition holds. It is then not checked and not sent. */
  readonly disabled?: Condition;
  readonly minLength?: number;
  readonly maxLength?: number;
  readonly min?: Limit;
  readonly max?: Limit;
  readonly after?: Limit;
  readonly before?: Limit;
  readonly format?: 'email' | 'url';
  /** A regular expression that the whole text must match. */
  readonly pattern?: string;
  /** The name of the field that must have the same answer. */
  readonly same?: string;
  readonly check?: AnswerCheck;
  /** Takes the place of the standard message: one text, or a text for each rule. */
  readonly message?: string | Readonly<Partial<Record<RuleName, string>>>;
}

/** The rules of a form, by the name of a field or of a group. */
export type FormRules = Readonly<Record<string, FieldRules>>;
