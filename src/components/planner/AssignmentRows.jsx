import React, { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { useCampus } from '../../store/CampusStore';
import { Tick } from '../ui/Tick';
import { IconButton } from '../ui/IconButton';
import { SubjectName } from './SubjectName';
import { AssignmentForm } from '../forms/AssignmentForm';
import { daysUntil, dueLabel, showDate } from '../../lib/dates';
import { cn } from '../../lib/utils';

export function AssignmentRows({ items }) {
  const { update, remove, today, say } = useCampus();
  const [editing, setEditing] = useState(null);
  return (
    <ul className="divide-y divide-ink-line">
      {items.map((a) =>
        editing === a.id ? (
          <li key={a.id} className="pt-3"><AssignmentForm item={a} onDone={() => setEditing(null)} /></li>
        ) : (
          <li key={a.id} className="flex items-start py-1">
            <div className="min-w-0 flex-1">
              <Tick
                checked={a.done} label={a.title}
                onChange={() => {
                  update('assignments', a.id, { done: !a.done });
                  if (!a.done) say('Marked as done', () => update('assignments', a.id, { done: false }));
                }}
              >
                {a.title}
              </Tick>
              <p className="-mt-1 mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 pl-9 text-sm text-ink-soft">
                {!a.done && (
                  <span className={cn('font-semibold', daysUntil(a.due, today) <= 1 ? 'text-peach-deep' : 'text-ink')}>{dueLabel(a.due, today)}</span>
                )}
                <span>{showDate(a.due)}</span>
                <SubjectName id={a.subjectId} />
                {a.priority === 'high' && <span className="font-semibold">High priority</span>}
              </p>
            </div>
            <IconButton icon={Pencil} label={`Edit ${a.title}`} onClick={() => setEditing(a.id)} />
            <IconButton icon={Trash2} label={`Delete ${a.title}`} onClick={() => remove('assignments', a.id, 'Assignment deleted')} />
          </li>
        )
      )}
    </ul>
  );
}
