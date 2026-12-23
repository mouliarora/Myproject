import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { CampusHubLogo } from '../brand/CampusHubLogo';
import { IconButton } from '../ui/IconButton';
import { NAV_ITEMS } from '../../config/navigation';
import { useCampus } from '../../store/CampusStore';
import { cn, PASTEL_TONES } from '../../lib/utils';

export function Sidebar({ open, onClose }) {
  const { data, today } = useCampus();
  const dueReminders = data.reminders.filter((r) => !r.done && r.date && r.date <= today).length;
  useEffect(() => {
    if (!open) return undefined;
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, onClose]);
  return (
    <>
      {open && <div aria-hidden="true" className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={onClose} />}
      <aside className={cn('fixed inset-y-0 left-0 z-50 flex w-[252px] flex-col overflow-y-auto border-r border-ink-line bg-surface py-5 pl-4 lg:visible lg:sticky lg:top-0 lg:z-10 lg:h-screen lg:shrink-0 lg:translate-x-0', open ? 'translate-x-0' : 'invisible -translate-x-full')}>
        <div className="mb-6 flex items-center justify-between pr-2">
          <CampusHubLogo />
          <IconButton icon={X} label="Close menu" className="lg:hidden" onClick={onClose} />
        </div>
        <nav aria-label="Main">
          <ul className="space-y-1">
            {NAV_ITEMS.map(({ label, path, icon: Icon, tone }) => (
              <li key={path}>
                <NavLink
                  to={path} end={path === '/'}
                  className={({ isActive }) => cn('flex min-h-[46px] items-center gap-3 rounded-l-xl px-3 text-[15px] transition-[margin,background-color] duration-150 ch-focus-ring', isActive ? cn(PASTEL_TONES[tone].solid, 'font-semibold text-ink') : 'mr-3 rounded-r-xl text-ink-soft hover:bg-surface-tint hover:text-ink')}
                >
                  <Icon className="h-[19px] w-[19px] shrink-0" aria-hidden="true" />
                  <span className="flex-1">{label}</span>
                  {path === '/reminders' && dueReminders > 0 && <span className="rounded-full bg-peach px-2 text-sm font-semibold text-ink" aria-label={`${dueReminders} due`}>{dueReminders}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
