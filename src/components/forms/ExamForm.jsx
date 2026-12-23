import React, { useState } from 'react';
import { Field, SubjectSelect } from '../ui/Field';
import { Button } from '../ui/Button';
import { useCampus } from '../../store/CampusStore';

export function ExamForm({ item, onDone }) {
  const { data, add, update, say } = useCampus();
  const [form, setForm] = useState(item || { title: '', subjectId: data.subjects[0].id, date: '', time: '', venue: '' });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = (e) => {
    e.preventDefault();
    if (!form.date) return setErrors({ date: 'Choose the exam date' });
    const values = {
      title: form.title.trim() || 'Exam', subjectId: form.subjectId, date: form.date, time: form.time, venue: form.venue.trim(),
    };
    if (item) update('exams', item.id, values);
    else add('exams', values);
    say(item ? 'Exam updated' : 'Exam added');
    return onDone();
  };

  return (
    <form onSubmit={save} noValidate className="mb-4 grid gap-3 rounded-2xl bg-surface-tint p-4 sm:grid-cols-2">
      <Field label="Subject"><SubjectSelect autoFocus subjects={data.subjects} value={form.subjectId} onChange={set('subjectId')} /></Field>
      <Field label="Exam name"><input value={form.title} maxLength={60} onChange={set('title')} placeholder="Mid-sem" /></Field>
      <Field label="Date" error={errors.date}><input type="date" value={form.date} onChange={set('date')} /></Field>
      <Field label="Time (optional)"><input type="time" value={form.time} onChange={set('time')} /></Field>
      <Field label="Room (optional)"><input value={form.venue} maxLength={60} onChange={set('venue')} placeholder="Exam hall" /></Field>
      <div className="flex items-end gap-2">
        <Button type="submit" variant="primary" size="lg">{item ? 'Save changes' : 'Add exam'}</Button>
        <Button variant="ghost" size="lg" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  );
}
