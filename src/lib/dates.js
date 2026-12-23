/** All dates are saved as plain text like "2026-12-23" in the student's own time zone. */
const pad = (n) => String(n).padStart(2, '0');

export const toKey = (d = new Date()) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function fromKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** 1 = Monday ... 7 = Sunday */
export const weekdayOf = (key) => fromKey(key).getDay() || 7;

export const daysUntil = (key, today = toKey()) =>
  Math.round((fromKey(key) - fromKey(today)) / 86400000);

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const showDate = (key) =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(fromKey(key));

export const showLongDate = (key) =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(fromKey(key));

export function showTime(time) {
  if (!time) return '';
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'am' : 'pm'}`;
}

export const clockOf = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

export function dueLabel(key, today = toKey()) {
  const n = daysUntil(key, today);
  if (n < -1) return `${-n} days late`;
  if (n === -1) return '1 day late';
  if (n === 0) return 'Due today';
  if (n === 1) return 'Due tomorrow';
  return `${n} days left`;
}
