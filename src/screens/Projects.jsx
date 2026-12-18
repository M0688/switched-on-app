import React, { useState } from 'react';
import { PROJECTS, PROJECT_PREFIX, projectById, readingById } from '../content/projects.js';
import { submitWriting, markWriting } from '../lib/api.js';
import Feedback from '../components/Feedback.jsx';
import { when } from '../components/ui.jsx';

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

export default function Projects({ data, onSaved, id }) {
  const p = id && projectById(id);
  if (!p) return (
    <main className="page">
      <a href="#/today" className="btn link" style={{ alignSelf: 'flex-start' }}>← Today</a>
      <div className="stack" style={{ gap: 4 }}><h1>Projects</h1>
        <p className="muted">Longer pieces of writing about bricklaying and your subjects. Read the links, then write it up for Claude to mark. Take your time: a project can take a few days.</p></div>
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

function Project({ p, data, onSaved }) {
  const [text, setText] = useState(() => load(p.id));
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const [result, setResult] = useState(null);
  const wc = words(text), subs = subsFor(data, p);
  const upd = t => { setText(t); store(p.id, t); };

  async function send() {
    setErr(''); setBusy('Saving…');
    try {
      const sub = await submitWriting(PROJECT_PREFIX + p.title, text.trim(), wc);
      upd(''); onSaved();
      setBusy('Marking… this takes about 30 seconds.');
      const { feedback } = await markWriting(sub.id);
      setResult(feedback); onSaved();
    } catch (e) { setErr(e.message + ' Your project is saved; you can try marking again below.'); onSaved(); }
    setBusy('');
  }
  async function retry(id) {
    setErr(''); setBusy('Marking…');
    try { const { feedback } = await markWriting(id); setResult(feedback); onSaved(); } catch (e) { setErr(e.message); }
    setBusy('');
  }

  return (
    <main className="page">
      <a href="#/projects" className="btn link" style={{ alignSelf: 'flex-start' }}>← Projects</a>
      <div className="stack" style={{ gap: 4 }}><span className="eyebrow">{p.subject} · Project</span><h1>{p.title}</h1></div>
      <div className="lesson stack" dangerouslySetInnerHTML={{ __html: p.brief }} />
      <section className="stack"><h3>Read first</h3><ReadingLinks ids={p.reading} /></section>

      {result ? (
        <div className="card" style={{ borderColor: 'var(--accent)', borderWidth: 2 }}>
          <span className="eyebrow">Your feedback</span><Feedback fb={result} />
          <button className="btn ghost" onClick={() => setResult(null)}>Write it again</button>
        </div>
      ) : (<>
        <section className="stack">
          <h3>Write it up</h3>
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
              <details><summary>What you wrote ({w.word_count} words)</summary><p style={{ whiteSpace: 'pre-wrap', marginTop: 6 }}>{w.body}</p></details>
            </div>
          </details>))}</div></section>
      )}
    </main>
  );
}
