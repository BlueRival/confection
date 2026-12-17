// Dates, times and numbers written and read in the language of the page.
import { describe, expect, it } from 'vitest';
import { dateOrder, dateText, numberFormat, plainDigits, timeText, usesHalfDays } from './formats.ts';

describe('a date in a language', () => {
  it('is written in the words and order of the language, and in English for a code that is no language', () => {
    expect(['en', 'es', 'ja', 'x-pirate'].map((language) => dateText(language, '2026-10-30', 'long')))
      .toEqual(['October 30, 2026', '30 de octubre de 2026', '2026年10月30日', 'October 30, 2026']);
  });

  it('is the text itself when it is no ISO date, so a label such as "Sprint 4" or 7 is kept', () => {
    expect([dateText('en', 'Sprint 4', 'long'), dateText('en', null, 'long'), dateText('en', 7, 'long')]).toEqual(['Sprint 4', '', '7']);
  });

  it('is typed in the order of the language', () => {
    expect(['en', 'es', 'ja', 'hi'].map((language) => dateOrder(language).order.join(' ')))
      .toEqual(['month day year', 'day month year', 'year month day', 'day month year']);
  });
});

describe('digits', () => {
  it('of any numbering system, and the direction marks around them, read as the digits 0 to 9', () => {
    expect([plainDigits('\u200f\u0663\u0660/\u0661\u0660'), plainDigits('\u0969\u0966'), plainDigits('\uff13\uff10'), plainDigits('30/10')]).toEqual(['30/10', '30', '30', '30/10']);
  });

  it('are grouped as the language groups them', () => {
    expect(['en', 'es', 'hi'].map((language) => numberFormat(language).format(1234567))).toEqual(['1,234,567', '1.234.567', '12,34,567']);
  });
});

describe('a time of day', () => {
  it('is written with a.m. and p.m. where the clock of the language counts 12 hours, and in 24 hours elsewhere', () => {
    expect([timeText('en', '09:30'), timeText('en', '21:05'), timeText('es', '21:05'), timeText('ja', '09:30'), timeText('en', 'soon')])
      .toEqual(['9:30 a.m.', '9:05 p.m.', '21:05', '9:30', '']);
    expect([timeText('en', '21:00', 'hour'), timeText('es', '21:00', 'hour')]).toEqual(['9 p.m.', '21']);
    expect(['en', 'es', 'ja', 'hi', 'ar'].map(usesHalfDays)).toEqual([true, false, false, true, true]);
  });
});
