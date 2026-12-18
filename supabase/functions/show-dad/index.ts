import { admin, cors, json, requireStudent } from '../_shared/common.ts';
import { pushTo } from '../_shared/wellbeing.ts';

// "Show Dad" (added 18 Dec 2026): records a check request for one finished lesson or piece of writing
// and sends his parents a notification. Parents confirm it in their app.
const londonDay = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(d);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const auth = await requireStudent(req);
    if (auth.error) return auth.error;
    const { profile } = auth;
    const { kind, ref_id, label } = await req.json();
    if (!['lesson', 'writing'].includes(kind) || typeof ref_id !== 'string') return json({ error: 'Bad request.' }, 400);
    const table = kind === 'lesson' ? 'attempts' : 'writing_submissions';
    const { data: ref } = await admin.from(table).select('id,user_id,created_at').eq('id', ref_id).maybeSingle();
    if (!ref || ref.user_id !== profile.id) return json({ error: 'Lesson not found.' }, 404);

    const { data: existing } = await admin.from('lesson_checks').select('*').eq('ref_id', ref_id).maybeSingle();
    if (existing) return json({ check: existing });
    const { data: check, error } = await admin.from('lesson_checks').insert({
      student_id: profile.id, kind, ref_id, label: String(label ?? 'Lesson').slice(0, 200), day: londonDay(new Date(ref.created_at)),
    }).select().single();
    if (error) throw error;

    const { data: parents } = await admin.from('profiles').select('id').eq('family_id', profile.family_id).eq('role', 'parent');
    await pushTo((parents ?? []).map(p => p.id), {
      title: `${profile.display_name} wants you to check his work`, body: `${check.label}. Tap to check it.`,
      tag: 'check-' + check.id, url: './#/check',
    });
    return json({ check });
  } catch (e) {
    console.error(e);
    return json({ error: 'Couldn\u2019t send it to Dad. Try again.' }, 500);
  }
});
