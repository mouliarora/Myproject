import React from 'react';
import { Link } from 'react-router-dom';
import { useCampus } from '../../store/CampusStore';
import { Blank, Sheet } from '../ui/Page';
import { ClassRow } from '../planner/ClassRow';
import { classesOn } from '../../lib/planner';

export function TodayClasses() {
  const { data, today } = useCampus();
  const classes = classesOn(today, data.slots, data.attendance);
  return (
    <Sheet title="Today's classes" aside={<Link to="/timetable" className="link">Edit timetable</Link>} className="mb-6">
      {classes.length ? (
        <ul className="divide-y divide-ink-line">{classes.map((c) => <ClassRow key={c.key} date={today} cls={c} />)}</ul>
      ) : data.slots.length ? (
        <Blank>No classes today. If there was an extra one, add it on the <Link className="link" to="/attendance">Attendance page</Link>.</Blank>
      ) : (
        <Blank>
          Add your timetable once. Each day's classes will then appear here, ready to mark. <Link className="link" to="/timetable">Add my timetable</Link>
        </Blank>
      )}
    </Sheet>
  );
}
