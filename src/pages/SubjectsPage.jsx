import React from 'react';
import { useCampus } from '../store/CampusStore';
import { PageTitle } from '../components/ui/Page';
import { Field } from '../components/ui/Field';
import { ProgressBar } from '../components/ui/ProgressBar';
import { AddTopic, TopicList } from '../components/planner/TopicList';
import { topicProgress } from '../lib/planner';
import { cn, PASTEL_TONES } from '../lib/utils';

export function SubjectsPage() {
  const { data, update } = useCampus();
  return (
    <>
      <PageTitle title="My subjects">Write each subject's topics and tick them off. To add a whole syllabus, copy the list and paste it into "Add a topic".</PageTitle>
      <div className="space-y-6">
        {data.subjects.map((s) => {
          const p = topicProgress(data.topics, s.id);
          return (
            <section key={s.id} className="grid overflow-hidden rounded-3xl border border-ink-line bg-surface shadow-soft lg:grid-cols-[300px_1fr]">
              <div className={cn('space-y-3 p-5', PASTEL_TONES[s.tone].solid)}>
                <h2 className="break-words font-display text-[27px] font-semibold text-ink">{s.name}</h2>
                <p className="text-base text-ink">{p.total ? `${p.done} of ${p.total} topics done (${p.percent}%)` : 'No topics yet'}</p>
                <ProgressBar value={p.percent} tone="ink" className="bg-surface/70" label={`${s.name} topics done`} />
                <Field label="Subject name">
                  <input defaultValue={s.name} maxLength={60} onBlur={(e) => { const v = e.target.value.trim(); if (v) update('subjects', s.id, { name: v }); else e.target.value = s.name; }} />
                </Field>
                <Field label="Teacher"><input value={s.faculty} maxLength={60} placeholder="Teacher's name" onChange={(e) => update('subjects', s.id, { faculty: e.target.value })} /></Field>
              </div>
              <div className="p-5"><AddTopic subject={s} /><TopicList subject={s} className="mt-2" /></div>
            </section>
          );
        })}
      </div>
    </>
  );
}
