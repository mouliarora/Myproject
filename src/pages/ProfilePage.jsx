import React, { useRef, useState } from 'react';
import { useCampus, readData, EMPTY_DATA } from '../store/CampusStore';
import { PageTitle, Sheet } from '../components/ui/Page';
import { Field } from '../components/ui/Field';
import { Button } from '../components/ui/Button';

export function ProfilePage() {
  const { data, setStudent, replaceAll, say, today } = useCampus();
  const [form, setForm] = useState({ ...data.student, target: String(data.student.target) });
  const [error, setError] = useState('');
  const [erase, setErase] = useState(false);
  const file = useRef(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = (e) => {
    e.preventDefault();
    const target = Number(form.target);
    if (!Number.isInteger(target) || target < 1 || target > 100) return setError('Use a whole number from 1 to 100');
    setError('');
    setStudent({ name: form.name.trim(), college: form.college.trim(), course: form.course.trim(), semester: form.semester.trim(), target });
    return say('Profile saved');
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = `campushub-backup-${today}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const swap = (next, text) => {
    const old = data;
    replaceAll(next);
    setForm({ ...next.student, target: String(next.student.target) });
    say(text, () => { replaceAll(old); setForm({ ...old.student, target: String(old.student.target) }); });
  };

  const restore = async (e) => {
    const picked = e.target.files[0];
    e.target.value = '';
    if (!picked) return;
    let next = null;
    try { next = readData(JSON.parse(await picked.text())); } catch { /* handled below */ }
    if (next) swap(next, 'Backup restored');
    else say("That file isn't a CampusHub backup");
  };

  return (
    <>
      <PageTitle title="Profile and settings" />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Sheet title="This planner belongs to">
          <form onSubmit={save} noValidate className="space-y-4">
            <Field label="Name"><input value={form.name} maxLength={40} onChange={set('name')} /></Field>
            <Field label="College"><input value={form.college} maxLength={100} onChange={set('college')} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Course"><input value={form.course} maxLength={60} onChange={set('course')} placeholder="B.Tech CSE" /></Field>
              <Field label="Semester"><input value={form.semester} maxLength={20} onChange={set('semester')} placeholder="1" /></Field>
            </div>
            <Field label="Attendance target (%)" error={error} hint="Most colleges ask for 75. Check yours."><input inputMode="numeric" value={form.target} onChange={set('target')} /></Field>
            <Button type="submit" variant="primary" size="lg">Save profile</Button>
          </form>
        </Sheet>
        <Sheet title="Your data">
          <p className="text-[15px] leading-relaxed text-ink-soft">Everything is saved in this browser on this computer. Clearing browser data deletes it, so download a backup sometimes.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="lg" onClick={download}>Download backup</Button>
            <Button size="lg" onClick={() => file.current.click()}>Restore a backup</Button>
            <input ref={file} type="file" accept="application/json,.json" className="hidden" aria-label="Backup file" onChange={restore} />
          </div>
          <div className="mt-6 border-t border-ink-line pt-4">
            {erase ? (
              <div>
                <p className="mb-3 text-[15px] font-semibold text-peach-deep">This removes your name, topics, attendance and everything else.</p>
                <div className="flex gap-2">
                  <Button variant="peach" size="lg" onClick={() => { swap(EMPTY_DATA, 'Everything erased'); setErase(false); }}>Erase everything</Button>
                  <Button variant="ghost" size="lg" onClick={() => setErase(false)}>Keep my data</Button>
                </div>
              </div>
            ) : <Button variant="ghost" size="lg" onClick={() => setErase(true)}>Erase and start again</Button>}
          </div>
        </Sheet>
      </div>
    </>
  );
}
