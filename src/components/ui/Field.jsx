import React, { useId } from 'react';
import { cn } from '../../lib/utils';

export const inputClass =
  'h-11 w-full min-w-0 rounded-xl border border-ink-muted/60 bg-surface px-3 text-[15px] text-ink placeholder:text-ink-muted focus:border-lavender-deep focus:outline-none focus:ring-2 focus:ring-lavender';

/** A label joined to its input, with an error message screen readers can hear. */
export function Field({ label, error, hint, className, children }) {
  const id = useId();
  const child = React.Children.only(children);
  return (
    <div className={cn('min-w-0', className)}>
      <label htmlFor={id} className="mb-1 block text-[13px] font-semibold text-ink-soft">{label}</label>
      {React.cloneElement(child, {
        id,
        className: cn(inputClass, child.props.className),
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error || hint ? `${id}-msg` : undefined,
      })}
      {(error || hint) && (
        <p id={`${id}-msg`} className={cn('mt-1 text-[13px]', error ? 'font-semibold text-peach-deep' : 'text-ink-soft')}>
          {error || hint}
        </p>
      )}
    </div>
  );
}

export function SubjectSelect({ subjects, ...props }) {
  return (
    <select {...props}>
      {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
    </select>
  );
}
