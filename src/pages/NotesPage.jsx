import React, { useState } from 'react';
import { Bookmark, Plus, Trash2 } from 'lucide-react';
import { useCampus } from '../store/CampusStore';
import { Blank, PageTitle } from '../components/ui/Page';
import { Button } from '../components/ui/Button';
import { IconButton } from '../components/ui/IconButton';
import { Field, SubjectSelect } from '../components/ui/Field';
import { SubjectName } from '../components/planner/SubjectName';
import { cn } from '../lib/utils';

export function NotesPage() {
  const { data, add, update, remove } = useCampus();
  const [id, setId] = useState(null);
  const [q, setQ] = useState('');
  const [sub, setSub] = useState('all');
  const word = q.trim().toLowerCase();
  const list = data.notes
    .filter((n) => (sub === 'all' || n.subjectId === sub) && `${n.title} ${n.body}`.toLowerCase().includes(word))
    .sort((a, b) => Number(b.saved) - Number(a.saved) || b.edited - a.edited);
  const note = data.notes.find((n) => n.id === id);
  const change = (patch) => update('notes', note.id, { ...patch, edited: Date.now() });
  const create = () => setId(add('notes', { title: '', body: '', subjectId: sub === 'all' ? data.subjects[0].id : sub, saved: false, edited: Date.now() }).id);

  return (
    <>
      <PageTitle title="Notes" action={<Button variant="primary" size="lg" onClick={create}><Plus className="h-4 w-4" />New note</Button>}>
        Your notes save by themselves as you type.
      </PageTitle>
      {!data.notes.length ? <Blank>No notes yet. Start one for a class you had today.</Blank> : (
        <div className="grid items-start gap-6 lg:grid-cols-[330px_1fr]">
          <div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              <Field label="Search"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes" /></Field>
              <Field label="Subject">
                <select value={sub} onChange={(e) => setSub(e.target.value)}>
                  <option value="all">All subjects</option>
                  {data.subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </Field>
            </div>
            <ul className="mt-4 space-y-1.5">
              {list.map((n) => (
                <li key={n.id}>
                  <button type="button" aria-current={n.id === id ? 'true' : undefined} onClick={() => setId(n.id)} className={cn('w-full rounded-xl border px-4 py-3 text-left ch-focus-ring', n.id === id ? 'border-ink bg-butter' : 'border-ink-line bg-surface hover:bg-surface-tint')}>
                    <span className="flex items-center gap-2 text-base font-semibold text-ink"><span className="truncate">{n.title || 'Untitled note'}</span>{n.saved && <Bookmark aria-label="Bookmarked" className="h-4 w-4 shrink-0 fill-current" />}</span>
                    <SubjectName id={n.subjectId} className="text-sm text-ink-soft" />
                  </button>
                </li>
              ))}
              {!list.length && <li className="text-[15px] text-ink-soft">No note matches.</li>}
            </ul>
          </div>
          {note ? (
            <div className="space-y-3 rounded-3xl border border-ink-line bg-surface p-5 shadow-soft">
              <div className="flex flex-wrap items-end gap-2">
                <Field label="Title" className="min-w-[200px] flex-1"><input value={note.title} maxLength={140} onChange={(e) => change({ title: e.target.value })} placeholder="What is this note about?" /></Field>
                <Field label="Subject" className="w-44"><SubjectSelect subjects={data.subjects} value={note.subjectId} onChange={(e) => change({ subjectId: e.target.value })} /></Field>
                <IconButton icon={Bookmark} aria-pressed={note.saved} label={note.saved ? 'Remove bookmark' : 'Bookmark this note'} className={note.saved ? 'bg-butter text-ink' : ''} onClick={() => update('notes', note.id, { saved: !note.saved })} />
                <IconButton icon={Trash2} label="Delete this note" onClick={() => { remove('notes', note.id, 'Note deleted'); setId(null); }} />
              </div>
              <Field label="Note"><textarea value={note.body} maxLength={50000} rows={16} className="h-auto py-3 leading-relaxed" onChange={(e) => change({ body: e.target.value })} /></Field>
            </div>
          ) : <Blank>Choose a note to read or edit it.</Blank>}
        </div>
      )}
    </>
  );
}
