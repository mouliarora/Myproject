import React, { useState } from 'react';
import { Field, SubjectSelect } from '../ui/Field';
import { Button } from '../ui/Button';
import { useCampus } from '../../store/CampusStore';
import { DAYS, showTime } from '../../lib/dates';
import { overlaps } from '../../lib/planner';
import { cn } from '../../lib/utils';

export function SlotForm({ item, day = 1, onDone }) {
  const { data, addMany, update, say, subject } = useCampus();
  const [form, setForm] = useState(item || { subjectId: data.subjects[0].id, start: '09:00', end: '10:00', room: '' });
  const [days, setDays] = useState([item ? item.day : day]);
  const [error, setError] = useState({});
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const pick = (d) =>
    setDays(item ? [d] : days.includes(d) ? days.filter((x) => x !== d) : [...days, d]);

  const clash = form.start < form.end
    ? days.map((d) => overlaps({ id: item?.id, day: d, start: form.start, end: form.end }, data.slots)).find(Boolean)
    : null;

  const save = (e) => {
    e.preventDefault();
    const bad = {};
    if (!days.length) bad.days = 'Choose at least one day';
    if (!form.start) bad.start = 'Choose a start time';
    if (!form.end) bad.end = 'Choose an end time';
    else if (form.end <= form.start) bad.end = `Must be after ${showTime(form.start)}`;
    setError(bad);
    if (Object.keys(bad).length) return;
    const values = { subjectId: form.subjectId, start: form.start, end: form.end, room: form.room.trim() };
    if (item) update('slots', item.id, { ...values, day: days[0] });
    else addMany('slots', days.map((d) => ({ ...values, day: d })));
    say(item ? 'Class updated' : days.length > 1 ? `${days.length} classes added` : 'Class added');
    onDone();
  };

  return (
    <form onSubmit={save} noValidate className="mb-6 grid gap-4 rounded-3xl border border-ink-line bg-surface p-5 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
      <fieldset className="sm:col-span-2 lg:col-span-4">
        <legend className="mb-1 text-[13px] font-semibold text-ink-soft">
          {item ? 'Day' : 'Days this class happens (choose one or more)'}
        </legend>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((name, i) => (
            <button
              key={name} type="button" aria-pressed={days.includes(i + 1)} aria-label={name} onClick={() => pick(i + 1)}
              className={cn('h-11 rounded-xl border px-3.5 text-[15px] font-medium ch-focus-ring', days.includes(i + 1) ? 'border-ink bg-butter text-ink' : 'border-ink-lineStrong bg-surface text-ink-soft hover:bg-surface-tint')}
            >
              {name.slice(0, 3)}
            </button>
          ))}
        </div>
        {error.days && <p className="mt-1 text-[13px] font-semibold text-peach-deep">{error.days}</p>}
      </fieldset>
      <Field label="Subject"><SubjectSelect subjects={data.subjects} value={form.subjectId} onChange={set('subjectId')} /></Field>
      <Field label="Starts at" error={error.start}><input type="time" value={form.start} onChange={set('start')} /></Field>
      <Field label="Ends at" error={error.end}><input type="time" value={form.end} onChange={set('end')} /></Field>
      <Field label="Room (optional)"><input value={form.room} maxLength={40} onChange={set('room')} placeholder="Room 204" /></Field>
      {clash && (
        <p className="text-[15px] text-peach-deep sm:col-span-2 lg:col-span-4">
          This overlaps {subject(clash.subjectId).name} on {DAYS[clash.day - 1]}, {showTime(clash.start)}. You can still save it.
        </p>
      )}
      <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
        <Button type="submit" variant="primary" size="lg">{item ? 'Save changes' : 'Add to timetable'}</Button>
        <Button variant="ghost" size="lg" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  );
}
