// The text of the formats, and the readers made from it.
import { describe, expect, it } from 'vitest';
import { FORMAT_PRESETS, FORMAT_THOUSANDS, FORMAT_TIMES, formatsText } from '../../../builder/config/formats.ts';
import { parseConfig } from '../../../builder/config/parse-config.ts';
import { localesOf, readFormats, readerFor } from './reader.ts';

describe('the text of the formats', () => {
  it('gives the last word to the later part, and a preset takes the place of everything before it', () => {
    expect(readFormats('uk; currency: EUR')).toMatchObject({ date: 'DD/MM/YYYY', currency: 'EUR' });
    expect(readFormats('date: D MMM YYYY; us').date).toBe('MM/DD/YYYY');
  });

  it('leaves out what does not exist', () => {
    const wrong = [
      '',
      'mars',
      'uk: 1',
      'constructor',
      'toString: 1',
      'date: YYYY',
      'date: DD/DD/YYYY',
      'time: noon',
      'decimal: x',
      'thousands: toString',
    ];
    const more = ['weekStart: someday', 'currency: dollars', 'fiscalYearStart: Juli', 'units: feet'];
    expect([...wrong, ...more].map(readFormats)).toEqual([...wrong, ...more].map(() => ({})));
  });

  it('reads every value that the brand file may hold, so the two never differ', () => {
    expect(FORMAT_PRESETS.filter((preset) => readFormats(preset).region === undefined)).toEqual([]);
    expect(FORMAT_TIMES.map((time) => readFormats(`time: ${time}`).time)).toEqual(FORMAT_TIMES);
    expect(FORMAT_THOUSANDS.filter((mark) => readFormats(`thousands: ${mark}`).thousands === undefined)).toEqual([]);
    const { formats } = parseConfig({
      formats: { preset: 'uk', date: 'D MMM YYYY', decimal: ',', weekStart: 'saturday', currency: 'CAD', fiscalYearStart: 'July', units: 'us' },
    });
    expect(readFormats(formatsText(formats))).toMatchObject({
      region: 'GB',
      date: 'D MMM YYYY',
      time: '24h',
      decimal: ',',
      weekStart: 'saturday',
      currency: 'CAD',
      fiscalYearStart: 7,
      units: 'us',
    });
  });
});

describe('a reader', () => {
  it('is one and the same for one language and one text', () => {
    expect(readerFor('en', 'uk')).toBe(readerFor('en', 'uk'));
    expect(readerFor('en', 'uk')).not.toBe(readerFor('en', 'us'));
  });

  it('writes a language in the region of its preset, and a code that is no language in English', () => {
    expect([localesOf(readerFor('en', 'uk')), localesOf(readerFor('zh-Hant-TW', 'us')), localesOf(readerFor('not a code!', 'uk'))]).toEqual([
      ['en-GB', 'en'],
      ['zh-Hant-US', 'en'],
      ['en'],
    ]);
  });
});
