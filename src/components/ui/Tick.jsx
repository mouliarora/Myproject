import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

/** A real checkbox with a large touch area. */
export function Tick({ checked, onChange, label, children, className }) {
  return (
    <label className={cn('flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center gap-3 py-1.5', className)}>
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} aria-label={label} />
      <span
        aria-hidden="true"
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-lavender-deep peer-focus-visible:ring-offset-2',
          checked ? 'border-ink bg-ink text-cream' : 'border-ink-muted bg-surface'
        )}
      >
        {checked && <Check className="h-4 w-4" strokeWidth={3} />}
      </span>
      <span className={cn('min-w-0 break-words text-[15px]', checked ? 'text-ink-soft line-through' : 'text-ink')}>{children}</span>
    </label>
  );
}
