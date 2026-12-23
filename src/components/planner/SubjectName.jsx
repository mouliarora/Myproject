import React from 'react';
import { useCampus } from '../../store/CampusStore';
import { cn, PASTEL_TONES } from '../../lib/utils';

/** Colour is always shown together with the subject's name. */
export function SubjectName({ id, className }) {
  const s = useCampus().subject(id);
  return (
    <span className={cn('inline-flex min-w-0 items-center gap-2', className)}>
      <span aria-hidden="true" className={cn('h-3 w-3 shrink-0 rounded-sm', (PASTEL_TONES[s.tone] || PASTEL_TONES.butter).dot)} />
      <span className="break-words">{s.name}</span>
    </span>
  );
}
