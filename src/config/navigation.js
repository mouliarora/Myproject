import {
  Bell, BookOpen, BookOpenCheck, CalendarDays, CheckSquare, ClipboardList, GraduationCap, LayoutDashboard, Timer, UserRound,
} from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard, tone: 'butter' },
  { label: 'My subjects', path: '/subjects', icon: BookOpenCheck, tone: 'lavender' },
  { label: 'Attendance', path: '/attendance', icon: CheckSquare, tone: 'sage' },
  { label: 'Timetable', path: '/timetable', icon: CalendarDays, tone: 'peach' },
  { label: 'Assignments', path: '/assignments', icon: ClipboardList, tone: 'rose' },
  { label: 'Exams', path: '/exams', icon: GraduationCap, tone: 'butter' },
  { label: 'Notes', path: '/notes', icon: BookOpen, tone: 'peach' },
  { label: 'Focus timer', path: '/focus', icon: Timer, tone: 'lavender' },
  { label: 'Reminders', path: '/reminders', icon: Bell, tone: 'sage' },
  { label: 'Profile and settings', path: '/profile', icon: UserRound, tone: 'rose' },
];
