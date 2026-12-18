import { admin, cors, isWeekend, json, requireStudent } from '../_shared/common.ts';
import { pushTo } from '../_shared/wellbeing.ts';

// Called by the student's app when every planned lesson for the day is done (added 18 Dec 2026).
// Tells his parents once per day, with a short summary, so they can check his work.
const londonDay = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const auth = await requireStudent(req);
    if (auth.error) return auth.error;
    const { profile } = auth;
    if (isWeekend()) return json({ sent: 0, reason: 'weekend' });
    const day = londonDay();
    const { error } = await admin.from('day_done_log').insert({ user_id: profile.id, day });
    if (error) return json({ sent: 0, reason: 'already sent' });

    // Today's attempts (UK day) for the summary.
    const since = new Date(Date.now() - 36 * 3600 * 1000).toISOString();
    const { data: rows } = await admin.from('attempts').select('score,total,created_at').eq('user_id', profile.id).gte('created_at', since);
    const today = (rows ?? []).filter(r => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date(r.created_at)) === day);
    const got = today.reduce((t, r) => t + r.score, 0), out = today.reduce((t, r) => t + r.total, 0);
    const avg = out ? ` Average ${Math.round(100 * got / out)}%.` : '';

    const { data: parents } = await admin.from('profiles').select('id').eq('family_id', profile.family_id).eq('role', 'parent');
    const sent = await pushTo((parents ?? []).map(p => p.id), {
      title: `${profile.display_name} has finished today's work`,
      body: `${today.length} lesson${today.length === 1 ? '' : 's'} done.${avg} Tap to check everything.`,
      tag: 'day-done', url: './#/',
    });
    return json({ sent });
  } catch (e) {
    console.error(e);
    return json({ error: 'Could not send.' }, 500);
  }
});
