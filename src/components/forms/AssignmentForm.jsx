import React, { useState } from 'react';
import { Field, SubjectSelect } from '../ui/Field';
import { Button } from '../ui/Button';
import { useCampus } from '../../store/CampusStore';

export function AssignmentForm({ item, onDone }) {
  const { data, add, update, say } = useCampus();
  const [form, setForm] = useState(item || { title: '', subjectId: data.subjects[0].id, due: '', priority: 'medium' });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    const bad = {};
    if (!title) bad.title = 'Write what the assignment is';
    if (!form.due) bad.due = 'Choose the last date';
    setErrors(bad);
    if (Object.keys(bad).length) return;
    const values = { title, subjectId: form.subjectId, due: form.due, priority: form.priority };
    if (item) update('assignments', item.id, values);
    else add('assignments', { ...values, done: false });
    say(item ? 'Assignment updated' : 'Assignment added');
    onDone();
  };

  return (
    <form onSubmit={save} noValidate className="mb-4 grid gap-3 rounded-2xl bg-surface-tint p-4 sm:grid-cols-2">
      <Field label="Assignment" error={errors.title} className="sm:col-span-2">
        <input autoFocus value={form.title} maxLength={140} onChange={set('title')} placeholder="Nested loops practice sheet" />
      </Field>
      <Field label="Subject"><SubjectSelect subjects={data.subjects} value={form.subjectId} onChange={set('subjectId')} /></Field>
      <Field label="Last date" error={errors.due}><input type="date" value={form.due} onChange={set('due')} /></Field>
      <Field label="Priority">
        <select value={form.priority} onChange={set('priority')}>
          <option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
        </select>
      </Field>
      <div className="flex items-end gap-2">
        <Button type="submit" variant="primary" size="lg">{item ? 'Save changes' : 'Add assignment'}</Button>
        <Button variant="ghost" size="lg" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  );
}
