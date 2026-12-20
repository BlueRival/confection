// Times of day read as the user types them, in the language of the page.
import { describe, expect, it } from 'vitest';
import { parseTime } from './times.ts';

const value =
  (language: string) =>
  (text: string): string =>
    parseTime(text, language).value;

describe('a typed time', () => {
  it('is read with a.m. or p.m. in any spelling, and as noon or midnight', () => {
    expect(['9:30 a.m.', '9:30am', '930p', '9 PM', '21:15', 'noon', 'midnight', '12 am'].map(value('en'))).toEqual([
      '09:30',
      '09:30',
      '21:30',
      '21:00',
      '21:15',
      '12:00',
      '00:00',
      '00:00',
    ]);
  });

  it('needs a.m. or p.m. where the clock counts 12 hours, and not where it counts 24', () => {
    expect(parseTime('9:30', 'en')).toEqual({ value: '', problem: 'Add a.m. or p.m. to the time, for example 9:30 a.m.' });
    expect(['9:30', '21:30'].map(value('es'))).toEqual(['09:30', '21:30']);
  });

  it('states how to write a time when it cannot be read, and nothing when it is empty', () => {
    expect([
      parseTime('soon', 'en').problem,
      parseTime('25:00', 'es').problem,
      parseTime('9:75 pm', 'en').problem,
      parseTime('13 pm', 'en').problem,
    ]).toEqual([
      'Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.',
      'Enter a time in the format h:mm, for example 9:30',
      'Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.',
      'Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.',
    ]);
    expect(parseTime('  ', 'en')).toEqual({ value: '', problem: '' });
  });
});
