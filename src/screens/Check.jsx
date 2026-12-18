import React, { useState } from 'react';
import { confirmChecks, flagQuestion } from '../lib/api.js';
import { when } from '../components/ui.jsx';
import Feedback from '../components/Feedback.jsx';
import { COURSES, findSession } from '../content/courses.js';
import { dayStatus } from '../lib/checks.js';
import { SUBJECTS, SCHEDULE } from '../content/index.js';

const mins = s => s < 60 ? `${s} sec` : `${Math.round(s / 60)} min`;

const VERDICT = { ok: 'Question looks fine', wrong_answer: 'The marked answer is wrong', more_than_one_right: 'More than one answer is right', unclear: 'The question is unclear', other_problem: 'There is a problem with this question' };

function Flag({ a, i, flags, onChange }) {
  const existing = flags?.find(f => f.attempt_id === a.id && f.q_index === i);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [flag, setFlag] = useState(null);
  const f = flag ?? existing;
  if (f?.review) {
    const r = f.review;
    return <div className="note" style={{ marginTop: 6 }}>
      <b>{r.verdict === 'ok' ? '✓ ' : '⚑ '}{VERDICT[r.verdict] ?? 'Reviewed'}</b><br />{r.explanation}
      {r.correct_answer && <><br />Right answer: <b>{r.correct_answer}</b></>}
      {r.student_was_right && <><br /><b>His answer should have been marked right.</b></>}
      {r.suggested_fix && <><br /><span className="muted">Fix: {r.suggested_fix}</span></>}
      {r.verdict !== 'ok' && <><br /><span className="muted">Saved for fixing in the lessons.</span></>}
    </div>;
  }
  if (!open) return <button className="btn link small" onClick={() => setOpen(true)}>⚑ Flag this question</button>;
  async function send() {
    setBusy(true); setErr('');
    try { const { flag } = await flagQuestion(a.id, i, note.trim()); setFlag(flag); onChange?.(); } catch (e) { setErr(e.message); }
    setBusy(false);
  }
  return <div className="stack" style={{ gap: 6, marginTop: 6 }}>
    <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="What looks wrong? (optional)" style={{ minHeight: 60 }} aria-label="What looks wrong" />
    <div className="row"><button className="btn small" disabled={busy} onClick={send}>{busy ? 'Claude is checking it…' : 'Send for review'}</button>
      <button className="btn link small" disabled={busy} onClick={() => setOpen(false)}>Cancel</button></div>
    {err && <p className="err small">{err}</p>}
  </div>;
}

function LessonDetail({ a, flags, onChange }) {
  if (!a) return <p className="muted small">This lesson couldn’t be found.</p>;
  const list = a.details || [];
  return <div className="stack small" style={{ gap: 6 }}>
    <p><b className="num">{a.score}/{a.total}</b>{a.duration_s ? ` · took ${mins(a.duration_s)}` : ''}</p>
    {!list.length && <p className="muted">No question details saved.</p>}
    {list.map((d, i) => (
      <div key={i} className="corr" style={{ borderLeftColor: d.ok ? 'var(--good)' : 'var(--bad)' }}>
        <b>{i + 1}. {d.q}</b><br />
        His answer: {d.ok ? <span className="y">✓ {d.given}</span> : d.given === 'Not sure' ? <span className="pill warn">Not sure</span> : <span className="x">✗ {d.given ?? 'no answer'}</span>}
        {!d.ok && <><br />Right answer: <span className="y">{d.answer}</span></>}
        {Array.isArray(d.options) && <><br /><span className="muted">Options: {d.options.join(' · ')}</span></>}
        {d.tries > 1 && <span className="muted"> · got it on 2nd try</span>}
        {d.away > 0 && <><br /><span className="err">Left the app for {d.away} s</span></>}
        {d.why && <><br /><span className="muted">Explanation he saw: {d.why}</span></>}
        <br /><Flag a={a} i={i} flags={flags} onChange={onChange} />
      </div>
    ))}
  </div>;
}

function WritingDetail({ w }) {
  if (!w) return <p className="muted small">This writing couldn’t be found.</p>;
  return <div className="stack small" style={{ gap: 8 }}>
    <p style={{ whiteSpace: 'pre-wrap' }}>{w.body}</p>
    <p className="muted">{w.word_count} words</p>
    {w.status === 'marked' ? <Feedback fb={w.feedback} parent /> : <p className="muted">Not marked yet.</p>}
  </div>;
}

const SUBJECT_NAMES = { weekly: 'Weekly check', ...Object.fromEntries(Object.entries(SUBJECTS).map(([k, v]) => [k, v.name])) };
const titleOf = (course, a) => a.session_key?.startsWith('wk-')
  ? `Weekly check, w/c ${new Date(a.session_key.slice(3) + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
  : findSession(course, a.session_key)?.title ?? a.session_key;

/** Every lesson he has finished, sent to Dad or not, newest first, with filters. */
function AllLessons({ course, data, onChange }) {
  const [subj, setSubj] = useState('all');
  const [range, setRange] = useState('7');
  const [lowOnly, setLowOnly] = useState(false);
  const [shown, setShown] = useState(30);
  const since = range === 'all' ? 0 : Date.now() - Number(range) * 86400000;
  const checkOf = id => (data.checks ?? []).find(c => c.ref_id === id);
  const list = data.attempts
    .filter(a => (subj === 'all' || a.subject === subj) && Date.parse(a.created_at) >= since)
    .filter(a => !lowOnly || a.score / Math.max(1, a.total) < 0.625 || (a.details ?? []).some(d => d.given === 'Not sure'))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
  const subjects = [...new Set(data.attempts.map(a => a.subject))].filter(Boolean);
  return (
    <section className="stack">
      <h2>All his lessons</h2>
      <p className="muted small">Every lesson he finishes appears here, whether or not he taps Show Dad.</p>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <select value={subj} onChange={e => { setSubj(e.target.value); setShown(30); }} aria-label="Subject">
          <option value="all">All subjects</option>{subjects.map(s => <option key={s} value={s}>{SUBJECT_NAMES[s] ?? s}</option>)}</select>
        <select value={range} onChange={e => { setRange(e.target.value); setShown(30); }} aria-label="Dates">
          <option value="1">Today</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="all">All time</option></select>
        <label className="small"><input type="checkbox" checked={lowOnly} onChange={e => setLowOnly(e.target.checked)} /> Low scores or "Not sure" only</label>
      </div>
      {!list.length && <p className="muted">No lessons match.</p>}
      {list.slice(0, shown).map(a => {
        const low = a.score / Math.max(1, a.total) < 0.625, notSure = (a.details ?? []).filter(d => d.given === 'Not sure').length, c = checkOf(a.id);
        return (
          <details key={a.id} className="card">
            <summary><b>{titleOf(course, a)}</b> <span className={'pill ' + (low ? 'bad' : 'good')}>{a.score}/{a.total}</span>
              {notSure > 0 && <> <span className="pill warn">{notSure} not sure</span></>}
              {c?.confirmed_at && <> <span className="pill good">Checked</span></>}
              <br /><span className="muted small" style={{ fontWeight: 400 }}>{SUBJECT_NAMES[a.subject] ?? a.subject} · {when(a.created_at)}{a.duration_s ? ` · took ${mins(a.duration_s)}` : ''}</span></summary>
            <div className="stack" style={{ marginTop: 10 }}>
              <LessonDetail a={a} flags={data.flags} onChange={onChange} />
              {c && !c.confirmed_at && <p className="muted small">He has sent this to you; confirm it above.</p>}
            </div>
          </details>
        );
      })}
      {list.length > shown && <button className="btn ghost" onClick={() => setShown(shown + 30)}>Show more ({list.length - shown} left)</button>}
    </section>
  );
}

export default function Check({ kid, data, onChange }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const course = COURSES.gcse;
  const checks = data.checks ?? [];
  const pending = checks.filter(c => !c.confirmed_at).sort((a, b) => a.requested_at.localeCompare(b.requested_at));
  const done = checks.filter(c => c.confirmed_at).slice(0, 20);
  const status = dayStatus(SUBJECTS, SCHEDULE, data);
  const attempt = id => data.attempts.find(a => a.id === id);
  const writing = id => [...data.writings, ...(data.projects ?? [])].find(w => w.id === id);

  async function confirm(ids) {
    setBusy(true); setErr('');
    try { await confirmChecks(ids); await onChange(); } catch (e) { setErr(e.message); }
    setBusy(false);
  }
  const item = (c, open) => (
    <details key={c.id} className="card" open={open}>
      <summary><b>{c.label}</b> <span className="muted small" style={{ fontWeight: 400 }}>· {when(c.requested_at)}</span>
        {c.confirmed_at && <> <span className="pill good">Checked</span></>}</summary>
      <div className="stack" style={{ marginTop: 10 }}>
        {c.kind === 'lesson' ? <>
          {(() => { const a = attempt(c.ref_id), s = a && findSession(course, a.session_key); return s ? <p className="muted small">{course.subjects[s.subject]?.name} · {s.title}</p> : null; })()}
          <LessonDetail a={attempt(c.ref_id)} flags={data.flags} onChange={onChange} /></> : <WritingDetail w={writing(c.ref_id)} />}
        {!c.confirmed_at && <button className="btn" disabled={busy} onClick={() => confirm([c.id])}>Checked ✓</button>}
      </div>
    </details>
  );

  return (
    <main className="page">
      <h1>Check {kid.display_name}'s work</h1>
      {!status.weekend && <div className="card" style={status.done ? { borderColor: 'var(--good)', borderWidth: 2 } : {}}>
        <span className="eyebrow">Today</span>
        {status.done ? <b>All checked. Today’s work is done.</b>
          : <span>{status.planned} of {status.total} lessons done · {status.sent} sent to you · {status.confirmed} checked{status.finished && status.sent < status.planned ? '. Some finished lessons haven’t been sent to you yet.' : ''}</span>}
      </div>}
      {err && <p className="err">{err}</p>}
      {!pending.length && <p className="muted">Nothing waiting. When he taps Show Dad on a lesson, it appears here with every question and his answers.</p>}
      {pending.map((c, i) => item(c, i === 0))}
      {pending.length > 1 && <button className="btn ghost" disabled={busy} onClick={() => confirm(pending.map(c => c.id))}>Mark all {pending.length} as checked</button>}
      {done.length > 0 && <details><summary><b>Checked recently ({done.length})</b></summary><div className="stack" style={{ marginTop: 8 }}>{done.map(c => item(c, false))}</div></details>}
      <AllLessons course={course} data={data} onChange={onChange} />
    </main>
  );
}
