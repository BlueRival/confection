import type { TokenRoles } from '../../pipeline/token-roles.ts';

/** A contrast guarantee that does not hold. A pair of tokens carries its mode, its two tokens, and the least ratio; a ramp guarantee carries its rule, its family, and what is wrong. */
export type ContrastFailure =
  | { readonly ramp: true; readonly rule: string; readonly family: string; readonly detail: string }
  | {
      readonly ramp?: undefined;
      readonly mode: 'light' | 'dark';
      readonly fg: string;
      readonly bg: string;
      readonly min: number;
      readonly optional: boolean;
      readonly fgHex: string | null;
      readonly bgHex: string | null;
      readonly ratio: number;
      readonly missing?: true;
    };

/** The failures in the token files that the engines wrote (their text by path): the pairs that the roles of the template name, below their least contrast, and the ramp guarantees that do not hold. */
export function checkContrast(files: ReadonlyMap<string, string>, roles: TokenRoles): ContrastFailure[];

/** The sentence that says what a failure is. */
export function describeFailure(failure: ContrastFailure): string;
