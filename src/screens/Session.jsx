import React, { useEffect, useRef, useState } from 'react';
import { makeSet } from '../content/index.js';
import { findSession, isSkipped } from '../content/courses.js';
import { useCourse } from '../lib/course.js';
import { loadDraft, saveDraft, clearDraft } from '../lib/draft.js';
import { lessonAccess } from '../lib/plan.js';
import { saveAttempt } from '../lib/api.js';
import ShowDad from '../components/ShowDad.jsx';
import { PASS } from '../lib/stats.js';
import { TutorSheet, newThread } from '../components/Tutor.jsx';
import { rewardsFor, Float } from '../components/Fishing.jsx';

const strip = html => html.replace(/<[^>]+>/g, '');

function contextFor(session, q) {
  const lines = [`I'm doing the lesson "${session.title}" (${session.subject}).`];
  if (q.p) lines.push(`Passage: ${strip(q.p)}`);
  lines.push(`Question: ${q.q}`);
  if (q.o) lines.push(`Options: ${q.o.join(' | ')}`);
  if (q.done) {
    const mine = q.o ? q.o[q.chosen] : q.last;
    const right = q.o ? q.o[q.a] : `${q.pre ? q.u : ''}${q.a}${q.u && !q.pre ? ' ' + q.u : ''}`;
    lines.push(`I answered: ${mine} (${q.ok ? 'correct' : 'wrong'}). The correct answer is ${right}. Method: ${q.s}`);
  } else lines.push("I haven't answered this yet.");
  return lines.join('\n');
}

function Question({ q, n, onAnswer, onHelp }) {
  const [val, setVal] = useState('');
  const [msg, setMsg] = useState('');
  const ans = (q.pre ? q.u : '') + q.a + (q.u && !q.pre ? ' ' + q.u : '');

  function check() {
    if (q.done) return;
    const v = parseFloat(val.replace(/[£,\s]/g, '').replace('−', '-'));
    if (isNaN(v)) { setMsg('Type a number first.'); return; }
    const tries = (q.tries ?? 0) + 1;
    if (Math.abs(v - q.a) < 1e-9) onAnswer({ done: true, ok: true, tries, last: val });
    else if (tries < 2) { setMsg('Not quite. Look at the worked example and try once more.'); onAnswer({ tries, last: val }); }
    else onAnswer({ done: true, ok: false, tries, last: val });
  }

  return (
    <div className={'q' + (q.done ? (q.ok ? ' ok' : ' no') : '')}>
      {q.p && <div className="passage" dangerouslySetInnerHTML={{ __html: q.p }} />}
      <div className="qhead"><span className="n">{n}.</span><p>{q.q}</p>
        {q.done && <button className="help" onClick={onHelp} aria-label={`Ask the tutor about question ${n}`}>Ask tutor</button>}</div>
      {q.o ? (
        <div className={'opts' + (q.short ? ' short' : '')}>
          {q.o.map((t, j) => (
            <button key={j} className={'opt' + (q.done ? (j === q.a ? ' right' : j === q.chosen ? ' wrong' : '') : '')}
              disabled={q.done} onClick={() => onAnswer({ done: true, ok: j === q.a, chosen: j })}>{t}</button>
          ))}
        </div>
      ) : (
        <form className="ans" onSubmit={e => { e.preventDefault(); check(); }}>
          {q.pre && <span className="unit">{q.u}</span>}
          <input inputMode="decimal" autoComplete="off" value={val} disabled={q.done} aria-label={`Answer to question ${n}`} onChange={e => setVal(e.target.value)} />
          {q.u && !q.pre && <span className="unit">{q.u}</span>}
          <button className="btn small" disabled={q.done}>Check</button>
        </form>
      )}
      {q.done ? (
        <div className={'fb ' + (q.ok ? 'ok' : 'no')}><b>{q.ok ? 'Correct.' : q.o ? 'Not this time.' : `The answer is ${ans}.`}</b><span className="steps">{q.s}</span>
          {!q.ok && <button className="help" style={{ marginTop: 4 }} onClick={onHelp}>Explain this to me</button>}</div>
      ) : msg && <div className="fb try">{msg}</div>}
    </div>
  );
}

export default function Session({ sessionKey, data, onSaved }) {
  const course = useCourse();
  const session = findSession(course, sessionKey);
  // Decided once when the lesson is opened, so finishing it doesn't lock the screen.
  // Lessons below a placement level aren't in the plan but stay open as extra practice.
  const [access] = useState(() => isSkipped(course, data.attempts, sessionKey) ? { ok: true, planned: false }
    : lessonAccess(course.planSubjects(data.attempts), course.schedule, data.attempts, data.writings, sessionKey));
  const tried = data.attempts.some(a => a.session_key === sessionKey);
  const [showLesson, setShowLesson] = useState(!tried);
  // An unfinished set of questions for this lesson comes back as it was left.
  const [draft] = useState(() => session && !session.writing ? loadDraft(sessionKey) : null);
  const [qs, setQs] = useState(() => session && !session.writing ? (draft?.qs ?? makeSet(session).map(q => ({ ...q }))) : []);
  const [saved, setSaved] = useState(null);
  const [savedId, setSavedId] = useState(null);
  const [saveErr, setSaveErr] = useState('');
  const started = useRef(draft?.started ?? Date.now());
  // New lessons: the questions stay locked for a short while so the explanation gets read first.
  const lockSecs = course.readFirst && !tried && !draft ? course.readFirst : 0;
  const [now, setNow] = useState(Date.now());
  const waitLeft = Math.max(0, Math.ceil(lockSecs - (now - started.current) / 1000));
  useEffect(() => { if (waitLeft > 0) { const t = setTimeout(() => setNow(Date.now()), 1000); return () => clearTimeout(t); } }, [waitLeft, now]);
  const [help, setHelp] = useState(null);
  // One question at a time: the first unanswered one (a restored draft picks up where it left off).
  const [cur, setCur] = useState(() => { const k = qs.findIndex(q => !q.done); return k < 0 ? 0 : k; });
  const qTop = useRef(null);
  function next() { setCur(c => c + 1); setTimeout(() => qTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0); }
  const threads = useRef({});
  const [, force] = useState(0);
  const saving = useRef(false);

  // Leaving the app while the questions are showing (e.g. to look answers up elsewhere) is recorded
  // per question: seconds away, and how soon after coming back the answer was given. Parents see it.
  const away = useRef({ ms: 0, since: null, back: null });
  const live = waitLeft === 0 && saved == null;
  useEffect(() => {
    if (draft?.hiddenAt) { away.current.ms += Date.now() - draft.hiddenAt; away.current.back = Date.now(); }
  }, []);
  useEffect(() => {
    if (!live) return;
    const onVis = () => {
      const a = away.current;
      if (document.visibilityState === 'hidden') {
        a.since = Date.now();
        saveDraft(sessionKey, { qs: qsRef.current, started: started.current, hiddenAt: a.since });
      } else if (a.since) { a.ms += Date.now() - a.since; a.since = null; a.back = Date.now(); }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [live]);
  const qsRef = useRef(qs); qsRef.current = qs;

  useEffect(() => {
    if (qs.length && qs.every(q => q.done) && saved == null && !saving.current) { saving.current = true; save(qs); }
    else if (saved == null && qs.some(q => q.done || q.tries)) saveDraft(sessionKey, { qs, started: started.current });
  }, [qs]);

  const done = qs.filter(q => q.done).length, ok = qs.filter(q => q.ok).length;
  const subj = session ? course.subjects[session.subject] : null;
  const idx = subj ? subj.sessions.indexOf(session) : -1;

  if (!session) return <main className="page"><p>That lesson wasn't found.</p><a href="#/practice">Back to Practice</a></main>;
  if (session.writing) { window.location.hash = '#/writing'; return null; }
  if (!access.ok) return (
    <main className="page"><a href="#/today" className="btn link" style={{ alignSelf: 'flex-start' }}>← Today</a>
      <div className="card"><h2>{session.title}</h2><p>{access.why}</p><a className="btn" href="#/today">Back to Today</a></div></main>);

  async function save(list) {
    const score = list.filter(q => q.ok).length;
    const row = {
      session_key: session.key, subject: session.subject, score, total: list.length,
      duration_s: Math.round((Date.now() - started.current) / 1000),
      details: list.map(q => ({ q: q.q, kind: q.o ? 'mc' : 'number', ok: q.ok, given: q.o ? q.o[q.chosen] : q.last, answer: q.o ? q.o[q.a] : String(q.a),
        options: q.o ?? undefined, tries: q.tries ?? 1, secs: q.at ? Math.round((q.at - started.current) / 1000) : null,
        away: q.away || 0, afterBack: q.afterBack ?? null,
        why: q.s ? String(q.s).slice(0, 400) : undefined, passage: q.p ? String(q.p).slice(0, 1200) : undefined })),
    };
    try { const rowSaved = await saveAttempt(row); clearDraft(session.key); setSavedId(rowSaved.id); setSaved(score); setSaveErr(''); onSaved(); }
    catch (e) { setSaveErr(e.message); }
    saving.current = false;
  }

  function answer(i, patch) {
    let stamp = {};
    if (patch.done) {
      const a = away.current, t = Date.now();
      stamp = { at: t, away: Math.round(a.ms / 1000), afterBack: a.back ? Math.round((t - a.back) / 1000) : null };
      a.ms = 0; a.back = null;
    }
    setQs(list => list.map((q, k) => k === i ? { ...q, ...patch, ...stamp } : q));
  }

  function again() {
    clearDraft(session.key);
    setQs(makeSet(session).map(q => ({ ...q }))); setCur(0); setSaved(null); setSavedId(null); threads.current = {}; started.current = Date.now();
    window.scrollTo({ top: 0 });
  }

  const h = help != null ? (threads.current[help] ??= { id: newThread(), messages: [] }) : null;

  return (
    <main className="page">
      <a href="#/today" className="btn link" style={{ alignSelf: 'flex-start' }}>← Today</a>
      <div className="stack" style={{ gap: 4 }}>
        <span className="eyebrow">{subj.name} · {access.planned ? 'Today\u2019s lesson' : 'Extra practice'}</span>
        <h1>{session.title}</h1>
      </div>

      <div className="lesson">
        <button className="lesson-toggle" onClick={() => setShowLesson(s => !s)} aria-expanded={showLesson}>
          <h3>Lesson</h3><span className="muted small">{showLesson ? 'Hide' : 'Show'}</span></button>
        {showLesson && <div className="stack" dangerouslySetInnerHTML={{ __html: session.lesson }} />}
      </div>

      <h2>Practice</h2>
      <p className="muted small" style={{ marginTop: -8 }}>Have a go at every question yourself. Once you've answered, you can ask the tutor about it.{course.rewards ? ' Leaving the app during the questions is recorded.' : ''}</p>
      {waitLeft > 0 ? (
        <div className="note" role="status"><b>Read the lesson first.</b> The questions unlock in {Math.floor(waitLeft / 60)}:{String(waitLeft % 60).padStart(2, '0')}.</div>
      ) : saved != null ? qs.map((q, i) => <Question key={i + q.q} q={q} n={i + 1} onAnswer={p => answer(i, p)} onHelp={() => setHelp(i)} />)
      : qs[cur] && (
        <div className="stack" ref={qTop} style={{ scrollMarginTop: 12 }}>
          <span className="muted small">Question {cur + 1} of {qs.length}</span>
          <Question key={cur + qs[cur].q} q={qs[cur]} n={cur + 1} onAnswer={p => answer(cur, p)} onHelp={() => setHelp(cur)} />
          {qs[cur].done && cur < qs.length - 1 && <button className="btn" style={{ alignSelf: 'flex-start' }} onClick={next}>Next question</button>}
        </div>
      )}

      {saved != null && (
        <div className="card" style={{ borderColor: 'var(--accent)', borderWidth: 2 }}>
          <h2>{saved} out of {qs.length}</h2>
          <p>{saved >= PASS ? 'Great work. You\u2019ve got this one.'
            : saved >= 4 ? 'Not bad. Read the explanations on the ones you missed; this lesson will come back for review later.'
            : 'This one needs more work. Read through the answers above; it will come back for review later.'}</p>
          {course.rewards && <FishingNote data={data} attemptId={savedId} />}
          {course.rewards && <ShowDad kind="lesson" refId={savedId} label={`${course.subjects[session.subject]?.name ?? ''}: ${session.title} (${saved}/${qs.length})`} checks={data.checks} onSent={onSaved} />}
          <div className="row"><a className="btn" href="#/today">Back to Today</a><button className="btn ghost" onClick={again}>New questions</button></div>
        </div>
      )}
      {saveErr && <div className="card"><p className="err">Couldn't save your score: {saveErr}</p><button className="btn" onClick={() => save(qs)}>Try again</button></div>}

      {saved == null && waitLeft === 0 && (
        <div className="sticky-score"><span>{ok} correct</span><div className="bar"><i style={{ width: (done / qs.length * 100) + '%' }} /></div><span className="muted">{done} of {qs.length} answered</span></div>
      )}

      <TutorSheet open={help != null} onClose={() => setHelp(null)} title={help != null ? `Question ${help + 1}` : ''}
        threadId={h?.id} sessionKey={session.key} context={help != null ? contextFor(session, qs[help]) : ''}
        messages={h?.messages ?? []} setMessages={fn => { h.messages = typeof fn === 'function' ? fn(h.messages) : fn; force(x => x + 1); }}
        intro={help != null && qs[help].ok ? "Nice. Want to check you really understand it?" : "Let's look at where it went wrong. What did you do?"}
        chips={help != null && qs[help].ok ? ['Why is that the answer?', 'Give me a harder one'] : ['Explain the method step by step', 'Where did I go wrong?', 'Give me a similar one to try']} />
    </main>
  );
}

/** What this lesson earned in fishing time. The hidden minimum is never explained to him. */
function FishingNote({ data, attemptId }) {
  if (!attemptId) return null;
  const r = rewardsFor(data);
  const l = r.lessons.find(x => x.attemptId === attemptId);
  if (!data.attempts.some(a => a.id === attemptId)) return <p className="muted small">Working out your fishing time…</p>;
  let text, strong = false;
  if (!l) text = 'Extra practice doesn\u2019t earn fishing time, but it all helps.';
  else if (l.counted) { text = '+10 minutes of fishing time.'; strong = true; }
  else text = 'No fishing time for this one. Take it a bit slower next time.';
  return (
    <div className="row" style={{ flexWrap: 'nowrap', background: 'var(--amber-soft)', borderRadius: 10, padding: '8px 10px' }}>
      <Float />
      <div className="stack" style={{ gap: 2 }}>
        <span style={{ fontWeight: strong ? 700 : 400 }}>{text}</span>
        {r.perfectDayToday && r.thisWeek.bonus?.reason === 'perfect-day' && <b>100% on every lesson today: 24-hour fishing session earned!</b>}
        {r.thisWeek.bonus?.reason === 'perfect-subject' && <b>{r.thisWeek.bonus.label}: 24-hour fishing session earned!</b>}
        {r.thisWeek.bonus?.reason === 'full-week' && <b>Every lesson this week done, average {Math.round(r.thisWeek.progress.avg * 100)}%: 24-hour fishing session earned!</b>}
        <a href="#/fishing" className="small">Bank: {Math.floor(r.availableMin / 60)}h {r.availableMin % 60}m</a>
      </div>
    </div>
  );
}
