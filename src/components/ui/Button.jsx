import React from 'react';
import { cn } from '../../lib/utils';

const VARIANT_CLASSES = {
  primary: 'bg-ink text-cream hover:bg-ink-soft shadow-soft',
  lavender: 'bg-lavender text-ink hover:bg-lavender-mid/90 shadow-soft',
  peach: 'bg-peach text-ink hover:bg-peach-mid/90 shadow-soft',
  sage: 'bg-sage text-ink hover:bg-sage-mid/90 shadow-soft',
  butter: 'bg-butter text-ink hover:bg-butter-mid/90 shadow-soft',
  secondary: 'bg-surface border border-ink-line text-ink hover:bg-surface-warm hover:border-ink-lineStrong',
  ghost: 'bg-transparent text-ink-soft hover:bg-surface-tint hover:text-ink',
};

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs rounded-xl gap-1.5',
  md: 'h-10 px-4 text-sm rounded-2xl gap-2',
  lg: 'h-11 px-5 text-sm rounded-2xl gap-2',
  icon: 'h-9 w-9 rounded-xl',
};

export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  className,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ch-focus-ring',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
