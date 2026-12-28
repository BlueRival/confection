// Reading and writing a date with a time, as the native datetime-local input has it: "2026-10-30T09:30".
import { formatLong, isValidISO } from '../../../shared/dates';
import { formatTime } from '../../../shared/times';
import { textOf } from '../../../shared/language/language';
import type { Audience } from '../../../shared/language/reader';

export interface DateAndTime {
  readonly date: string;
  readonly time: string;
}

const NOTHING: DateAndTime = { date: '', time: '' };

// "2026-10-30T09:30" -> its date and its time. Seconds are left out. A date alone is read too. Any other text gives neither.
export const splitDateTime = (text: string | null | undefined): DateAndTime => {
  const found = /^(\d{4}-\d{2}-\d{2})(?:T((?:[01]\d|2[0-3]):[0-5]\d)(?::\d{2})?)?$/.exec(text ?? '');
  return found && isValidISO(found[1]) ? { date: found[1] ?? '', time: found[2] ?? '' } : NOTHING;
};

export const joinDateTime = ({ date, time }: DateAndTime): string => (date && time ? `${date}T${time}` : '');

// "October 30, 2026, 9:30 a.m." in English. A date or a time alone is written alone.
export const formatDateTime = ({ date, time }: DateAndTime, reader: Audience): string => {
  const [day, hour] = [formatLong(date, reader), formatTime(time, reader)];
  return day && hour ? textOf(reader, 'dateAtTime', { date: day, time: hour }) : day || hour;
};
