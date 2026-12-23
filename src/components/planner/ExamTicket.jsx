import React, { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { useCampus } from '../../store/CampusStore';
import { IconButton } from '../ui/IconButton';
import { ProgressBar } from '../ui/ProgressBar';
import { ExamForm } from '../forms/ExamForm';
import { daysUntil, showDate, showTime } from '../../lib/dates';
import { topicProgress } from '../../lib/planner';
import { cn, PASTEL_TONES } from '../../lib/utils';

/** The "studied" bar comes straight from the topics ticked in the subject tracker. */
export function ExamTicket({ exam }) {
  const { data, subject, today, remove } = useCampus();
  const [editing, setEditing] = useState(false);
  if (editing) return <ExamForm item={exam} onDone={() => setEditing(false)} />;
  const s = subject(exam.subjectId);
  const left = daysUntil(exam.date, today);
  const p = topicProgress(data.topics, exam.subjectId);
  return (
    <article className="flex overflow-hidden rounded-2xl border border-ink-lineStrong bg-surface">
      <div className={cn('flex w-[84px] shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-ink-lineStrong px-1 py-4 text-center text-ink', left < 0 ? 'bg-surface-tint' : (PASTEL_TONES[s.tone] || PASTEL_TONES.butter).solid)}>
        {left > 0 ? (
          <><span className="font-display text-[34px] font-semibold leading-none">{left}</span><span className="mt-1 text-[13px]">{left === 1 ? 'day left' : 'days left'}</span></>
        ) : (
          <span className="font-display text-xl font-semibold">{left === 0 ? 'Today' : 'Over'}</span>
        )}
      </div>
      <div className="min-w-0 flex-1 py-2.5 pl-4 pr-1">
        <div className="flex items-start">
          <div className="min-w-0 flex-1 pt-1">
            <h3 className="break-words text-base font-semibold text-ink">{s.name}: {exam.title}</h3>
            <p className="text-sm text-ink-soft">{[showDate(exam.date), showTime(exam.time), exam.venue].filter(Boolean).join(', ')}</p>
          </div>
          <IconButton icon={Pencil} label={`Edit ${s.name} ${exam.title}`} onClick={() => setEditing(true)} />
          <IconButton icon={Trash2} label={`Delete ${s.name} ${exam.title}`} onClick={() => remove('exams', exam.id, 'Exam deleted')} />
        </div>
        <div className="mr-3 mt-1.5">
          {p.total ? (
            <>
              <p className="mb-1 text-sm text-ink">{p.done} of {p.total} topics studied{p.done < p.total ? `, ${p.total - p.done} left` : ''}</p>
              <ProgressBar value={p.percent} tone={s.tone} label={`${s.name} topics studied`} />
            </>
          ) : (
            <p className="text-sm text-ink-soft">Add {s.name} topics to see how much is left to study.</p>
          )}
        </div>
      </div>
    </article>
  );
}
