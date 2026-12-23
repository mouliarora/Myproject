import React, { useCallback, useEffect, useState } from 'react';
import { useCampus, newId } from '../store/CampusStore';
import { Button } from '../components/ui/Button';
import { Field, SubjectSelect } from '../components/ui/Field';
import { Blank, Sheet } from '../components/ui/Page';
import { SubjectName } from '../components/planner/SubjectName';
import { showDate, toKey } from '../lib/dates';
import { cn } from '../lib/utils';

const KEY = 'campushub_timer';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const pad = (n) => String(n).padStart(2, '0');

/** Time left is worked out from the clock, so it stays right if the laptop sleeps. */
const msLeft = (t) => (t.endAt ? Math.max(0, t.endAt - Date.now()) : t.left);

export function FocusPage() {
  const { data, add, remove, say, subject, today } = useCampus();
  const [timer, setTimerState] = useState(read);
  const [, redraw] = useState(0);
  const [minutes, setMinutes] = useState('25');
  const [subjectId, setSubjectId] = useState(data.subjects[0].id);
  const [error, setError] = useState('');

  const setTimer = useCallback((t) => {
    try { if (t) localStorage.setItem(KEY, JSON.stringify(t)); else localStorage.removeItem(KEY); } catch { /* timer still runs in this tab */ }
    setTimerState(t);
  }, []);

  const finish = useCallback((t, early) => {
    const spent = Math.floor((t.minutes * 60000 - msLeft(t)) / 60000);
    setTimer(null);
    if (t.mode === 'break') { if (!early) say('Break over. Ready for another round?'); return; }
    if (spent < 1) { say('Under 1 minute, so nothing was saved'); return; }
    add('focus', { id: t.id, subjectId: t.subjectId, minutes: spent, date: toKey(new Date(Math.min(Date.now(), t.endAt || Date.now()))) });
    say(`${spent} ${spent === 1 ? 'minute' : 'minutes'} of ${subject(t.subjectId).name} saved`);
  }, [add, say, setTimer, subject]);

  useEffect(() => {
    if (!timer?.endAt) return undefined;
    const check = () => (msLeft(timer) <= 0 ? finish(timer, false) : redraw((n) => n + 1));
    check();
    const t = setInterval(check, 500);
    return () => clearInterval(t);
  }, [timer, finish]);

  const start = (mode, mins) => setTimer({ id: newId(), mode, minutes: mins, subjectId, endAt: Date.now() + mins * 60000 });
  const begin = (e) => {
    e.preventDefault();
    const m = Number(minutes);
    if (!Number.isInteger(m) || m < 1 || m > 180) return setError('Use a whole number from 1 to 180');
    setError('');
    return start('focus', m);
  };

  const sec = timer ? Math.ceil(msLeft(timer) / 1000) : 0;
  const total = (id) => data.focus.filter((f) => f.subjectId === id).reduce((n, f) => n + f.minutes, 0);
  const todayTotal = data.focus.filter((f) => f.date === today).reduce((n, f) => n + f.minutes, 0);

  return (
    <>
      <section className={cn('mb-6 rounded-3xl px-5 py-12 text-center', timer?.mode === 'break' ? 'bg-sage' : 'bg-lavender')}>
        {timer ? (
          <>
            <h1 className="text-lg font-semibold text-ink">{timer.mode === 'break' ? 'Break time' : `Studying ${subject(timer.subjectId).name}`}</h1>
            <p role="timer" aria-label="Time left" className="my-5 font-display text-[88px] font-semibold leading-none tabular-nums text-ink sm:text-[132px]">{pad(Math.floor(sec / 60))}:{pad(sec % 60)}</p>
            <div className="flex justify-center gap-3">
              {timer.endAt
                ? <Button variant="primary" size="lg" onClick={() => setTimer({ ...timer, left: msLeft(timer), endAt: null })}>Pause</Button>
                : <Button variant="primary" size="lg" onClick={() => setTimer({ ...timer, endAt: Date.now() + timer.left })}>Continue</Button>}
              <Button size="lg" onClick={() => finish(timer, true)}>{timer.mode === 'break' ? 'End break' : 'Stop and save'}</Button>
            </div>
          </>
        ) : (
          <>
            <h1 className="font-display text-[34px] font-semibold text-ink sm:text-[44px]">What will you study?</h1>
            <form onSubmit={begin} noValidate className="mx-auto mt-6 grid max-w-md gap-4 text-left sm:grid-cols-2">
              <Field label="Subject"><SubjectSelect subjects={data.subjects} value={subjectId} onChange={(e) => setSubjectId(e.target.value)} /></Field>
              <Field label="Minutes" error={error}><input inputMode="numeric" value={minutes} onChange={(e) => setMinutes(e.target.value)} /></Field>
              <div className="flex gap-2 sm:col-span-2">
                {['25', '50'].map((m) => <Button key={m} className="h-11 flex-1" aria-pressed={minutes === m} onClick={() => setMinutes(m)}>{m} min</Button>)}
                <Button className="h-11 flex-1" onClick={() => start('break', 5)}>5 min break</Button>
              </div>
              <Button type="submit" variant="primary" size="lg" className="sm:col-span-2">Start studying</Button>
            </form>
          </>
        )}
      </section>

      <Sheet title="Study history" aside={<p className="text-[15px] text-ink-soft">{todayTotal} minutes today</p>}>
        {data.focus.length ? (
          <>
            <dl className="mb-4 grid gap-2 sm:grid-cols-3">
              {data.subjects.map((s) => <div key={s.id} className="rounded-2xl bg-surface-tint px-4 py-3"><dt className="text-sm text-ink-soft"><SubjectName id={s.id} /></dt><dd className="font-display text-2xl font-semibold text-ink">{total(s.id)} min</dd></div>)}
            </dl>
            <ul className="divide-y divide-ink-line">
              {[...data.focus].reverse().slice(0, 15).map((f) => (
                <li key={f.id} className="flex items-center gap-4 py-1 text-[15px] text-ink">
                  <span className="w-28 tabular-nums">{showDate(f.date)}</span><SubjectName id={f.subjectId} className="flex-1" /><span className="font-semibold">{f.minutes} min</span>
                  <Button variant="ghost" className="h-11" onClick={() => remove('focus', f.id, 'Session deleted')}>Delete</Button>
                </li>
              ))}
            </ul>
          </>
        ) : <Blank>Finish a study session and it will show here.</Blank>}
      </Sheet>
    </>
  );
}
