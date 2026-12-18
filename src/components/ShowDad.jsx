import React, { useState } from 'react';
import { showDad } from '../lib/api.js';

/** "Show Dad" button for a finished lesson or piece of writing. checks: the student's lesson_checks rows. */
export default function ShowDad({ kind, refId, label, checks, onSent }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(null);
  const c = sent ?? checks?.find(x => x.ref_id === refId);
  if (!refId) return null;
  if (c?.confirmed_at) return <p className="small"><b>✓ Dad has checked this.</b></p>;
  if (c) return <p className="small muted">Sent to Dad. Waiting for him to check it.</p>;
  async function send() {
    setBusy(true); setErr('');
    try { const { check } = await showDad(kind, refId, label); setSent(check); onSent?.(); } catch (e) { setErr(e.message); }
    setBusy(false);
  }
  return <div className="stack" style={{ gap: 4 }}>
    <button className="btn wide" disabled={busy} onClick={send}>{busy ? 'Sending…' : 'Show Dad'}</button>
    {err && <p className="err small">{err}</p>}
  </div>;
}
