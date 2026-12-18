import { admin, callClaude, cors, json } from '../_shared/common.ts';

// Flag a question (added 18 Dec 2026): a parent flags one question from a checked lesson. Claude reviews
// the question, options and marked answer, and the flag is saved (status 'open') so the lesson can be fixed.
const MODEL = Deno.env.get('MARKING_MODEL') ?? 'claude-sonnet-5-5';

const SYSTEM = `You check questions in a GCSE-level study app for a 15-year-old in England (maths, English, science, business, bricklaying, estimating).
A parent has flagged a question because the question or its marked answer may be wrong. Check it carefully and independently:
work out the correct answer yourself, check the marked answer is right, that exactly one option is correct, that the wording is clear and
that the explanation is accurate. Be plain and brief. If it is fine, say so and explain why the marked answer is right.
Always respond by calling the record_review tool.`;

const TOOL = {
  name: 'record_review',
  description: 'Record the review of the flagged question.',
  input_schema: {
    type: 'object', required: ['verdict', 'explanation'],
    properties: {
      verdict: { type: 'string', enum: ['ok', 'wrong_answer', 'more_than_one_right', 'unclear', 'other_problem'] },
      explanation: { type: 'string', description: '2-4 plain sentences for the parent.' },
      correct_answer: { type: 'string', description: 'The right answer, if the marked one is wrong.' },
      suggested_fix: { type: 'string', description: 'How the question should be reworded or corrected, if needed.' },
      student_was_right: { type: 'boolean', description: 'True if the student\u2019s answer should have been marked correct.' },
    },
  },
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
    const { data: u } = await admin.auth.getUser(token);
    if (!u?.user) return json({ error: 'Please sign in again.' }, 401);
    const { data: parent } = await admin.from('profiles').select('*').eq('id', u.user.id).single();
    if (!parent || parent.role !== 'parent') return json({ error: 'Only parents can flag questions.' }, 403);

    const { attempt_id, index, note } = await req.json();
    const { data: a } = await admin.from('attempts').select('*').eq('id', attempt_id).maybeSingle();
    if (!a) return json({ error: 'Lesson not found.' }, 404);
    const { data: kid } = await admin.from('profiles').select('family_id').eq('id', a.user_id).single();
    if (kid?.family_id !== parent.family_id) return json({ error: 'Lesson not found.' }, 404);
    const d = (a.details ?? [])[index];
    if (!d) return json({ error: 'Question not found.' }, 404);

    const { data: old } = await admin.from('question_flags').select('*').eq('attempt_id', attempt_id).eq('q_index', index).maybeSingle();
    if (old?.review) return json({ flag: old });

    const q = [
      `Lesson: ${a.session_key} (${a.subject})`,
      d.passage ? `Passage:\n${d.passage}` : '',
      `Question: ${d.q}`,
      Array.isArray(d.options) ? `Options: ${d.options.map((o: string) => `"${o}"`).join(', ')}` : 'Typed answer (no options)',
      `Marked correct answer: ${d.answer}`,
      `Student answered: ${d.given ?? 'no answer'} (${d.ok ? 'marked right' : 'marked wrong'})`,
      d.why ? `Explanation shown to him: ${d.why}` : '',
      note ? `Parent's note: ${String(note).slice(0, 1000)}` : '',
    ].filter(Boolean).join('\n');
    const out = await callClaude({ model: MODEL, max_tokens: 1000, system: SYSTEM, tools: [TOOL], tool_choice: { type: 'tool', name: 'record_review' }, messages: [{ role: 'user', content: q }] });
    const review = (out.content ?? []).find((b: { type: string }) => b.type === 'tool_use')?.input ?? null;

    const row = { student_id: a.user_id, flagged_by: parent.id, attempt_id, q_index: index, session_key: a.session_key, question: d, note: note ? String(note).slice(0, 1000) : null, review, status: review?.verdict === 'ok' ? 'ok' : 'open' };
    const { data: flag, error } = await admin.from('question_flags').upsert(row, { onConflict: 'attempt_id,q_index' }).select().single();
    if (error) throw error;
    return json({ flag });
  } catch (e) {
    console.error(e);
    return json({ error: e instanceof Error ? e.message : 'Something went wrong.' }, 500);
  }
});
