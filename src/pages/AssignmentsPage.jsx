import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCampus } from '../store/CampusStore';
import { Blank, PageTitle, Sheet } from '../components/ui/Page';
import { Button } from '../components/ui/Button';
import { Field } from '../components/ui/Field';
import { AssignmentForm } from '../components/forms/AssignmentForm';
import { AssignmentRows } from '../components/planner/AssignmentRows';
import { daysUntil } from '../lib/dates';
import { byDue } from '../lib/planner';

export function AssignmentsPage() {
  const { data, today } = useCampus();
  const [adding, setAdding] = useState(false);
  const [q, setQ] = useState('');
  const [sub, setSub] = useState('all');
  const shown = data.assignments
    .filter((a) => (sub === 'all' || a.subjectId === sub) && a.title.toLowerCase().includes(q.trim().toLowerCase()))
    .sort(byDue);
  const left = (a) => daysUntil(a.due, today);
  const groups = [
    ['Late', shown.filter((a) => !a.done && left(a) < 0)],
    ['Next 7 days', shown.filter((a) => !a.done && left(a) >= 0 && left(a) < 7)],
    ['Later', shown.filter((a) => !a.done && left(a) >= 7)],
    ['Done', shown.filter((a) => a.done).reverse()],
  ].filter(([, list]) => list.length);

  return (
    <>
      <PageTitle title="Assignments" action={!adding && <Button variant="primary" size="lg" onClick={() => setAdding(true)}><Plus className="h-4 w-4" />Add assignment</Button>}>
        Everything you have to hand in, with the closest date first.
      </PageTitle>
      {adding && <AssignmentForm onDone={() => setAdding(false)} />}
      {data.assignments.length > 0 && (
        <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_220px]">
          <Field label="Search"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search assignments" /></Field>
          <Field label="Subject">
            <select value={sub} onChange={(e) => setSub(e.target.value)}>
              <option value="all">All subjects</option>
              {data.subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </Field>
        </div>
      )}
      <div className="space-y-6">
        {groups.map(([name, list]) => <Sheet key={name} title={`${name} (${list.length})`}><AssignmentRows items={list} /></Sheet>)}
      </div>
      {!groups.length && !adding && <Blank>{data.assignments.length ? 'No assignment matches your search.' : 'No assignments yet. Add your first one with its last date.'}</Blank>}
    </>
  );
}
