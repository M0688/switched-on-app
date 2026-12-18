import test from 'node:test';
import assert from 'node:assert/strict';
import { dayPlan } from '../src/lib/plan.js';
import { COURSES } from '../src/content/courses.js';

test('Mason\'s lessons double from Mon 21 Dec 2026; the repair course is unchanged', () => {
  const g = COURSES.gcse, r = COURSES.repair;
  const fri = new Date('2026-12-18T10:00:00Z'), mon = new Date('2026-12-21T10:00:00Z');
  assert.equal(dayPlan(g.subjects, g.schedule, [], [], fri).lessonsTotal, 12);
  assert.equal(dayPlan(g.subjects, g.schedule, [], [], mon).lessonsTotal, 24);
  assert.equal(dayPlan(r.subjects, r.schedule, [], [], fri).lessonsTotal, dayPlan(r.subjects, r.schedule, [], [], mon).lessonsTotal);
});
