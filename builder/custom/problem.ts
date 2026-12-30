// A problem in the folder of a custom component, as the person who writes it reads it: the file, the line when it is known, and what is wrong.

/** One problem of one file. */
export interface FileProblem {
  readonly file: string;
  readonly line?: number;
  readonly message: string;
}

/** The problem as one line of text, in the form that an editor opens at the place. */
export const lineOf = ({ file, line, message }: FileProblem): string => `${file}${line === undefined ? '' : `:${line}`}: ${message}`;
