import React from 'react';
import { Check, X, Minus, FileCheck } from 'lucide-react';
import { useCampus } from '../../store/CampusStore';
import { STATUSES } from '../../lib/planner';
import { cn } from '../../lib/utils';

const LOOK = {
  present: { icon: Check, on: 'bg-sage' },
  absent: { icon: X, on: 'bg-peach' },
  excused: { icon: FileCheck, on: 'bg-butter' },
  cancelled: { icon: Minus, on: 'bg-surface-tint' },
};

export function MarkButtons({ date, cls }) {
  const { mark, subject } = useCampus();
  return (
    <div role="group" aria-label={`Attendance for ${subject(cls.subjectId).name}`} className="flex flex-wrap gap-1.5">
      {Object.entries(LOOK).map(([key, { icon: Icon, on }]) => {
        const active = cls.record?.status === key;
        return (
          <button
            key={key} type="button" aria-pressed={active} onClick={() => mark(date, cls, key)}
            className={cn('inline-flex h-11 items-center gap-1.5 rounded-xl border px-3 text-sm font-medium transition-colors ch-focus-ring', active ? cn(on, 'border-ink text-ink') : 'border-ink-lineStrong bg-surface text-ink-soft hover:bg-surface-tint')}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />{STATUSES[key].label}
          </button>
        );
      })}
    </div>
  );
}
