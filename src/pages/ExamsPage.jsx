import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCampus } from '../store/CampusStore';
import { Blank, PageTitle } from '../components/ui/Page';
import { Button } from '../components/ui/Button';
import { ExamForm } from '../components/forms/ExamForm';
import { ExamTicket } from '../components/planner/ExamTicket';

export function ExamsPage() {
  const { data, today } = useCampus();
  const [adding, setAdding] = useState(false);
  const next = data.exams.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = data.exams.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageTitle title="Exams" action={!adding && <Button variant="primary" size="lg" onClick={() => setAdding(true)}><Plus className="h-4 w-4" />Add exam</Button>}>
        How much you have studied comes from the topics you tick in <Link to="/subjects" className="link">My subjects</Link>.
      </PageTitle>
      {adding && <ExamForm onDone={() => setAdding(false)} />}
      {next.length ? <div className="grid items-start gap-4 xl:grid-cols-2">{next.map((e) => <ExamTicket key={e.id} exam={e} />)}</div>
        : !adding && <Blank>No upcoming exams. Add one and the countdown starts.</Blank>}
      {past.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 font-display text-[23px] font-semibold text-ink">Finished exams</h2>
          <div className="grid items-start gap-4 xl:grid-cols-2">{past.map((e) => <ExamTicket key={e.id} exam={e} />)}</div>
        </section>
      )}
    </>
  );
}
