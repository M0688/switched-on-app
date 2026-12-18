/* "Show Dad" checks (added 18 Dec 2026). Today's work counts as done once every planned lesson for today
   is finished AND Dad has confirmed a check for each one. */
import { replay, dayPlan } from './plan.js';
import { dayKey } from './stats.js';

export function dayStatus(subjects, schedule, data, now = new Date()) {
  const plan = dayPlan(subjects, schedule, data.attempts, data.writings, now);
  const today = dayKey(now);
  const { events } = replay(subjects, schedule, data.attempts, data.writings);
  const planned = events.filter(e => e.planned && dayKey(e.created_at) === today);
  const byRef = new Map((data.checks ?? []).map(c => [c.ref_id, c]));
  const sent = planned.filter(e => byRef.has(e.id)).length;
  const confirmed = planned.filter(e => byRef.get(e.id)?.confirmed_at).length;
  const finished = !plan.weekend && plan.items.length > 0 && plan.items.every(i => i.finished);
  return { weekend: plan.weekend, finished, planned: planned.length, total: plan.lessonsTotal, sent, confirmed, done: finished && confirmed === planned.length };
}
