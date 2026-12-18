/* Brick by Brick: Mason's ongoing practical bricklaying project (agreed 18 Dec 2026).
   One stage a week: research the tools, source and buy them, then a hands-on practical each week.
   A stage opens on its week's Monday, once the previous stage's log has been sent. Each stage ends with
   a "show Dad" check and a short written log, marked like any other project. */
import P from './bricklayingPractical.js';
import { table, ul, slip } from './kit.js';

export const BRICK_START = '2026-12-14'; // Monday of week 1 (so week 1 is open from 18 Dec; week 2 from Mon 21 Dec)
export const BRICK_NAME = 'Brick by Brick';

const check = items => `<div class="note"><b>Show Dad, then write your log:</b>${ul(items)}</div>`;
const doit = items => `<h3>This week</h3><ol>${items.map(i => `<li>${i}</li>`).join('')}</ol>`;

const research = {
  title: 'Research the tools', sub: 'What a bricklayer\u2019s kit is, and what it costs',
  brief: `<p>Welcome to <b>Brick by Brick</b>. Over the next few weeks you will kit yourself out like a real bricklayer and build practice walls at home, one skill a week. This week is research: no buying yet.</p>
<p>You will build small practice walls on a flat, hard spot with lime mortar (no cement), so the walls can be knocked down and the bricks reused. You need these tools:</p>
${table(['Tool', 'What it\u2019s for'], [
    ['Brick trowel', 'Spreading mortar and laying bricks'], ['Pointing trowel', 'Filling and tidying joints'],
    ['Spirit level (about 600 mm)', 'Checking level and plumb'], ['Line and pins (or line blocks)', 'Keeping courses straight'],
    ['Tape measure (5 m)', 'Setting out and checking'], ['Club hammer and brick bolster', 'Cutting bricks'],
    ['Half-round jointer', 'Finishing joints'], ['Bucket, mixing tub (trug), spot board', 'Mixing and holding mortar'],
    ['Soft hand brush', 'Brushing the wall clean'],
    ['Safety glasses, builder\u2019s gloves, FFP2 dust mask', 'Protecting your eyes, skin and lungs'],
  ])}
${slip('Cheapest isn\u2019t always best. A trowel that bends or a level that isn\u2019t true will make every wall worse. Look for the best value, not the lowest price.')}
${doit(['Look up every tool on at least <b>two</b> websites (a builders\u2019 merchant and a DIY store).', 'For each one, write down the price at each shop, and which you would choose and why.', 'Find out what size brick trowel beginners use, and why.', 'Add up the total cost of the kit.'])}
${check(['Your price list for every tool, from two shops', 'Your total'])}`,
  log: 'Write up your research: the tools you need, what each one is for, where you found the best value, and your total cost.',
};

const source = {
  title: 'Source and buy', sub: 'Find the materials, then buy the kit with Dad',
  brief: `<p>Now you know what you need, it\u2019s time to buy it. This week you add the <b>materials</b> to your list, find the best deal and go shopping with Dad.</p>
${table(['Material', 'How much', 'Where'], [
    ['Bricks', 'About 50. Reclaimed or seconds are fine and cheaper.', 'Builders\u2019 merchant, reclamation yard, or local selling sites'],
    ['Soft building sand', '2 or 3 small bags (about 25 kg each)', 'Builders\u2019 merchant or DIY store'],
    ['Hydrated lime', '1 bag (about 25 kg)', 'Builders\u2019 merchant or DIY store'],
  ])}
<p>A practice wall 6 bricks long and 7 courses high needs 6 \u00d7 7 = 42 bricks. Add a few spare for cutting and breakages: about 50.</p>
${slip('Lime powder is harsh on eyes, skin and lungs. Store it off the ground, covered and dry, and only open it wearing glasses, gloves and a mask.')}
${doit(['Add the materials to last week\u2019s list and check the prices again.', 'Look for cheap or free bricks (reclamation yards, local selling sites).', 'Agree the final list and budget with Dad.', 'Go and buy it together. Ask for <b>soft building sand</b> and <b>hydrated lime</b>.', 'Choose and clear your work spot: flat and hard, like a patio or plywood on level ground. Store everything dry.'])}
${check(['The final list, with what you actually paid', 'Your kit laid out and ticked off', 'Your work spot'])}`,
  log: 'Write up the shopping: what you bought, where, what it cost compared with your budget, and how you chose your bricks.',
};

const LOGS = {
  bp2: 'Write up how you mixed your mortar: the ratio, the steps, how you knew it was right, and anything that went wrong.',
  bp3: 'Write up laying your first course: how you spread the bed, how you laid each brick, and how you checked it.',
  bp4: 'Write up building with line and pins: the order you built in, how the line helped, and how high your wall was.',
  bp5: 'Write up checking your wall: how you made the gauge rod, and any course that was out and how you fixed it.',
  bp6: 'Write up cutting bricks: how you did it safely, how clean your cuts were, and how you used the half bats.',
  bp7: 'Write up finishing the joints: when you knew the mortar was ready, the order you jointed in, and how it looked.',
  bp8: 'Write up building the corner: how the bricks swapped each course, and your 3-4-5 check measurements.',
  bp9: 'Write up your review: your score out of 12 on each check, what you are best at, and what you will practise next.',
};

export const STAGES = [research, source, ...P.slice(1).map(l => ({
  title: l.title.replace(/^Practical \d+: /, ''), sub: l.sub, brief: l.lesson, log: LOGS[l.id],
}))].map((s, i) => ({ ...s, n: i + 1 }));

export const stageTitle = s => `${BRICK_NAME}, week ${s.n}: ${s.title}`;

/** Which stage number is the latest to open by this date (by week only). 0 before the start. */
export function weekOpen(dayKey) {
  if (dayKey < BRICK_START) return 0;
  const days = Math.floor((Date.parse(dayKey + 'T12:00:00Z') - Date.parse(BRICK_START + 'T12:00:00Z')) / 86400000);
  return Math.min(STAGES.length, Math.floor(days / 7) + 1);
}
