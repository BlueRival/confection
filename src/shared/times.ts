// Reading and writing times of day, for every element that takes one, in the language of the page.
import { plainDigits, timeText, usesHalfDays } from './language/formats';
import { textOf } from './language/language';

export interface TimeReading {
  value: string;
  problem: string;
}

export const pad = (n: number): string => String(n).padStart(2, '0');

// "09:30" -> "9:30 a.m." in English, "9:30" in Spanish.
export const formatTime = (value: string | null | undefined, language: string): string => timeText(language, value);

export const toMinutes = (value: string): number => {
  const [h = Number.NaN, m = Number.NaN] = value.split(':').map(Number);
  return h * 60 + m;
};

// Typed text made plain to read: digits 0 to 9, lower case, no dots or spaces.
const plain = (language: string, text: string): string => plainDigits(text).toLowerCase().replace(/\./g, '').replace(/\s+/g, '');

// The words a time may hold, read in the language of the page.
const WORDS = ['am', 'pm', 'noon', 'midnight'] as const;

// The problem of a time that could not be read, with an example in the language.
const badTime = (language: string): TimeReading => {
  const half = usesHalfDays(language);
  const words = { am: textOf(language, 'am'), pm: textOf(language, 'pm'), example: formatTime('09:30', language) };
  return { value: '', problem: textOf(language, half ? 'timeFormatHalfDays' : 'timeFormatWholeDay', words) };
};

// Reads "9:30 a.m.", "9:30am", "930p", "9 pm", "21:15", "noon", and "midnight", and the same in the words and digits of the language. Returns
// { value, problem }, where value is "HH:mm" in 24 hours. Where the clock of the language counts 12 hours, text with an hour from 1 to 12 and no
// a.m. or p.m. is ambiguous and is a problem.
export const parseTime = (text: string | null | undefined, language: string): TimeReading => {
  let t = plain(language, String(text ?? ''));
  if (!t) {
    return { value: '', problem: '' };
  }
  // Longest word first, so a short word inside a longer one (the Arabic a.m. inside its midnight) does not break the longer one.
  const words = WORDS.map((key) => ({ key, word: plain(language, textOf(language, key)) })).toSorted((a, b) => b.word.length - a.word.length);
  for (const { key, word } of words) {
    if (word) {
      t = t.replace(word, key);
    }
  }
  if (t === 'noon') {
    return { value: '12:00', problem: '' };
  }
  if (t === 'midnight') {
    return { value: '00:00', problem: '' };
  }
  const m = /^(am|pm)?(\d{1,2})(?::?(\d{2}))?(a|p|am|pm)?$/.exec(t);
  if (!m) {
    return badTime(language);
  }
  return readHour(language, Number(m[2]), m[3] ? Number(m[3]) : 0, m[1] ?? m[4]);
};

// The time of an hour and minute, with the half of the day when one was typed.
const readHour = (language: string, typed: number, minute: number, meridiem: string | undefined): TimeReading => {
  if (minute > 59) {
    return badTime(language);
  }
  let hour = typed;
  if (meridiem) {
    if (hour < 1 || hour > 12) {
      return badTime(language);
    }
    hour = (hour % 12) + (meridiem.startsWith('p') ? 12 : 0);
  } else if (hour > 23) {
    return badTime(language);
  } else if (hour >= 1 && hour <= 12 && usesHalfDays(language)) {
    const example = `${hour}:${pad(minute)} ${textOf(language, 'am')}`;
    return { value: '', problem: textOf(language, 'timeNeedsHalf', { am: textOf(language, 'am'), pm: textOf(language, 'pm'), example }) };
  }
  return { value: `${pad(hour)}:${pad(minute)}`, problem: '' };
};
