import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { toKey } from '../lib/dates';

/**
 * Everything the student types lives here and is saved in this browser.
 * When Supabase is added, only this file needs to change. The pages stay the same.
 */
const KEY = 'campushub_v1';

export const EMPTY_DATA = {
  student: { name: '', college: '', course: '', semester: '', target: 75 },
  subjects: [
    { id: 'sai', name: 'Systems & AI', tone: 'lavender', faculty: '', openAttended: 0, openHeld: 0 },
    { id: 'python', name: 'Python', tone: 'sage', faculty: '', openAttended: 0, openHeld: 0 },
    { id: 'maths', name: 'Maths', tone: 'peach', faculty: '', openAttended: 0, openHeld: 0 },
  ],
  topics: [],
  slots: [],
  attendance: [],
  assignments: [],
  exams: [],
  notes: [],
  focus: [],
  reminders: [],
};

const LISTS = Object.keys(EMPTY_DATA).filter((k) => k !== 'student');

/** Returns clean data, or null if the file is not a CampusHub backup. */
export function readData(raw) {
  if (!raw || typeof raw !== 'object' || !raw.student || !Array.isArray(raw.subjects) || !raw.subjects.length) return null;
  const out = { student: { ...EMPTY_DATA.student, ...raw.student } };
  for (const k of LISTS) {
    out[k] = Array.isArray(raw[k]) ? raw[k].filter((x) => x && typeof x === 'object' && x.id) : [];
  }
  return out;
}

function load() {
  try {
    return readData(JSON.parse(localStorage.getItem(KEY))) || EMPTY_DATA;
  } catch {
    return EMPTY_DATA;
  }
}

export const newId = () =>
  globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const Ctx = createContext(null);
export const useCampus = () => useContext(Ctx);

export function CampusProvider({ children }) {
  const [data, setData] = useState(load);
  const [toast, setToast] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const latest = useRef(data);
  latest.current = data;

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      setToast({ id: newId(), text: 'Could not save. Your browser storage is full or blocked.' });
    }
  }, [data]);

  // Keep two open tabs in step, and move "today" forward at midnight.
  useEffect(() => {
    const onStorage = (e) => e.key === KEY && setData(load());
    const tick = setInterval(() => setNow(new Date()), 30000);
    window.addEventListener('storage', onStorage);
    return () => { clearInterval(tick); window.removeEventListener('storage', onStorage); };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  const say = useCallback((text, undo) => setToast({ id: newId(), text, undo }), []);

  const actions = useMemo(() => ({
    say,
    closeToast: () => setToast(null),
    setStudent: (patch) => setData((d) => ({ ...d, student: { ...d.student, ...patch } })),
    add: (list, item) => {
      const row = { id: newId(), ...item };
      setData((d) => (d[list].some((x) => x.id === row.id) ? d : { ...d, [list]: [...d[list], row] }));
      return row;
    },
    addMany: (list, items) =>
      setData((d) => ({ ...d, [list]: [...d[list], ...items.map((i) => ({ id: newId(), ...i }))] })),
    update: (list, id, patch) =>
      setData((d) => ({ ...d, [list]: d[list].map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
    remove: (list, id, text = 'Deleted') => {
      const index = latest.current[list].findIndex((x) => x.id === id);
      const row = latest.current[list][index];
      if (!row) return;
      setData((d) => ({ ...d, [list]: d[list].filter((x) => x.id !== id) }));
      say(text, () =>
        setData((d) => {
          if (d[list].some((x) => x.id === id)) return d;
          const next = [...d[list]];
          next.splice(index, 0, row);
          return { ...d, [list]: next };
        }));
    },
    /** Marking the same class again changes the mark. Choosing the same mark clears it. */
    mark: (date, cls, status) =>
      setData((d) => {
        const old = cls.record && d.attendance.find((r) => r.id === cls.record.id);
        if (old) {
          return {
            ...d,
            attendance: old.status === status && !cls.extra
              ? d.attendance.filter((r) => r.id !== old.id)
              : d.attendance.map((r) => (r.id === old.id ? { ...r, status } : r)),
          };
        }
        if (d.attendance.some((r) => r.date === date && r.slotId === cls.slotId)) return d;
        return {
          ...d,
          attendance: [...d.attendance, {
            id: newId(), date, status, subjectId: cls.subjectId, slotId: cls.slotId, start: cls.start, end: cls.end,
          }],
        };
      }),
    replaceAll: (next) => setData(next),
  }), [say]);

  const value = useMemo(() => ({
    data, toast, now, today: toKey(now),
    subject: (id) => data.subjects.find((s) => s.id === id) || { id, name: 'No subject', tone: 'butter' },
    ...actions,
  }), [data, toast, now, actions]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
