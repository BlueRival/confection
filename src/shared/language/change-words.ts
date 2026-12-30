// The direction of a change in words, for a screen reader: what the shape before the amount says to the eye.
import type { ChangeDirection } from '../setting-types';
import { textOf } from './language';

const WORDS = { increase: 'increase', decrease: 'decrease', none: 'noChange' } as const;

/** The word for a direction in the language of the page, with the space that parts it from the amount. */
export const changeWord = (host: HTMLElement, direction: ChangeDirection): string => `${textOf(host, WORDS[direction])} `;
