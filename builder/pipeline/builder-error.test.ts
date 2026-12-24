import { expect, it } from 'vitest';
import { BuilderError, messageOf } from './builder-error.ts';

it('gives the message of an error, and the text of anything else that was thrown', () => {
  expect([messageOf(new BuilderError('no font')), messageOf('stopped')]).toEqual(['no font', 'stopped']);
});
