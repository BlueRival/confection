// Reading and writing times of day, for every element that takes one.

export interface TimeReading {
  value: string;
  problem: string;
}

export const pad = (n: number): string => String(n).padStart(2, '0');

// "09:30" -> "9:30 a.m."
export const formatTime = (value: string | null | undefined): string => {
  const m = /^(\d{2}):(\d{2})$/.exec(value ?? '');
  if (!m) return '';
  const hour = Number(m[1]);
  return `${hour % 12 || 12}:${m[2]} ${hour < 12 ? 'a.m.' : 'p.m.'}`;
};

export const toMinutes = (value: string): number => {
  const [h = Number.NaN, m = Number.NaN] = value.split(':').map(Number);
  return h * 60 + m;
};

const BAD_TIME = 'Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.';

// Reads "9:30 a.m.", "9:30am", "930p", "9 pm", "21:15", "noon", and "midnight". Returns { value, problem }, where value is
// "HH:mm" in 24 hours. Text with an hour from 1 to 12 and no a.m. or p.m. is ambiguous and is a problem.
export const parseTime = (text: string | null | undefined): TimeReading => {
  const t = String(text ?? '').trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, '');
  if (!t) return { value: '', problem: '' };
  if (t === 'noon') return { value: '12:00', problem: '' };
  if (t === 'midnight') return { value: '00:00', problem: '' };
  const bad = { value: '', problem: BAD_TIME };
  const m = /^(\d{1,2})(?::?(\d{2}))?(a|p|am|pm)?$/.exec(t);
  if (!m) return bad;
  let hour = Number(m[1]);
  const minute = m[2] ? Number(m[2]) : 0;
  const meridiem = m[3];
  if (minute > 59) return bad;
  if (meridiem) {
    if (hour < 1 || hour > 12) return bad;
    hour = (hour % 12) + (meridiem.startsWith('p') ? 12 : 0);
  } else if (hour > 23) {
    return bad;
  } else if (hour >= 1 && hour <= 12) {
    return { value: '', problem: `Add a.m. or p.m. to the time, for example ${hour}:${pad(minute)} a.m.` };
  }
  return { value: `${pad(hour)}:${pad(minute)}`, problem: '' };
};
