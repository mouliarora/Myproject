import React, { useState } from 'react';
import { Pencil } from 'lucide-react';
import { useCampus } from '../../store/CampusStore';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { inputClass } from '../ui/Field';
import { DeskSceneIllustration } from '../brand/EditorialIllustrations';
import { getGreeting } from '../../lib/utils';
import { classesOn } from '../../lib/planner';

const count = (n, one, many) => `${n || 'no'} ${n === 1 ? one : many}`;

export function Greeting() {
  const { data, setStudent, now, today } = useCampus();
  const name = data.student.name;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const asking = editing || !name;

  const save = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setStudent({ name: draft.trim() });
    setEditing(false);
  };

  const classes = classesOn(today, data.slots, data.attendance).filter((c) => c.record?.status !== 'cancelled').length;
  const due = data.assignments.filter((a) => !a.done).length;
  const exams = data.exams.filter((x) => x.date >= today).length;

  return (
    <header className="mb-8 flex items-end justify-between gap-6">
      <div className="min-w-0 flex-1">
        {asking ? (
          <form onSubmit={save} className="max-w-xl">
            <label htmlFor="student-name" className="block font-display text-[34px] font-semibold leading-tight text-ink sm:text-[46px]">
              {getGreeting(now)}. What's your name?
            </label>
            <div className="mt-4 flex gap-2">
              <input id="student-name" className={inputClass} value={draft} maxLength={40} autoComplete="given-name" placeholder="Type your name" onChange={(e) => setDraft(e.target.value)} />
              <Button type="submit" variant="primary" size="lg" className="shrink-0">Save name</Button>
              {name && <Button variant="ghost" size="lg" onClick={() => setEditing(false)}>Cancel</Button>}
            </div>
          </form>
        ) : (
          <>
            <div className="flex items-center gap-1">
              <h1 className="min-w-0 break-words font-display text-[36px] font-semibold leading-tight text-ink sm:text-[50px]">
                {getGreeting(now)}, <span className="font-normal italic text-lavender-deep">{name}</span>
              </h1>
              <IconButton icon={Pencil} label="Change your name" onClick={() => { setDraft(name); setEditing(true); }} />
            </div>
            <p className="mt-2 max-w-xl text-[17px] leading-relaxed text-ink-soft">
              Today you have {count(classes, 'class', 'classes')}. There {due === 1 ? 'is' : 'are'} {count(due, 'assignment', 'assignments')} to finish and {count(exams, 'exam', 'exams')} coming up.
            </p>
          </>
        )}
      </div>
      <DeskSceneIllustration className="hidden h-auto w-[210px] shrink-0 md:block" />
    </header>
  );
}
