import React from 'react';
import { cn } from '../../lib/utils';

export function CampusHubLogo({ compact = false, className }) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-lavender shadow-soft border border-surface">
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
          {/* Open notebook pages */}
          <path
            d="M6.5 24.5V12.8C6.5 11.2536 7.7536 10 9.3 10H17.2V26.2H9.3C7.7536 26.2 6.5 24.9464 6.5 23.4Z"
            fill="#B9D7C0"
            stroke="#342A26"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M29.5 24.5V12.8C29.5 11.2536 28.2464 10 26.7 10H18.8V26.2H26.7C28.2464 26.2 29.5 24.9464 29.5 23.4Z"
            fill="#F5B6A6"
            stroke="#342A26"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Sun / spark above spine */}
          <circle cx="18" cy="7.5" r="3.1" fill="#F2D58A" stroke="#342A26" strokeWidth="1.3" />
          {/* Tiny editorial lines */}
          <path d="M10 15.2H14.5M10 18.8H14" stroke="#342A26" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
          <path d="M21.5 15.2H26M22 18.8H26" stroke="#342A26" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
        </svg>
      </div>

      {!compact && (
        <div className="leading-none">
          <p className="font-display text-[19px] font-semibold tracking-tight text-ink">
            Campus<span className="italic font-normal text-lavender-deep">Hub</span>
          </p>
          <p className="mt-0.5 text-[10px] font-medium tracking-[0.04em] text-ink-muted">
            Your College, Organised.
          </p>
        </div>
      )}
    </div>
  );
}
