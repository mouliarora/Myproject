import React from 'react';
import { Trash2 } from 'lucide-react';
import { useCampus } from '../../store/CampusStore';
import { MarkButtons } from './MarkButtons';
import { SubjectName } from './SubjectName';
import { IconButton } from '../ui/IconButton';
import { clockOf, showTime } from '../../lib/dates';

export function ClassRow({ date, cls }) {
  const { today, now, remove } = useCampus();
  const clock = clockOf(now);
  const live = date === today && cls.start && cls.start <= clock && clock < cls.end;
  return (
    <li className="flex flex-wrap items-center gap-x-5 gap-y-2.5 py-3.5">
      <p className="w-[82px] shrink-0 text-[15px] font-semibold tabular-nums text-ink">{cls.start ? showTime(cls.start) : 'Extra'}</p>
      <div className="min-w-[130px] flex-1">
        <SubjectName id={cls.subjectId} className="text-base font-semibold text-ink" />
        <p className="text-sm text-ink-soft">
          {live && <span className="mr-2 rounded bg-butter px-1.5 py-0.5 font-semibold text-ink">Now</span>}
          {cls.extra ? 'Extra class' : `Until ${showTime(cls.end)}${cls.room ? `, ${cls.room}` : ''}`}
        </p>
      </div>
      <div className="flex items-center gap-1">
        <MarkButtons date={date} cls={cls} />
        {cls.extra && <IconButton icon={Trash2} label="Delete this class" onClick={() => remove('attendance', cls.record.id, 'Class deleted')} />}
      </div>
    </li>
  );
}
