import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useCampus } from '../store/CampusStore';
import { Blank, PageTitle, Sheet } from '../components/ui/Page';
import { Field, SubjectSelect, inputClass } from '../components/ui/Field';
import { Button } from '../components/ui/Button';
import { IconButton } from '../components/ui/IconButton';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ClassRow } from '../components/planner/ClassRow';
import { SubjectName } from '../components/planner/SubjectName';
import { attendanceAdvice, attendanceFor, classesOn, STATUSES } from '../lib/planner';
import { fromKey, showDate, showLongDate, toKey } from '../lib/dates';
import { cn } from '../lib/utils';

function OpeningCount({ subject }) {
  const { update, say } = useCampus();
  const [held, setHeld] = useState(String(subject.openHeld || ''));
  const [attended, setAttended] = useState(String(subject.openAttended || ''));
  const [error, setError] = useState('');
  const save = (e) => {
    e.preventDefault();
    const h = Number(held || 0); const a = Number(attended || 0);
    if (![h, a].every((n) => Number.isInteger(n) && n >= 0 && n <= 500)) return setError('Use whole numbers from 0 to 500');
    if (a > h) return setError(`Attended can't be more than ${h}`);
    setError('');
    update('subjects', subject.id, { openHeld: h, openAttended: a });
    return say(`${subject.name} updated`);
  };
  return (
    <form onSubmit={save} noValidate className="mt-3 grid grid-cols-2 gap-3">
      <Field label="Classes held"><input inputMode="numeric" value={held} placeholder="0" onChange={(e) => setHeld(e.target.value)} /></Field>
      <Field label="Classes attended" error={error}><input inputMode="numeric" value={attended} placeholder="0" onChange={(e) => setAttended(e.target.value)} /></Field>
      <Button type="submit" className="col-span-2 h-11">Save earlier classes</Button>
    </form>
  );
}

export function AttendancePage() {
  const { data, today, add, say, subject } = useCampus();
  const [date, setDate] = useState(today);
  const [extra, setExtra] = useState(data.subjects[0].id);
  const [filter, setFilter] = useState('all');
  const [month, setMonth] = useState(today.slice(0, 7));
  const classes = classesOn(date, data.slots, data.attendance);
  const step = (n) => { const d = fromKey(date); d.setDate(d.getDate() + n); const k = toKey(d); if (k <= today) setDate(k); };
  const history = data.attendance
    .filter((r) => r.date.startsWith(month) && (filter === 'all' || r.subjectId === filter))
    .sort((a, b) => b.date.localeCompare(a.date) || (b.start || '').localeCompare(a.start || ''));

  return (
    <>
      <PageTitle title="Attendance">Choose a day, then mark each class. Press the same button again to clear a mark.</PageTitle>

      <Sheet className="mb-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-[23px] font-semibold text-ink">{date === today ? 'Today, ' : ''}{showLongDate(date)}</h2>
          <div className="flex items-center gap-1">
            <IconButton icon={ChevronLeft} label="Previous day" onClick={() => step(-1)} />
            <input type="date" aria-label="Choose a day" className={cn(inputClass, 'w-[160px]')} value={date} max={today} onChange={(e) => e.target.value && e.target.value <= today && setDate(e.target.value)} />
            <IconButton icon={ChevronRight} label="Next day" disabled={date === today} className="disabled:opacity-30" onClick={() => step(1)} />
          </div>
        </div>
        {classes.length
          ? <ul className="divide-y divide-ink-line">{classes.map((c) => <ClassRow key={c.key} date={date} cls={c} />)}</ul>
          : <Blank>No classes on this day in your timetable. You can add one below.</Blank>}
        <form
          className="mt-4 flex flex-wrap items-end gap-2 border-t border-ink-line pt-4"
          onSubmit={(e) => { e.preventDefault(); add('attendance', { date, subjectId: extra, slotId: null, status: 'present', start: '', end: '' }); say(`Extra ${subject(extra).name} class added as Present`); }}
        >
          <Field label="Class not on your timetable?" className="w-56"><SubjectSelect subjects={data.subjects} value={extra} onChange={(e) => setExtra(e.target.value)} /></Field>
          <Button type="submit" className="h-11"><Plus className="h-4 w-4" />Add extra class</Button>
        </form>
      </Sheet>

      <div className="mb-6 grid items-start gap-6 lg:grid-cols-3">
        {data.subjects.map((s) => {
          const a = attendanceFor(s, data.attendance);
          const advice = attendanceAdvice(a, data.student.target);
          return (
            <Sheet key={s.id}>
              <h2 className="text-base font-semibold text-ink"><SubjectName id={s.id} /></h2>
              <p className="mt-2 font-display text-[44px] font-semibold leading-none text-ink">{a.percent === null ? '–' : `${a.percent}%`}</p>
              <p className="mt-1.5 text-[15px] text-ink-soft">{a.attended} of {a.held} classes attended</p>
              <ProgressBar value={a.percent || 0} tone={s.tone} targetMarker={data.student.target} className="my-3" label={`${s.name} attendance`} />
              <p className={cn('text-[15px] font-semibold', advice.state === 'low' ? 'text-peach-deep' : 'text-ink')}>{advice.text}</p>
              <details className="mt-3 border-t border-ink-line pt-1">
                <summary className="flex min-h-[44px] cursor-pointer items-center text-[15px] font-medium text-ink-soft">Add classes from before CampusHub</summary>
                <OpeningCount key={`${s.openHeld}-${s.openAttended}`} subject={s} />
              </details>
            </Sheet>
          );
        })}
      </div>

      <Sheet
        title="History"
        aside={(
          <div className="flex flex-wrap gap-2">
            <input type="month" aria-label="Month" className={cn(inputClass, 'w-[170px]')} value={month} max={today.slice(0, 7)} onChange={(e) => e.target.value && setMonth(e.target.value)} />
            <select aria-label="Subject" className={cn(inputClass, 'w-[170px]')} value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All subjects</option>
              {data.subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
        )}
      >
        {history.length ? (
          <ul className="divide-y divide-ink-line">
            {history.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-x-5 gap-y-1 py-2">
                <span className="w-28 text-[15px] tabular-nums text-ink">{showDate(r.date)}</span>
                <SubjectName id={r.subjectId} className="flex-1 text-[15px] text-ink" />
                <span className="text-[15px] font-semibold text-ink">{STATUSES[r.status]?.label}</span>
                <Button variant="ghost" className="h-11" aria-label={`Change ${showDate(r.date)} ${subject(r.subjectId).name}`} onClick={() => { setDate(r.date); window.scrollTo({ top: 0 }); }}>Change</Button>
              </li>
            ))}
          </ul>
        ) : <Blank>Nothing marked for this month yet.</Blank>}
      </Sheet>
    </>
  );
}
