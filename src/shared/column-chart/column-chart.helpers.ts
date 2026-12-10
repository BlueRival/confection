export const FONT = 13;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

// An ISO date becomes "Oct 1" on the axis and "Thu, Oct 1, 2026" in the tooltip and table. Any other label is used as is.
export const short = (label: unknown): string => {
  const m = ISO_DATE.exec(String(label));
  return m ? `${MONTHS[Number(m[2]) - 1] ?? ''} ${Number(m[3])}` : String(label);
};

export const long = (label: unknown): string => {
  const m = ISO_DATE.exec(String(label));
  if (!m) return String(label);
  const day = WEEKDAYS[new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))).getUTCDay()] ?? '';
  return `${day}, ${short(label)}, ${m[1]}`;
};
