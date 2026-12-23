import React from 'react';
import { cn, PASTEL_TONES } from '../../lib/utils';

export function ProgressBar({
  value = 0,
  max = 100,
  tone = 'sage',
  height = 'md',
  targetMarker,
  className,
  label,
}) {
  const palette = PASTEL_TONES[tone] || PASTEL_TONES.sage;
  const pct = Math.max(0, Math.min(100, max ? (value / max) * 100 : 0));

  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3',
  }[height];

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-full bg-surface-tint shadow-insetSoft',
        heightClass,
        className
      )}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{ width: `${pct}%`, backgroundColor: palette.bar }}
      />
      {typeof targetMarker === 'number' && (
        <span
          className="absolute top-0 bottom-0 w-0.5 bg-ink/35"
          style={{ left: `${targetMarker}%` }}
          title={`Target ${targetMarker}%`}
        />
      )}
    </div>
  );
}
