import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  ClipboardList,
  GraduationCap,
} from 'lucide-react';
import { cn } from '../../lib/utils';

const MOBILE_ITEMS = [
  { label: 'Home', path: '/', icon: LayoutDashboard },
  { label: 'Attendance', path: '/attendance', icon: CheckSquare },
  { label: 'Timetable', path: '/timetable', icon: CalendarDays },
  { label: 'Tasks', path: '/assignments', icon: ClipboardList },
  { label: 'Exams', path: '/exams', icon: GraduationCap },
];

export function MobileNav() {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 inset-x-0 z-30 border-t border-ink-line bg-surface/95 backdrop-blur-md lg:hidden"
    >
      <ul className="grid grid-cols-5 px-2 py-1.5">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-xs font-medium transition-colors',
                    isActive ? 'text-ink' : 'text-ink-soft'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        'flex h-7 w-10 items-center justify-center rounded-full transition-colors',
                        isActive ? 'bg-lavender' : 'bg-transparent'
                      )}
                    >
                      <Icon className="h-[17px] w-[17px]" strokeWidth={isActive ? 2.2 : 1.7} />
                    </span>
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
