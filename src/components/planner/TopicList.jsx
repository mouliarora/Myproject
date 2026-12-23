import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useCampus } from '../../store/CampusStore';
import { Tick } from '../ui/Tick';
import { IconButton } from '../ui/IconButton';
import { inputClass } from '../ui/Field';
import { cn } from '../../lib/utils';

/** One line adds one topic. Pasting a list adds every line. */
export function AddTopic({ subject }) {
  const { addMany, say } = useCampus();
  const [text, setText] = useState('');
  const save = (value) => {
    const titles = value.split(/\r?\n/).map((t) => t.replace(/^[\s•*\-–]+/, '').trim().slice(0, 140)).filter(Boolean);
    if (!titles.length) return;
    addMany('topics', titles.map((title) => ({ title, subjectId: subject.id, done: false })));
    if (titles.length > 1) say(`${titles.length} topics added to ${subject.name}`);
    setText('');
  };
  return (
    <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); save(text); }}>
      <input
        className={inputClass} value={text} maxLength={140} aria-label={`Add a topic to ${subject.name}`} placeholder="Add a topic"
        onChange={(e) => setText(e.target.value)}
        onPaste={(e) => {
          const pasted = e.clipboardData.getData('text');
          if (pasted.trim().includes('\n')) { e.preventDefault(); save(pasted); }
        }}
      />
      <button type="submit" aria-label={`Save topic in ${subject.name}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-cream hover:bg-ink-soft ch-focus-ring">
        <Plus className="h-5 w-5" />
      </button>
    </form>
  );
}

export function TopicList({ subject, className }) {
  const { data, update, remove } = useCampus();
  const topics = data.topics.filter((t) => t.subjectId === subject.id);
  if (!topics.length) {
    return <p className="py-3 text-[15px] leading-relaxed text-ink-soft">Add the topics from your syllabus, then tick each one when you finish it.</p>;
  }
  return (
    <ul className={cn('divide-y divide-ink-line', className)}>
      {topics.map((t) => (
        <li key={t.id} className="flex items-center">
          <Tick checked={t.done} label={t.title} onChange={() => update('topics', t.id, { done: !t.done })}>{t.title}</Tick>
          <IconButton icon={Trash2} label={`Delete ${t.title}`} onClick={() => remove('topics', t.id, 'Topic deleted')} />
        </li>
      ))}
    </ul>
  );
}
