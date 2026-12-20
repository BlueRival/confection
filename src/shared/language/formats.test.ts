// Dates, times and numbers written and read in the language of the page.
import { describe, expect, it } from 'vitest';
import { dateOrder, dateText, firstDayOfWeek, numberFormat, plainDigits, readNumber, timeText, usesHalfDays } from './formats.ts';

describe('a date in a language', () => {
  it('is written in the words and order of the language, and in English for a code that is no language', () => {
    expect(['en', 'es', 'ja', 'x-pirate'].map((language) => dateText(language, '2026-10-30', 'long'))).toEqual([
      'October 30, 2026',
      '30 de octubre de 2026',
      '2026年10月30日',
      'October 30, 2026',
    ]);
  });

  it('is the text itself when it is no ISO date, so a label such as "Sprint 4" or 7 is kept', () => {
    expect([dateText('en', 'Sprint 4', 'long'), dateText('en', null, 'long'), dateText('en', 7, 'long')]).toEqual(['Sprint 4', '', '7']);
  });

  it('is typed in the order of the language', () => {
    expect(['en', 'es', 'ja', 'hi'].map((language) => dateOrder(language).order.join(' '))).toEqual([
      'month day year',
      'day month year',
      'year month day',
      'day month year',
    ]);
  });
});

describe('digits', () => {
  it('of any numbering system, and the direction marks around them, read as the digits 0 to 9', () => {
    expect([plainDigits('\u200f\u0663\u0660/\u0661\u0660'), plainDigits('\u0969\u0966'), plainDigits('\uff13\uff10'), plainDigits('30/10')]).toEqual([
      '30/10',
      '30',
      '30',
      '30/10',
    ]);
  });

  it('are grouped as the language groups them', () => {
    expect(['en', 'es', 'hi'].map((language) => numberFormat(language).format(1234567))).toEqual(['1,234,567', '1.234.567', '12,34,567']);
  });
});

describe('a number typed in a language', () => {
  it('is read with the decimal mark and the group mark of the language', () => {
    expect(['12.5', '1,250', '1,250.75', '-3', '.5'].map((text) => readNumber('en', text))).toEqual([12.5, 1250, 1250.75, -3, 0.5]);
    expect(['12,5', '1.250', '1.250,75', '1250,75'].map((text) => readNumber('es', text))).toEqual([12.5, 1250, 1250.75, 1250.75]);
  });

  it('takes a point as the decimal mark where it is not the group mark, and any space as a space that groups', () => {
    expect(['12.5', '12,5', '1 250,5', '1\u202f250'].map((text) => readNumber('fr', text))).toEqual([12.5, 12.5, 1250.5, 1250]);
  });

  it('is read in the digits and marks of the language', () => {
    expect(readNumber('ar-EG', '\u0661\u066c\u0662\u0665\u0660\u066b\u0665')).toBe(1250.5);
  });

  it('is not a number when the marks are in the wrong places', () => {
    expect(['12,5', '1,25,0', '1.2.3', '12a', '', '-', ',', '1,2'].map((text) => readNumber('en', text))).toEqual(Array(8).fill(Number.NaN));
    expect(['1.25', '12,5,0'].map((text) => readNumber('es', text))).toEqual([Number.NaN, Number.NaN]);
  });
});

describe('a week', () => {
  it('starts on the day the language and region start it, counted from Sunday as 0', () => {
    expect(['en', 'en-GB', 'es', 'ar', 'not a code!'].map(firstDayOfWeek)).toEqual([0, 1, 1, 6, 0]);
  });
});

describe('a time of day', () => {
  it('is written with a.m. and p.m. where the clock of the language counts 12 hours, and in 24 hours elsewhere', () => {
    expect([timeText('en', '09:30'), timeText('en', '21:05'), timeText('es', '21:05'), timeText('ja', '09:30'), timeText('en', 'soon')]).toEqual([
      '9:30 a.m.',
      '9:05 p.m.',
      '21:05',
      '9:30',
      '',
    ]);
    expect([timeText('en', '21:00', 'hour'), timeText('es', '21:00', 'hour')]).toEqual(['9 p.m.', '21']);
    expect(['en', 'es', 'ja', 'hi', 'ar'].map(usesHalfDays)).toEqual([true, false, false, true, true]);
  });
});
