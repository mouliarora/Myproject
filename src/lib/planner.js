/** Calculations only. No React in this file, so it is easy to read and test. */
import { weekdayOf } from './dates';

export const STATUSES = {
  present: { label: 'Present', short: 'Present' },
  absent: { label: 'Absent', short: 'Absent' },
  excused: { label: 'Excused', short: 'Excused' },
  cancelled: { label: 'No class', short: 'No class' },
};

/** Excused and cancelled classes do not change the percentage. */
export function attendanceFor(subject, records) {
  let attended = Number(subject.openAttended) || 0;
  let held = Number(subject.openHeld) || 0;
  for (const r of records) {
    if (r.subjectId !== subject.id) continue;
    if (r.status === 'present') attended += 1;
    if (r.status === 'present' || r.status === 'absent') held += 1;
  }
  return { attended, held, percent: held ? Math.floor((attended * 1000) / held) / 10 : null };
}

/** Whole numbers are compared, so 74.96% is never treated as 75%. */
export function attendanceAdvice({ attended, held }, target) {
  if (!held) return { state: 'none', text: 'No classes marked yet' };
  const gap = target * held - 100 * attended;
  if (gap > 0) {
    if (target >= 100) return { state: 'low', text: '100% can no longer be reached' };
    const need = Math.ceil(gap / (100 - target));
    return { state: 'low', count: need, text: `Attend the next ${need} ${need === 1 ? 'class' : 'classes'} to reach ${target}%` };
  }
  const miss = Math.floor(-gap / target);
  return miss
    ? { state: 'safe', count: miss, text: `You can miss ${miss} ${miss === 1 ? 'class' : 'classes'} and stay at ${target}%` }
    : { state: 'edge', count: 0, text: `Missing the next class would take you below ${target}%` };
}

export function topicProgress(topics, subjectId) {
  const mine = topics.filter((t) => t.subjectId === subjectId);
  const done = mine.filter((t) => t.done).length;
  return { done, total: mine.length, percent: mine.length ? Math.round((done / mine.length) * 100) : 0 };
}

/** Classes on one date: the weekly timetable plus anything already marked that day. */
export function classesOn(date, slots, records) {
  const marked = records.filter((r) => r.date === date);
  const fromTimetable = slots
    .filter((s) => s.day === weekdayOf(date))
    .map((s) => ({
      key: s.id, slotId: s.id, subjectId: s.subjectId, start: s.start, end: s.end, room: s.room,
      record: marked.find((r) => r.slotId === s.id) || null,
    }));
  const extra = marked
    .filter((r) => !fromTimetable.some((c) => c.slotId === r.slotId))
    .map((r) => ({ key: r.id, slotId: r.slotId, subjectId: r.subjectId, start: r.start, end: r.end, room: '', extra: true, record: r }));
  return [...fromTimetable, ...extra].sort((a, b) => (a.start || '99').localeCompare(b.start || '99'));
}

const RANK = { high: 0, medium: 1, low: 2 };
export const byDue = (a, b) => a.due.localeCompare(b.due) || RANK[a.priority] - RANK[b.priority];

export function overlaps(slot, slots) {
  return slots.find((s) => s.id !== slot.id && s.day === slot.day && s.start < slot.end && slot.start < s.end);
}
