import React, { useState } from 'react';
import { confirmChecks } from '../lib/api.js';
import { when } from '../components/ui.jsx';
import Feedback from '../components/Feedback.jsx';
import { COURSES, findSession } from '../content/courses.js';
import { dayStatus } from '../lib/checks.js';
import { SUBJECTS, SCHEDULE } from '../content/index.js';

const mins = s => s < 60 ? `${s} sec` : `${Math.round(s / 60)} min`;

function LessonDetail({ a }) {
  if (!a) return <p className="muted small">This lesson couldn’t be found.</p>;
  const list = a.details || [];
  return <div className="stack small" style={{ gap: 6 }}>
    <p><b className="num">{a.score}/{a.total}</b>{a.duration_s ? ` · took ${mins(a.duration_s)}` : ''}</p>
    {!list.length && <p className="muted">No question details saved.</p>}
    {list.map((d, i) => (
      <div key={i} className="corr" style={{ borderLeftColor: d.ok ? 'var(--good)' : 'var(--bad)' }}>
        <b>{i + 1}. {d.q}</b><br />
        His answer: {d.ok ? <span className="y">✓ {d.given}</span> : <span className="x">✗ {d.given ?? 'no answer'}</span>}
        {!d.ok && <><br />Right answer: <span className="y">{d.answer}</span></>}
        {Array.isArray(d.options) && <><br /><span className="muted">Options: {d.options.join(' · ')}</span></>}
        {d.tries > 1 && <span className="muted"> · got it on 2nd try</span>}
        {d.away > 0 && <><br /><span className="err">Left the app for {d.away} s</span></>}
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
          <LessonDetail a={attempt(c.ref_id)} /></> : <WritingDetail w={writing(c.ref_id)} />}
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
      {done.length > 0 && <><h3>Checked recently</h3>{done.map(c => item(c, false))}</>}
    </main>
  );
}
