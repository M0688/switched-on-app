import maths from './maths.js';
import english, { PROMPTS, CHECKS } from './english.js';
import science from './science.js';
import statistics from './statistics.js';
import business from './business.js';
import electrical from './electrical.js';
import maths2 from './maths2.js';
import english2 from './english2.js';
import science2 from './science2.js';
import electrical2 from './electrical2.js';
import electrical0 from './electrical0.js';
import bricklaying from './bricklaying.js';
import estimating from './estimating.js';

const def = (id, prefix, name, sessions, extra = {}) =>
  [id, { name, ...extra, sessions: sessions.map(s => ({ ...s, key: prefix + '-' + s.id, subject: id })) }];

/** Subjects in display order. `core` subjects are every day; the rest follow SCHEDULE. */
export const SUBJECTS = Object.fromEntries([
  def('maths', 'm', 'Maths', [...maths, ...maths2], { core: true, icon: '×', qual: 'GCSE' }),
  def('english', 'e', 'English', [...english, ...english2], { core: true, icon: 'Aa', qual: 'GCSE' }),
  def('science', 'sc', 'Science', [...science.filter(s => s.id !== 's2'), ...science2, ...science.filter(s => s.id === 's2')], { icon: '⚗', qual: 'IGCSE Double Award' }),
  def('estimating', 'es', 'Estimating and geometry', estimating, { icon: '△', qual: 'Maths for bricklaying', from: '2026-12-07' }),
  def('business', 'b', 'Business', business, { icon: '£', qual: 'GCSE' }),
  def('bricklaying', 'bk', 'Bricklaying', bricklaying, { icon: '▦', qual: 'Getting ready for college', from: '2026-12-04' }),
  // Electrical was replaced by Bricklaying from Fri 4 Dec 2026. Kept (retired) so his past lessons still count.
  // Statistics was replaced by Estimating and geometry from Mon 7 Dec 2026. Kept (retired) so past lessons still count.
  def('statistics', 'st', 'Statistics', statistics, { icon: '%', qual: 'GCSE', until: '2026-12-07', retired: true }),
  def('electrical', 'el', 'Electrical', [...electrical0, ...electrical, ...electrical2], { icon: '⚡', qual: 'Getting ready for college', until: '2026-12-04', retired: true }),
]);

/** Extra lessons by weekday (0 = Sunday). Maths and English every weekday. No lessons at weekends.
    A subject's `from` / `until` dates (London) limit when it is on the plan. */
export const SCHEDULE = {
  1: ['science', 'bricklaying', 'electrical'],
  2: ['estimating', 'statistics', 'business'],
  3: ['science', 'bricklaying', 'electrical'],
  4: ['estimating', 'statistics', 'business'],
  5: ['science', 'bricklaying', 'electrical'],
  6: [], 0: [],
  allDay: true, // all of the day's lessons open from the start of the day (no 1pm/5pm/9pm blocks)
  perDayFrom: { '2026-12-21': 6 }, // lessons doubled from Mon 21 Dec 2026: 6 per subject a day (was 3)
};

export const ALL = Object.values(SUBJECTS).flatMap(s => s.sessions);
export const byKey = k => ALL.find(s => s.key === k);
export { PROMPTS, CHECKS };

/** Build a fresh set of 8 questions for a session. */
export function makeSet(session) {
  if (session.make) return session.make();
  const seen = new Set(), out = [];
  let guard = 0;
  while (out.length < 8 && guard++ < 200) {
    const g = session.gen();
    if (seen.has(g.q)) continue;
    seen.add(g.q); out.push(g);
  }
  return out;
}
