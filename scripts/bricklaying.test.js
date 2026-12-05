import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS, SCHEDULE } from '../src/content/index.js';
import { scheduledOn, dayPlan } from '../src/lib/plan.js';
import { buildWeekly, weeklySize } from '../src/content/weekly.js';
import { makeSet } from '../src/content/index.js';

const at = s => new Date(s + 'T12:00:00Z');

test('electrical runs until Thu 3 Dec 2026, bricklaying from Fri 4 Dec', () => {
  assert.equal(scheduledOn(SUBJECTS, SCHEDULE, 'electrical', at('2026-12-02')), true);
  assert.equal(scheduledOn(SUBJECTS, SCHEDULE, 'bricklaying', at('2026-12-02')), false);
  assert.equal(scheduledOn(SUBJECTS, SCHEDULE, 'electrical', at('2026-12-04')), false);
  assert.equal(scheduledOn(SUBJECTS, SCHEDULE, 'bricklaying', at('2026-12-04')), true);
  const items = dayPlan(SUBJECTS, SCHEDULE, [], [], at('2026-12-04')).items.map(i => i.subject);
  assert.deepEqual(items.sort(), ['bricklaying', 'english', 'maths', 'science']);
});

test('statistics runs until Fri 4 Dec 2026, estimating and geometry from Mon 7 Dec', () => {
  assert.equal(scheduledOn(SUBJECTS, SCHEDULE, 'statistics', at('2026-12-03')), true);
  assert.equal(scheduledOn(SUBJECTS, SCHEDULE, 'estimating', at('2026-12-03')), false);
  const tue = dayPlan(SUBJECTS, SCHEDULE, [], [], at('2026-12-08')).items.map(i => i.subject);
  assert.deepEqual(tue.sort(), ['business', 'english', 'estimating', 'maths']);
  for (const s of SUBJECTS.estimating.sessions) assert.equal(makeSet(s).length, 8);
});

test('bricklaying lessons build 8 well-formed questions', () => {
  for (const s of SUBJECTS.bricklaying.sessions) {
    const set = makeSet(s);
    assert.equal(set.length, 8);
    for (const q of set) { assert.ok(q.a >= 0); assert.equal(new Set(q.o).size, q.o.length); }
  }
});

test('weekly check leaves out subjects with no lessons yet', () => {
  const attempts = ['maths', 'english', 'science', 'statistics', 'business', 'electrical'].map(subject => ({ subject, session_key: 'x', created_at: '2026-12-01T10:00:00Z' }));
  const qs = buildWeekly(attempts, 'gcse');
  assert.ok(!qs.some(q => ['bricklaying', 'electrical', 'estimating'].includes(q.subject)));
  assert.equal(qs.length, weeklySize('gcse', attempts));
  const later = buildWeekly([...attempts, { subject: 'bricklaying', session_key: 'bk-b1', created_at: '2026-12-04T10:00:00Z' }], 'gcse');
  assert.equal(later.filter(q => q.subject === 'bricklaying').length, 3);
});
