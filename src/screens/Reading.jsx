import React, { useState } from 'react';
import { READING } from '../content/projects.js';

const KEY = 'so-reading-done';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };

export default function Reading() {
  const [done, setDone] = useState(load);
  const toggle = id => {
    const next = done.includes(id) ? done.filter(x => x !== id) : [...done, id];
    setDone(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
  };
  const subjects = [...new Set(READING.map(r => r.subject))];
  return (
    <main className="page">
      <a href="#/today" className="btn link" style={{ alignSelf: 'flex-start' }}>← Today</a>
      <div className="stack" style={{ gap: 4 }}><h1>Reading list</h1>
        <p className="muted">Real articles and lessons from other websites. Read one, think about the question, then tick it off. {done.length} of {READING.length} read.</p></div>
      {subjects.map(s => (
        <section key={s} className="card"><h3>{s}</h3><div className="list">
          {READING.filter(r => r.subject === s).map(r => (
            <div key={r.id} className="li" style={{ display: 'block' }}>
              <label className="check" style={{ float: 'right' }}><input type="checkbox" checked={done.includes(r.id)} onChange={() => toggle(r.id)} aria-label={'Read ' + r.title} /></label>
              <a href={r.url} target="_blank" rel="noopener noreferrer"><b>{r.title}</b></a>
              <span className="muted small"> · {r.source} · about {r.mins} min</span>
              <br /><span className="small">Think about: {r.think}</span>
            </div>))}
        </div></section>
      ))}
      <a href="#/projects" className="btn ghost">Projects</a>
    </main>
  );
}
