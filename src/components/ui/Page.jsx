import React from 'react';
import { cn } from '../../lib/utils';

export function PageTitle({ title, children, action }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="font-display text-[34px] font-semibold leading-tight text-ink sm:text-[42px]">{title}</h1>
        {children && <p className="mt-1.5 text-base text-ink-soft">{children}</p>}
      </div>
      {action}
    </div>
  );
}

export function Sheet({ title, aside, className, children, ...props }) {
  return (
    <section className={cn('rounded-3xl border border-ink-line bg-surface p-5 shadow-soft sm:p-6', className)} {...props}>
      {title && (
        <div className="mb-3 flex min-h-[44px] flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[23px] font-semibold text-ink">{title}</h2>
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}

export function Blank({ children }) {
  return <p className="rounded-2xl border border-dashed border-ink-lineStrong px-4 py-5 text-[15px] leading-relaxed text-ink-soft">{children}</p>;
}
