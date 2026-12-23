import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCampus } from '../../store/CampusStore';
import { Blank, Sheet } from '../ui/Page';
import { Button } from '../ui/Button';
import { AssignmentForm } from '../forms/AssignmentForm';
import { ExamForm } from '../forms/ExamForm';
import { AssignmentRows } from '../planner/AssignmentRows';
import { ExamTicket } from '../planner/ExamTicket';
import { byDue } from '../../lib/planner';

const AddButton = ({ children, ...p }) => (
  <Button variant="butter" className="h-11" {...p}><Plus className="h-4 w-4" />{children}</Button>
);

export function DeadlinesAndExams() {
  const { data, today } = useCampus();
  const [open, setOpen] = useState('');
  const tasks = data.assignments.filter((a) => !a.done).sort(byDue);
  const exams = data.exams.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <Sheet title="Assignment deadlines" aside={open !== 'task' && <AddButton onClick={() => setOpen('task')}>Add assignment</AddButton>}>
        {open === 'task' && <AssignmentForm onDone={() => setOpen('')} />}
        {tasks.length ? <AssignmentRows items={tasks.slice(0, 5)} /> : open !== 'task' && <Blank>Nothing due. When a teacher gives you work, add it here with its last date.</Blank>}
        {tasks.length > 5 && <Link to="/assignments" className="link">See all {tasks.length} assignments</Link>}
      </Sheet>
      <Sheet title="Exam dates" aside={open !== 'exam' && <AddButton onClick={() => setOpen('exam')}>Add exam</AddButton>}>
        {open === 'exam' && <ExamForm onDone={() => setOpen('')} />}
        {exams.length ? (
          <div className="space-y-3">{exams.slice(0, 4).map((e) => <ExamTicket key={e.id} exam={e} />)}</div>
        ) : open !== 'exam' && <Blank>Add an exam date to see the days left and how much is still to study.</Blank>}
        {exams.length > 4 && <Link to="/exams" className="link">See all {exams.length} exams</Link>}
      </Sheet>
    </div>
  );
}
