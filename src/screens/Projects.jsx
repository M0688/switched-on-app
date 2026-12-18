import React, { useState } from 'react';
import { PROJECTS, PROJECT_PREFIX, projectById, readingById } from '../content/projects.js';
import { submitWriting, markWriting } from '../lib/api.js';
import Feedback from '../components/Feedback.jsx';
import ShowDad from '../components/ShowDad.jsx';
import { when } from '../components/ui.jsx';
import { STAGES, BRICK_NAME, stageTitle, weekOpen } from '../content/brickProject.js';
import { dayKey } from '../lib/stats.js';

const words = t => (t.trim().match(/\S+/g) || []).length;
const dkey = id => 'so-project-draft-' + id;
const load = id => { try { return localStorage.getItem(dkey(id)) || ''; } catch { return ''; } };
const store = (id, t) => { try { localStorage.setItem(dkey(id), t); } catch { /* private mode */ } };
const subsFor = (data, p) => data.projects.filter(w => w.title === PROJECT_PREFIX + p.title);

export function ReadingLinks({ ids }) {
  return <div className="list">{ids.map(readingById).map(r => (
    <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="li" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <b>{r.title}</b> <span className="muted small">· {r.source} · about {r.mins} min</span>
      <br /><span className="small">Think about: {r.think}</span>
    </a>))}</div>;
}

/** Brick by Brick stages as projects: open by week, and only once the previous log is sent. */
function brickStages(data) {
  const open = weekOpen(dayKey(new Date()));
  return STAGES.map(s => {
    const p = { id: 'brick-' + s.n, subject: BRICK_NAME, title: stageTitle(s), short: s.title, brief: s.brief, log: s.log, words: [100, 300], reading: [], n: s.n };
    return p;
  }).map((p, i, all) => ({ ...p, open: p.n <= open && (i === 0 || subsFor(data, all[i - 1]).length > 0) }));
}

export default function Projects({ data, onSaved, id }) {
  const stages = brickStages(data);
  const p = id && (projectById(id) ?? stages.find(s => s.id === id && s.open));
  if (id === 'brick') return <BrickList stages={stages} data={data} />;
  if (!p) return (
    <main className="page">
      <a href="#/today" className="btn link" style={{ alignSelf: 'flex-start' }}>← Today</a>
      <div className="stack" style={{ gap: 4 }}><h1>Projects</h1>
        <p className="muted">Longer pieces of writing about bricklaying and your subjects. Read the links, then write it up for Claude to mark. Take your time: a project can take a few days.</p></div>
      <a href="#/projects/brick" className="card" style={{ borderColor: 'var(--accent)', borderWidth: 2, textDecoration: 'none', color: 'inherit' }}>
        <span className="eyebrow">Ongoing practical project</span><b>{BRICK_NAME}</b>
        <span className="muted small">Kit yourself out and build practice walls at home, one stage a week. {(() => { const s = stages.filter(x => x.open && !subsFor(data, x).length)[0]; return s ? `Now: week ${s.n}, ${s.short}.` : 'Next stage opens next week.'; })()}</span>
      </a>
      <h3>Written projects</h3>
      <div className="list">{PROJECTS.map(x => {
        const subs = subsFor(data, x), marked = subs.find(s => s.status === 'marked');
        return <a key={x.id} href={'#/projects/' + x.id} className="li" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
          <span className="eyebrow">{x.subject}</span><br /><b>{x.title}</b>
          <span className="muted small"> · {marked ? `Done: ${marked.feedback?.score_out_of_10}/10` : subs.length ? 'Sent' : load(x.id) ? 'Draft started' : `${x.words[0]}–${x.words[1]} words`}</span>
        </a>;
      })}</div>
      <a href="#/reading" className="btn ghost">Reading list</a>
    </main>
  );
  return <Project key={p.id} p={p} data={data} onSaved={onSaved} />;
}

function BrickList({ stages, data }) {
  return (
    <main className="page">
      <a href="#/projects" className="btn link" style={{ alignSelf: 'flex-start' }}>← Projects</a>
      <div className="stack" style={{ gap: 4 }}><h1>{BRICK_NAME}</h1>
        <p className="muted">Your practical bricklaying project. One stage a week: do the job, show Dad, then write a short log. Each stage opens on Monday once the last log is sent.</p></div>
      <div className="list">{stages.map(s => {
        const subs = subsFor(data, s), marked = subs.find(w => w.status === 'marked');
        const inner = <><span className="eyebrow">Week {s.n}</span><br /><b>{s.short}</b>
          <span className="muted small"> · {marked ? `Done: ${marked.feedback?.score_out_of_10}/10` : subs.length ? 'Log sent' : s.open ? 'Open now' : 'Locked'}</span></>;
        return s.open ? <a key={s.id} href={'#/projects/' + s.id} className="li" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>{inner}</a>
          : <div key={s.id} className="li" style={{ display: 'block', opacity: .55 }}>{inner}</div>;
      })}</div>
    </main>
  );
}

function Project({ p, data, onSaved }) {
  const [text, setText] = useState(() => load(p.id));
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const [result, setResult] = useState(null);
  const [lastId, setLastId] = useState(null);
  const wc = words(text), subs = subsFor(data, p);
  const upd = t => { setText(t); store(p.id, t); };

  async function send() {
    setErr(''); setBusy('Saving…');
    try {
      const sub = await submitWriting(PROJECT_PREFIX + p.title, text.trim(), wc); setLastId(sub.id);
      upd(''); onSaved();
      setBusy('Marking… this takes about 30 seconds.');
      const { feedback } = await markWriting(sub.id);
      setResult(feedback); onSaved();
    } catch (e) { setErr(e.message + ' Your project is saved; you can try marking again below.'); onSaved(); }
    setBusy('');
  }
  async function retry(id) {
    setErr(''); setBusy('Marking…'); setLastId(id);
    try { const { feedback } = await markWriting(id); setResult(feedback); onSaved(); } catch (e) { setErr(e.message); }
    setBusy('');
  }

  return (
    <main className="page">
      <a href={p.n ? '#/projects/brick' : '#/projects'} className="btn link" style={{ alignSelf: 'flex-start' }}>← {p.n ? BRICK_NAME : 'Projects'}</a>
      <div className="stack" style={{ gap: 4 }}><span className="eyebrow">{p.n ? `${p.subject} · Week ${p.n}` : `${p.subject} · Project`}</span><h1>{p.short ?? p.title}</h1></div>
      <div className="lesson stack" dangerouslySetInnerHTML={{ __html: p.brief }} />
      {p.reading.length > 0 && <section className="stack"><h3>Read first</h3><ReadingLinks ids={p.reading} /></section>}
      {p.log && <div className="note"><b>Your log:</b> {p.log}</div>}

      {result ? (
        <div className="card" style={{ borderColor: 'var(--accent)', borderWidth: 2 }}>
          <span className="eyebrow">Your feedback</span><Feedback fb={result} />
          <ShowDad kind="writing" refId={lastId} label={`Project: ${p.title}`} checks={data.checks} onSent={onSaved} />
          <button className="btn ghost" onClick={() => setResult(null)}>Write it again</button>
        </div>
      ) : (<>
        <section className="stack">
          <h3>{p.log ? 'Write your log' : 'Write it up'}</h3>
          <textarea style={{ minHeight: 320 }} value={text} placeholder="Plan on paper first, then write here…" aria-label="Your project" onChange={e => upd(e.target.value)} />
          <p className="muted small num">{wc} words · aim for {p.words[0]}–{p.words[1]} · saved on this phone as you type</p>
        </section>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn wide" disabled={!!busy || wc < p.words[0] * 0.6} onClick={send}>
          {busy || (wc < p.words[0] * 0.6 ? `Write at least ${Math.ceil(p.words[0] * 0.6)} words (${wc} so far)` : 'Send for marking')}</button>
      </>)}

      {subs.length > 0 && (
        <section className="card"><h3>What you've sent</h3><div className="list">{subs.map(w => (
          <details key={w.id} className="li" style={{ display: 'block' }}>
            <summary><span className="muted small">{when(w.created_at)}</span></summary>
            <div className="stack" style={{ marginTop: 10 }}>
              {w.status === 'marked' ? <Feedback fb={w.feedback} />
                : <div className="row"><span className="muted">{w.status === 'pending' ? 'Not marked yet.' : 'Marking failed.'}</span>
                  <button className="btn small" disabled={!!busy} onClick={() => retry(w.id)}>Mark it now</button></div>}
              <ShowDad kind="writing" refId={w.id} label={`Project: ${w.title.replace(/^Project: /, '')}`} checks={data.checks} onSent={onSaved} />
              <details><summary>What you wrote ({w.word_count} words)</summary><p style={{ whiteSpace: 'pre-wrap', marginTop: 6 }}>{w.body}</p></details>
            </div>
          </details>))}</div></section>
      )}
    </main>
  );
}
