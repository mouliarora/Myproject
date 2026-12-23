import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useCampus } from '../store/CampusStore';
import { Blank, PageTitle, Sheet } from '../components/ui/Page';
import { Field } from '../components/ui/Field';
import { Button } from '../components/ui/Button';
import { IconButton } from '../components/ui/IconButton';
import { Tick } from '../components/ui/Tick';
import { showDate } from '../lib/dates';

export function RemindersPage() {
  const { data, add, update, remove } = useCampus();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const list = [...data.reminders].sort((a, b) => Number(a.done) - Number(b.done) || (a.date || '9999').localeCompare(b.date || '9999'));
  const save = (e) => {
    e.preventDefault();
    if (!title.trim()) return setError('Write what you want to remember');
    add('reminders', { title: title.trim(), date, done: false });
    setTitle(''); setDate('');
    return setError('');
  };
  return (
    <>
      <PageTitle title="Reminders">Small things to remember, like bringing your lab file or paying a fee. Only you can see these.</PageTitle>
      <form onSubmit={save} noValidate className="mb-6 grid items-start gap-3 rounded-3xl bg-butter p-5 sm:grid-cols-[1fr_180px_auto]">
        <Field label="Reminder" error={error}><input value={title} maxLength={140} onChange={(e) => setTitle(e.target.value)} placeholder="Bring laptop to class" /></Field>
        <Field label="Date (optional)"><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
        <Button type="submit" variant="primary" size="lg" className="sm:mt-6">Add reminder</Button>
      </form>
      <Sheet>
        {list.length ? (
          <ul className="divide-y divide-ink-line">
            {list.map((r) => (
              <li key={r.id} className="flex items-center gap-2">
                <Tick checked={r.done} label={r.title} onChange={() => update('reminders', r.id, { done: !r.done })}>{r.title}</Tick>
                {r.date && <span className="text-sm text-ink-soft">{showDate(r.date)}</span>}
                <IconButton icon={Trash2} label={`Delete ${r.title}`} onClick={() => remove('reminders', r.id, 'Reminder deleted')} />
              </li>
            ))}
          </ul>
        ) : <Blank>No reminders yet.</Blank>}
      </Sheet>
    </>
  );
}
