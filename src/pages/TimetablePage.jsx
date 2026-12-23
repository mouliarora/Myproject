import React, { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useCampus } from '../store/CampusStore';
import { PageTitle } from '../components/ui/Page';
import { Button } from '../components/ui/Button';
import { IconButton } from '../components/ui/IconButton';
import { SlotForm } from '../components/forms/SlotForm';
import { DAYS, showTime, weekdayOf } from '../lib/dates';
import { cn, PASTEL_TONES } from '../lib/utils';

export function TimetablePage() {
  const { data, today, subject, remove } = useCampus();
  const [form, setForm] = useState(null); // null, { day } for a new class, or { item } to edit
  const todayNumber = weekdayOf(today);
  const open = (next) => { setForm({ ...next, key: Date.now() }); window.scrollTo({ top: 0 }); };
  const hasSunday = data.slots.some((s) => s.day === 7);
  const days = DAYS.slice(0, hasSunday ? 7 : 6);

  return (
    <>
      <PageTitle title="Timetable" action={!form && <Button variant="primary" size="lg" onClick={() => open({ day: Math.min(todayNumber, 6) })}><Plus className="h-4 w-4" />Add a class</Button>}>
        Add each class once. It repeats every week and shows up on your dashboard to mark.
      </PageTitle>
      {form && <SlotForm key={form.key} item={form.item} day={form.day} onDone={() => setForm(null)} />}
      <div className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', hasSunday ? '2xl:grid-cols-7' : '2xl:grid-cols-6')}>
        {days.map((name, i) => {
          const day = i + 1;
          const slots = data.slots.filter((s) => s.day === day).sort((a, b) => a.start.localeCompare(b.start));
          return (
            <section key={name} aria-label={name} className={cn('rounded-3xl border bg-surface p-3', day === todayNumber ? 'border-ink' : 'border-ink-line')}>
              <div className="mb-2 flex items-center justify-between pl-2">
                <h2 className="font-display text-xl font-semibold text-ink">{name}{day === todayNumber && <span className="ml-2 font-sans text-sm font-semibold tracking-normal text-lavender-deep">Today</span>}</h2>
                <IconButton icon={Plus} label={`Add a class on ${name}`} onClick={() => open({ day })} />
              </div>
              {slots.length ? (
                <ul className="space-y-2">
                  {slots.map((s) => {
                    const sub = subject(s.subjectId);
                    return (
                      <li key={s.id} className={cn('rounded-xl py-2.5 pl-3.5 pr-1 text-ink', (PASTEL_TONES[sub.tone] || PASTEL_TONES.butter).solid)}>
                        <p className="break-words pr-2 text-base font-semibold">{sub.name}</p>
                        <p className="text-sm tabular-nums">{showTime(s.start)} to {showTime(s.end)}</p>
                        <div className="flex items-center justify-between gap-1">
                          <p className="min-w-0 break-words text-sm">{[s.room, sub.faculty].filter(Boolean).join(', ')}</p>
                          <span className="flex">
                            <IconButton icon={Pencil} className="text-ink hover:bg-surface/50" label={`Edit ${sub.name} on ${name}`} onClick={() => open({ item: s })} />
                            <IconButton icon={Trash2} className="text-ink hover:bg-surface/50" label={`Delete ${sub.name} on ${name}`} onClick={() => remove('slots', s.id, 'Class removed. Attendance already marked is kept')} />
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : <p className="px-2 pb-3 text-[15px] text-ink-soft">No classes</p>}
            </section>
          );
        })}
      </div>
      {!hasSunday && <Button variant="ghost" className="mt-4 h-11" onClick={() => open({ day: 7 })}><Plus className="h-4 w-4" />Add a Sunday class</Button>}
    </>
  );
}
