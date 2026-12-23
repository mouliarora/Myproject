# CampusHub

**Your College, Organised.** A student planner for subjects, attendance, timetable, assignments and exams.

## Run it

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Where things are

- `src/store/CampusStore.jsx`: all saved data, kept in the browser for now
- `src/lib/planner.js`: attendance and progress calculations
- `src/pages/`: one file per page
- `src/components/`: smaller pieces used by the pages

## Not built yet

- Accounts and login (Supabase)
- PDF uploads in Notes
- College-wide announcements, which need login first
