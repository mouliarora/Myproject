import React from 'react';
import { Link } from 'react-router-dom';
import { useCampus } from '../../store/CampusStore';
import { AddTopic, TopicList } from '../planner/TopicList';
import { ProgressBar } from '../ui/ProgressBar';
import { attendanceAdvice, attendanceFor, topicProgress } from '../../lib/planner';
import { cn, PASTEL_TONES } from '../../lib/utils';

export function SubjectTracker() {
  const { data } = useCampus();
  return (
    <section aria-labelledby="tracker-title" className="mb-10">
      <h2 id="tracker-title" className="mb-4 font-display text-[27px] font-semibold text-ink">What I've finished</h2>
      <div className="grid gap-6 lg:grid-cols-3">
        {data.subjects.map((s) => {
          const p = topicProgress(data.topics, s.id);
          const a = attendanceFor(s, data.attendance);
          return (
            <article key={s.id} className="flex flex-col">
              <h3 className={cn('ml-4 w-fit max-w-[calc(100%-2rem)] break-words rounded-t-xl px-4 pb-1.5 pt-2 text-[15px] font-semibold text-ink', PASTEL_TONES[s.tone].solid)}>{s.name}</h3>
              <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-ink-line bg-surface shadow-soft">
                <div className={cn('px-5 py-4 text-ink', PASTEL_TONES[s.tone].solid)}>
                  <p>
                    <span className="font-display text-[44px] font-semibold leading-none">{p.done}</span>
                    <span className="ml-2 text-base">of {p.total} topics done</span>
                  </p>
                  <ProgressBar value={p.percent} tone="ink" className="mt-3 bg-surface/70" label={`${s.name} topics done`} />
                </div>
                <div className="flex-1 px-5 py-2"><TopicList subject={s} className="max-h-[268px] overflow-y-auto" /></div>
                <div className="px-5 pb-4"><AddTopic subject={s} /></div>
                <Link to="/attendance" className="border-t border-ink-line px-5 py-3 text-[15px] leading-snug text-ink-soft hover:bg-surface-warm ch-focus-ring">
                  <span className="font-semibold text-ink">Attendance{a.percent === null ? '' : ` ${a.percent}%`}</span>
                  <br />{attendanceAdvice(a, data.student.target).text}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
