/* Bricklaying practicals (added 18 Dec 2026). Hands-on lessons done at home with small, cheap materials.
   The practice wall uses LIME mortar (no cement), so it never sets rock-hard: the wall can be knocked down,
   the bricks cleaned and laid again. Used as the stages of the ongoing project Brick by Brick (see brickProject.js); the question banks are kept but not used. */
import { fromBank, ex, slip, ul, table } from './kit.js';

const check = items => `<div class="note"><b>Show Dad, then write your log:</b>${ul(items)}</div>`;
const doit = items => `<h3>Your practical</h3><ol>${items.map(i => `<li>${i}</li>`).join('')}</ol>`;

export default [
{
  id: 'bp1', title: 'Practical 1: Sourcing tools and materials', sub: 'Plan and buy a small kit for practice walls',
  lesson: `<p>Before you can lay a brick you need the right kit. A real bricklayer buys their own hand tools, so this is your first job: make a shopping list, work out the cost and go and buy it with Dad.</p>
<p>You will build small practice walls on a flat, hard spot (a patio, or a sheet of plywood on level ground). No foundation is needed, because you will knock the wall down and build it again.</p>
<h3>Tools</h3>
${table(['Tool', 'Why you need it', 'Rough price'], [
    ['Brick trowel (about 11 inch)', 'Spreading mortar and laying bricks', '£12–£25'],
    ['Pointing trowel', 'Filling and tidying joints', '£5–£10'],
    ['Spirit level (600 mm)', 'Checking level and plumb', '£10–£20'],
    ['Line and pins (or line blocks)', 'Keeping courses straight', '£5–£10'],
    ['Tape measure (5 m)', 'Setting out and checking', '£5–£10'],
    ['Club hammer and brick bolster', 'Cutting bricks', '£15–£25 for both'],
    ['Jointer (half-round)', 'Finishing joints', '£3–£8'],
    ['Bucket, mixing tub (trug) and a spot board', 'Mixing and holding mortar. A square of old plywood works as a spot board.', '£10–£15'],
    ['Soft hand brush', 'Brushing the wall clean', '£3–£5'],
  ])}
<h3>Safety kit (not optional)</h3>
${ul(['<b>Safety glasses</b>: for mixing lime and for cutting bricks.', '<b>Gloves</b>: nitrile-coated builder\u2019s gloves.', '<b>Dust mask</b> (FFP2): for tipping lime powder out of the bag.'])}
<h3>Materials</h3>
${table(['Material', 'How much', 'Where'], [
    ['Bricks', 'About 50. Reclaimed or seconds are fine and cheaper.', 'Builders\u2019 merchant, reclamation yard, or free/cheap on local selling sites'],
    ['Soft building sand', '2 or 3 small bags (about 25 kg each)', 'Builders\u2019 merchant or DIY store'],
    ['Hydrated lime', '1 bag (about 25 kg)', 'Builders\u2019 merchant or DIY store'],
  ])}
${ex('Working out how many bricks', 'A practice wall 6 bricks long and 7 courses high needs 6 \u00d7 7 = 42 bricks.', 'Add a few spare for cutting and breakages: about <b>50</b>.')}
<p>Prices are a rough guide only. Part of the job is checking real prices and finding the best deal.</p>
${slip('We use lime and sand only, with no cement. Lime mortar stays soft, so the bricks can be reused. Lime powder is still harsh on eyes and skin: glasses and gloves on every time.')}
${doit(['Write your shopping list with a price next to each item, using a builders\u2019 merchant\u2019s or DIY store\u2019s website.', 'Add up the total. Can you get it cheaper anywhere?', 'Go and buy it with Dad. Ask the staff for <b>soft building sand</b> and <b>hydrated lime</b>.', 'Choose and clear your work spot. Store the lime and sand bags off the ground and covered, so they stay dry.'])}
${check(['Your written list and total', 'Your kit laid out, with every item ticked off', 'Your work spot'])}`,
  make: fromBank([
    ['Why do we use lime mortar with no cement for practice walls?', 'It stays soft, so the bricks can be reused', 'It sets harder than normal mortar', 'It is the only mortar sold in the UK', 'It means you don\u2019t need gloves', 'Lime-only mortar never sets rock-hard, so you can knock the wall down and lay the bricks again.'],
    ['Which tool is used for spreading mortar and laying bricks?', 'Brick trowel', 'Pointing trowel', 'Jointer', 'Spirit level', 'The brick trowel is the big one.'],
    ['A practice wall is 6 bricks long and 7 courses high. How many bricks?', '42', '13', '36', '49', '6 \u00d7 7 = 42. Buy a few spare.'],
    ['Why buy a few more bricks than you need?', 'For cutting and breakages', 'Bricks shrink when they get wet', 'Shops only sell odd numbers', 'Spare bricks make the mortar stronger', 'Some bricks break or get cut, so always allow extra.'],
    ['What should you wear when tipping lime powder out of the bag?', 'Safety glasses, gloves and a dust mask', 'Ear defenders and a hard hat only', 'A hi-vis vest and work boots only', 'Just gloves, as powder can\u2019t hurt eyes', 'Lime is harsh on eyes, skin and lungs.'],
    ['Which sand do you ask for when making mortar?', 'Soft building sand', 'Sharp gravel sand', 'Fine play sand', 'Coarse ballast', 'Soft building sand makes a smooth, workable mortar.'],
    ['How should you store bags of lime and sand?', 'Off the ground and covered, so they stay dry', 'Opened up, so the air can get to them', 'Stood on the grass, out in the open', 'In a damp corner of the garden shed', 'Damp gets in and spoils the lime.'],
    ['What can you use as a cheap spot board?', 'A square of old plywood', 'An old cardboard box lid', 'A sheet of thin plastic', 'A folded old towel', 'A flat board that holds mortar next to you.'],
    ['Where can you find cheap or free bricks?', 'Reclamation yards or local selling sites', 'Only straight from a brick factory', 'At most big supermarkets', 'Only from garden centres', 'Reclaimed bricks are fine for practice.'],
    ['Which tools are used together to cut bricks?', 'Club hammer and bolster', 'Brick trowel and spirit level', 'Tape measure and line pins', 'Jointer and soft hand brush', 'The bolster is struck with the club hammer.'],
  ]),
},
{
  id: 'bp2', title: 'Practical 2: Mixing mortar', sub: 'Make a lime mortar that is just right',
  lesson: `<p>Good mortar is the start of a good wall. Too wet and it squeezes out and the bricks sink. Too dry and it won't stick.</p>
<p>Your mix is <b>1 part hydrated lime to 4 parts soft sand</b>, measured by <b>bucket</b> (or by shovel, as long as every part is the same size).</p>
${ex('Measuring parts', 'Half a bucket of lime + 4 half-buckets of sand.', 'That is 1 part lime to 4 parts sand: a ratio of <b>1 : 4</b>.')}
<h3>How to mix</h3>
<ol><li>Put the sand in the tub first, then the lime on top.</li><li>Mix them <b>dry</b> until the colour is even all the way through, with no streaks.</li><li>Make a hollow in the middle and add a little water.</li><li>Mix, then add more water <b>a bit at a time</b>. It is easy to add water and impossible to take it out.</li></ol>
<p><b>Just right</b> is like thick porridge. It holds its shape on the trowel, and if you hold the trowel on its side the mortar stays on for a moment before sliding off.</p>
${slip('Put your safety glasses on before you open the lime. If lime gets in your eye, rinse it with lots of clean water straight away and tell Dad.')}
${doit(['Safety glasses and gloves on.', 'Measure 1 part lime to 4 parts sand.', 'Mix dry until the colour is even.', 'Add water slowly until it is like thick porridge.', 'Do the trowel test: does it hold its shape?', 'Cover the tub with a lid or bag when you stop, so it doesn\u2019t dry out.'])}
${check(['The colour is even, no streaks', 'It passes the trowel test', 'Your glasses and gloves were on the whole time'])}`,
  make: fromBank([
    ['What is our practice mortar mix?', '1 part lime to 4 parts sand', '4 parts lime to 1 part sand', 'Equal lime and water', 'Sand and water only', '1 : 4, lime to sand.'],
    ['Half a bucket of lime is 1 part. How much sand for a 1 : 4 mix?', '4 half-buckets (2 buckets)', '1 half-bucket of sand', '4 full buckets of sand', '8 full buckets of sand', '4 \u00d7 half a bucket = 2 full buckets.'],
    ['Why mix the lime and sand dry first?', 'So the colour is even and it is mixed all through', 'So the mortar sets hard much faster', 'So the finished mortar weighs less', 'So you need to add less water later', 'Streaks mean patches of weak mortar.'],
    ['How should you add the water?', 'A bit at a time', 'All at once', 'Before the sand', 'Only at the end of the day', 'You can always add more, but you can\u2019t take it out.'],
    ['What should good mortar be like?', 'Like thick porridge, holding its shape on the trowel', 'Runny, like milk, so it pours off', 'Dry and crumbly, like damp sand', 'Stiff and hard, so it snaps', 'Workable but firm.'],
    ['What happens if mortar is too wet?', 'It squeezes out and the bricks sink', 'It sets hard almost straight away', 'It becomes much stronger than normal', 'Nothing, wet mortar works best', 'Wet mortar won\u2019t hold the bricks up.'],
    ['Lime gets in your eye. What do you do?', 'Rinse with lots of clean water straight away and tell Dad', 'Rub it hard until it stops stinging', 'Carry on and wash it out at the end', 'Wipe it away with your dirty glove', 'Rinse straight away, then get help.'],
    ['Why cover the tub when you stop?', 'So the mortar doesn\u2019t dry out', 'To stop it getting heavier', 'To make it set hard', 'So it changes colour', 'A lid or bag keeps it workable.'],
    ['What do you put in the tub first?', 'The sand', 'The water', 'The lime', 'The bricks', 'Sand first, lime on top, then mix dry.'],
    ['A ratio of 1 : 4 means…', '1 part of the first thing to every 4 parts of the second', '1 bucket of mix in total, in 4 goes', 'Mix it for between 1 and 4 minutes', '1 part sand to 4 parts of water', 'Ratios compare parts.'],
  ]),
},
{
  id: 'bp3', title: 'Practical 3: Your first course', sub: 'Spread a bed and lay a straight row',
  lesson: `<p>Now you lay bricks. The first course matters most, because every course above follows it.</p>
<h3>Spreading the bed</h3>
<ol><li>Load the trowel from the spot board.</li><li>Lay the mortar along the line in one smooth stroke, about as long as two bricks.</li><li>Run the point of the trowel along the middle to make a shallow groove (called <b>furrowing</b>).</li></ol>
<h3>Laying a brick</h3>
<ol><li>"Butter" one end of the brick with mortar for the perpend.</li><li>Place it on the bed, frog up, and press it down and against the last brick.</li><li>Tap it down with the end of the trowel handle until the joint is about <b>10 mm</b>.</li><li>Cut off the mortar that squeezes out with the trowel edge and put it back on the board.</li></ol>
${ex('Checking', 'Lay the level along the top of the bricks: the bubble should be in the middle.', 'Hold it against the face: the bricks should line up flat.')}
${slip('Lift bricks one or two at a time, bend your knees, and keep your back straight.')}
${doit(['Mix a small batch of mortar (Practical 2).', 'Lay a straight course of <b>6 bricks</b>, frog up, with 10 mm joints.', 'Check it with the level along the top and the face.', 'Measure three of your joints with the tape.'])}
${check(['The course is level (show Dad the bubble)', 'Joints are about 10 mm', 'The face of the bricks is flat'])}`,
  make: fromBank([
    ['Why does the first course matter most?', 'Every course above follows it', 'It uses the most mortar', 'It is the one people see', 'It doesn\u2019t, they all matter the same', 'Mistakes in the first course carry up the whole wall.'],
    ['What is furrowing?', 'Making a shallow groove along the mortar bed', 'Cutting a brick in half with a bolster', 'Brushing the finished wall clean', 'Mixing the lime and sand together', 'The trowel point runs along the middle of the bed.'],
    ['What is "buttering" a brick?', 'Putting mortar on its end for the perpend', 'Oiling it so it slides into place', 'Painting its face for a neat look', 'Soaking it in water before laying', 'The buttered end forms the upright joint.'],
    ['How thick should the joints be?', 'About 10 mm', 'About 1 mm', 'About 30 mm', 'As thick as you like', '10 mm is standard.'],
    ['How do you push a brick down to the right height?', 'Tap it with the end of the trowel handle', 'Stand on it with one foot', 'Hit it hard with the club hammer', 'Leave it to sink in on its own', 'Gentle taps with the handle.'],
    ['What do you do with mortar that squeezes out?', 'Cut it off with the trowel and put it back on the board', 'Leave it there to dry and fall off', 'Wipe it across the brick face', 'Throw it in the bin straight away', 'Clean as you go and reuse it.'],
    ['How do you check the course is level?', 'Lay the spirit level along the top', 'Look at it from far away', 'Measure each brick with a tape', 'Push on it to see if it moves', 'The bubble should sit in the middle.'],
    ['Which way up does a brick with a frog go?', 'Frog up', 'Frog down', 'On its side', 'It doesn\u2019t matter', 'Frog up so it fills with mortar.'],
    ['How should you lift bricks?', 'One or two at a time, knees bent, back straight', 'As many as you can carry at once', 'Bending from your waist, legs straight', 'Throw them over to where you need them', 'Safe lifting protects your back.'],
    ['About how long should one spread of mortar be?', 'About two bricks long', 'The whole wall', 'Half a brick', 'One metre exactly', 'Short spreads stay soft until you use them.'],
  ]),
},
{
  id: 'bp4', title: 'Practical 4: Building up with line and pins', sub: 'Four courses of stretcher bond',
  lesson: `<p>Real walls are built by laying the <b>ends first</b>, then filling in between using a string line.</p>
<ol><li>Build up each end of the wall a few courses, stepping back half a brick each course (a <b>racking back</b>).</li><li>Fix the line pins into the joints at each end and pull the string tight along the top edge of the course you are laying.</li><li>Lay the bricks in between so the top edge of each brick <b>just</b> touches the line, without pushing it.</li><li>Move the line up one course and repeat.</li></ol>
<p>In <b>stretcher bond</b> each course starts half a brick along from the one below, so the perpends sit in the middle of the bricks below them. For now, end the alternate courses with the brick sticking out half a brick (you will learn to cut half bricks in Practical 6).</p>
${ex('Height check', 'Each course rises 75 mm (65 mm brick + 10 mm joint).', '4 courses = 4 \u00d7 75 = <b>300 mm</b>.')}
${slip('If the line is touched or pushed by a brick, every brick after it will be wrong. "Kiss the line, don\u2019t hit it."')}
${doit(['Build a wall 5 bricks long and 4 courses high in stretcher bond.', 'Use line and pins for the middle bricks of each course.', 'Check the height with a tape: about 300 mm.', 'Check the perpends sit over the middle of the bricks below.'])}
${check(['The courses are straight along the line', 'The height is about 300 mm', 'The perpends are staggered (no straight joints up the wall)'])}`,
  make: fromBank([
    ['Which bricks are laid first in a course?', 'The ends', 'The middle', 'Any order', 'The top', 'Ends first, then fill in with the line.'],
    ['What should the top edge of each brick do?', 'Just touch the line', 'Push the line out', 'Sit 10 mm below the line', 'Ignore the line', '"Kiss the line, don\u2019t hit it."'],
    ['How much does each course rise?', '75 mm', '65 mm', '10 mm', '100 mm', '65 + 10.'],
    ['How high are 4 courses?', '300 mm', '260 mm', '400 mm', '75 mm', '4 \u00d7 75 = 300 mm.'],
    ['In stretcher bond, where do the perpends sit?', 'Over the middle of the bricks below', 'Straight above the perpends below', 'At random', 'Only at the ends', 'Staggering the joints makes the wall strong.'],
    ['What is racking back?', 'Stepping each course back half a brick at the ends', 'Knocking the wall down to start again', 'Cleaning out the joints with a brush', 'Cutting bricks in half for the ends', 'It lets you build the ends up first.'],
    ['What goes wrong if a brick pushes the line?', 'Every brick after it is wrong', 'Nothing, the line springs back', 'The mortar sets much faster', 'The wall ends up taller', 'The line must stay straight.'],
    ['Why are straight joints running up a wall bad?', 'They make the wall weak', 'They use more mortar', 'They look too neat', 'They make it heavier', 'Bonding spreads the load across bricks.'],
    ['After finishing a course, what do you do with the line?', 'Move it up one course', 'Take it home', 'Leave it where it is', 'Cut it', 'Raise it for the next course.'],
    ['How high would 8 courses be?', '600 mm', '520 mm', '800 mm', '300 mm', '8 \u00d7 75 = 600 mm.'],
  ]),
},
{
  id: 'bp5', title: 'Practical 5: Plumb, level and gauge', sub: 'Make your own gauge rod and check your wall',
  lesson: `<p>A wall must be <b>level</b> (flat across), <b>plumb</b> (straight up) and <b>to gauge</b> (every course the right height).</p>
<h3>Make a gauge rod</h3>
<p>Take a straight piece of wood about 1 metre long. From one end, mark a line every <b>75 mm</b>: 75, 150, 225, 300… Each mark is the top of a course.</p>
${ex('Marks', '75, 150, 225, 300, 375, 450, 525, 600 mm', 'Eight marks for eight courses.')}
<h3>Checking</h3>
${ul(['<b>Level:</b> level along the top of each course.', '<b>Plumb:</b> hold the level upright against the corner and the face. The upright bubble should be in the middle.', '<b>Gauge:</b> stand the rod at the end; each course top should meet a mark.'])}
${slip('Check every course as you go, not just at the end. A mistake is easy to fix while the mortar is soft.')}
${doit(['Make your gauge rod with marks every 75 mm.', 'Build a wall 5 bricks long and 6 courses high.', 'Check level, plumb and gauge after every course.', 'Write down any course that was out, and how you fixed it.'])}
${check(['Your gauge rod and its marks', 'The wall is plumb at both ends', 'Each course meets the gauge rod mark'])}`,
  make: fromBank([
    ['What does plumb mean?', 'Straight up and down', 'Flat across', 'The right height', 'Clean', 'Plumb is upright.'],
    ['What does "to gauge" mean?', 'Every course is the right height', 'The wall is clean and tidy', 'The bricks are all cut to size', 'The mortar is mixed correctly', 'Checked with the gauge rod.'],
    ['How far apart are the marks on a gauge rod?', '75 mm', '65 mm', '10 mm', '100 mm', 'One brick plus one joint.'],
    ['What is the 4th mark on the gauge rod?', '300 mm', '225 mm', '260 mm', '375 mm', '4 \u00d7 75 = 300.'],
    ['How do you check plumb?', 'Hold the level upright against the wall', 'Lay the level flat on top', 'Measure the length with a tape', 'Look along the wall from one end', 'The upright bubble should be centred.'],
    ['When should you check your wall?', 'After every course', 'Only at the end', 'The next day', 'Never', 'Fix mistakes while the mortar is soft.'],
    ['The 5th course top is at 390 mm on the rod (mark at 375). What is wrong?', 'The joints are too thick', 'The joints are too thin', 'Nothing', 'The bricks are too short', 'It is 15 mm high, so some joints are thicker than 10 mm.'],
    ['What is the 6th mark on the gauge rod?', '450 mm', '390 mm', '600 mm', '375 mm', '6 \u00d7 75 = 450.'],
    ['What does level mean?', 'Flat across', 'Straight up', 'Strong', 'Square', 'Like still water.'],
    ['Why make a gauge rod instead of measuring with a tape each time?', 'It is quicker and the same every time', 'Tapes are not allowed on site', 'It makes the mortar much stronger', 'It keeps the brick faces clean', 'One glance shows if a course is right.'],
  ]),
},
{
  id: 'bp6', title: 'Practical 6: Cutting bricks', sub: 'Half bats with a club hammer and bolster',
  lesson: `<p>Walls often need a <b>half brick</b> (a <b>half bat</b>) to finish the end of a course in stretcher bond.</p>
<ol><li><b>Glasses and gloves on.</b> Make sure nobody is standing near you.</li><li>Measure the middle of the brick (about 107 mm along, half of 215 mm) and mark a line all the way round with a pencil.</li><li>Put the brick on something soft and flat, like sand or grass, not on concrete.</li><li>Put the bolster on the line, with the bevel facing the waste side, and give a sharp tap with the club hammer.</li><li>Turn the brick and tap each face along the line, then one firmer blow to split it.</li></ol>
${ex('Why on something soft?', 'A hard surface bounces the shock back and the brick can shatter in the wrong place.')}
${slip('Bits of brick fly when you cut. Safety glasses every time, even for one cut.')}
${doit(['Cut 4 half bats.', 'Use them to finish the ends of your stretcher bond wall so the ends are flush (flat).', 'Build 4 courses with flush ends.'])}
${check(['Your 4 half bats: are the cuts square?', 'The wall ends are flat and plumb', 'Your glasses were on for every cut'])}`,
  make: fromBank([
    ['What is a half bat?', 'Half a brick', 'A cricket bat', 'A tool for cutting', 'A thin joint', 'Used to finish the ends of courses.'],
    ['What must you wear when cutting bricks?', 'Safety glasses and gloves', 'Ear defenders only', 'A hi-vis vest only', 'Nothing for a single cut', 'Chips fly when cutting.'],
    ['Where should the brick sit when you cut it?', 'On something soft like sand', 'On a concrete path', 'Held up in your hand', 'On top of the wall', 'Soft ground stops it shattering.'],
    ['Where is the middle of a 215 mm brick?', 'About 107 mm along', 'About 65 mm along', 'About 215 mm along', 'About 50 mm along', 'Half of 215 is about 107 mm.'],
    ['Which two tools cut a brick?', 'Club hammer and bolster', 'Brick trowel and spirit level', 'Jointer and hand brush', 'Line and pins', 'Bolster on the line, struck with the hammer.'],
    ['Why mark the line all the way round?', 'So you can tap each face along the line', 'To make the brick look nice', 'To make the brick lighter to lift', 'You don\u2019t need to, one side is enough', 'Scoring every face makes a clean split.'],
    ['Why use half bats at the ends of stretcher bond walls?', 'So the ends are flush', 'To use fewer bricks', 'To make the wall taller', 'To save mortar', 'Alternate courses start with a half.'],
    ['Who should be near you when cutting?', 'Nobody, keep people back', 'A friend holding the brick', 'Anyone', 'Your dog', 'Flying chips can hurt others.'],
    ['What do you do first before cutting?', 'Put on glasses and gloves', 'Hit the brick to test it', 'Spread a bed of mortar', 'Soak the brick in water', 'PPE first.'],
    ['How many half bats come from 3 whole bricks?', '6', '3', '9', '12', 'Each brick makes 2 halves.'],
  ]),
},
{
  id: 'bp7', title: 'Practical 7: Pointing and finishing', sub: 'Neat joints with a jointer',
  lesson: `<p>Finishing the joints makes a wall look professional and helps rain run off.</p>
<p>The most common finish is <b>bucket handle</b>: a curved dip made with a half-round jointer.</p>
<ol><li>Wait until the mortar is <b>thumb-print hard</b>: a thumb leaves a print but no mortar sticks to it.</li><li>Run the jointer along the <b>perpends</b> (upright joints) first.</li><li>Then run it along the <b>bed joints</b> in long, smooth strokes.</li><li>When it has firmed up a bit more, brush the wall <b>lightly</b> across the joints to take off the crumbs.</li></ol>
${ex('Why perps first?', 'Doing the long bed joints last gives the wall clean, straight lines.')}
${slip('Brush too early and you smear mortar across the brick faces. Wait until the mortar has firmed up.')}
${doit(['Build a wall 5 bricks long and 5 courses high.', 'Wait until the mortar is thumb-print hard.', 'Joint the perps, then the beds, with the jointer.', 'Brush it clean.'])}
${check(['Joints are smooth and even', 'No mortar smears on the brick faces', 'Bed joints are straight lines'])}`,
  make: fromBank([
    ['What is the most common joint finish?', 'Bucket handle', 'Flat brush', 'Rough', 'Painted', 'A curved dip made with a half-round jointer.'],
    ['When is mortar ready to joint?', 'When it is thumb-print hard', 'Straight away while wet', 'After a week', 'Never', 'A print, but nothing sticks to your thumb.'],
    ['Which joints do you do first?', 'The perpends', 'The bed joints', 'Either', 'The top course only', 'Perps first, beds last for clean lines.'],
    ['Why finish joints?', 'It looks neat and helps rain run off', 'It makes the bricks lighter', 'It makes the mortar softer for longer', 'It is only for show, nothing else', 'Good joints protect the wall.'],
    ['What happens if you brush too early?', 'Mortar smears across the brick faces', 'The wall gets much stronger', 'Nothing, it makes no difference', 'The bricks crack in half', 'Wait until it firms up.'],
    ['Which tool makes a bucket handle joint?', 'Half-round jointer', 'Brick trowel', 'Club hammer', 'Spirit level', 'It is shaped to press a curve.'],
    ['How should you brush the wall?', 'Lightly, across the joints', 'Hard, along the bricks', 'With a wet sponge', 'With a wire brush', 'A light brush takes off crumbs.'],
    ['What tool fills and tidies joints?', 'Pointing trowel', 'Club hammer', 'Tape measure', 'Line and pins', 'The small trowel.'],
    ['How should you run the jointer along bed joints?', 'Long, smooth strokes', 'Short jabs', 'In circles', 'Only at the ends', 'Long strokes keep the line straight.'],
    ['Thumb-print hard means…', 'Your thumb leaves a print but no mortar sticks', 'Mortar sticks all over your thumb', 'It is rock hard and can\u2019t be marked', 'It is still runny and wet', 'That is the right moment to joint.'],
  ]),
},
{
  id: 'bp8', title: 'Practical 8: Turning a corner', sub: 'Build an L-shaped wall',
  lesson: `<p>Most walls have corners. In stretcher bond, the bricks at the corner overlap so the two walls lock together.</p>
<ol><li>Lay the first course: one wall going along, and the corner brick turning the other way, so the walls meet at a right angle.</li><li>On the next course, swap: the corner brick now runs the other way, over the joint below.</li><li>Keep swapping on every course. This is what ties the corner together.</li></ol>
${ex('Checking square', 'Measure 300 mm along one wall and 400 mm along the other from the corner.', 'The diagonal between the two marks should be <b>500 mm</b>. If it is, the corner is a right angle (the 3-4-5 rule).')}
${slip('Check the corner with the level on both faces. A corner that leans pulls both walls out of plumb.')}
${doit(['Build an L-shaped wall: 4 bricks one way, 3 the other, 5 courses high.', 'Swap the corner brick each course.', 'Check the corner is square with the 3-4-5 rule.', 'Check both faces of the corner are plumb.'])}
${check(['The corner bricks alternate each course', 'The 3-4-5 check works (500 mm diagonal)', 'The corner is plumb on both faces'])}`,
  make: fromBank([
    ['Why do the corner bricks swap direction each course?', 'To lock the two walls together', 'To use fewer bricks in the wall', 'To make the wall grow taller faster', 'It only looks nicer, nothing more', 'The overlap ties the corner.'],
    ['What angle should a normal corner be?', 'A right angle (90 degrees)', '45 degrees', '180 degrees', '60 degrees', 'Square corners.'],
    ['In the 3-4-5 check, you measure 300 mm and 400 mm. The diagonal should be…', '500 mm', '700 mm', '600 mm', '350 mm', '3, 4, 5 scaled up by 100.'],
    ['You measure 600 mm and 800 mm from a corner. What diagonal shows it is square?', '1000 mm', '1400 mm', '700 mm', '1200 mm', '6-8-10 is the 3-4-5 rule doubled.'],
    ['How do you check the corner is plumb?', 'Level upright on both faces', 'Level on top only', 'Just by eye', 'With the tape measure', 'Both faces must be upright.'],
    ['The diagonal measures 520 mm instead of 500 mm. The corner is…', 'Not square, it is too wide', 'Perfectly square', 'Too tall', 'Out of level', 'More than 500 means the angle is over 90 degrees.'],
    ['What happens if the corner leans?', 'Both walls go out of plumb', 'Nothing', 'Only the top course is wrong', 'The mortar sets faster', 'Everything is built from the corner.'],
    ['In which order do real bricklayers build?', 'Corners and ends first, then fill in', 'The middle first, then the ends', 'The top course first', 'Any order you like', 'The line is fixed from the corners.'],
    ['What is the 3-4-5 rule used for?', 'Checking a corner is square', 'Mixing the right mortar', 'Cutting bricks in half', 'Counting how many courses', 'It proves a right angle.'],
  ]),
},
{
  id: 'bp9', title: 'Practical 9: Strip down and review', sub: 'Clean the bricks and judge your own work',
  lesson: `<p>Good bricklayers check their work honestly. Today you build one more wall, judge it, then strip it down and clean the bricks so they can be used again.</p>
<h3>Build and judge</h3>
${table(['Check', 'Target'], [['Level', 'Bubble centred on every course'], ['Plumb', 'Both ends upright'], ['Gauge', 'Every course on its 75 mm mark'], ['Joints', 'About 10 mm, finished neatly'], ['Bond', 'No straight joints up the wall'], ['Clean', 'No mortar smears']])}
<p>Score yourself out of 2 on each check (0 = not yet, 1 = nearly, 2 = spot on). That gives a score out of 12.</p>
<h3>Strip down</h3>
<ol><li>Lift the bricks off one at a time, from the top.</li><li>Scrape the old lime mortar off with the trowel. It should come away easily.</li><li>Stack the clean bricks neatly, ready for next time.</li><li>Sweep up and bag the old mortar. Wash your tools: dried mortar ruins them.</li></ol>
${slip('Wash your trowel and tools at the end of every session. A clean trowel lasts for years.')}
${doit(['Build a wall 6 bricks long and 6 courses high with flush ends and finished joints.', 'Score it out of 12 using the table.', 'Strip it down, clean and stack the bricks.', 'Clean your tools and the work area.'])}
${check(['Your wall and your score out of 12 (does Dad agree?)', 'The clean, stacked bricks', 'Clean tools'])}`,
  make: fromBank([
    ['You score 2, 2, 1, 1, 2 and 0 on the six checks. What is your total?', '8 out of 12', '6 out of 12', '10 out of 12', '12 out of 12', '2+2+1+1+2+0 = 8.'],
    ['Why can lime mortar be scraped off easily?', 'It has no cement, so it stays soft', 'It is a weak kind of glue', 'It stays wet for ever', 'It never really touches the brick', 'That is why we chose it.'],
    ['Why wash your tools at the end?', 'Dried mortar ruins them', 'To make them heavier', 'It isn\u2019t needed', 'To change their colour', 'Clean tools last for years.'],
    ['How do you take a wall down safely?', 'One brick at a time, from the top', 'Kick it over', 'Pull the bottom course out', 'Hit it with the club hammer', 'Top down, one at a time.'],
    ['What target do we use for joints?', 'About 10 mm, finished neatly', 'As thin as you can make them', 'About 25 mm, filled roughly', 'No joints, bricks touch', '10 mm is standard.'],
    ['Why judge your own work honestly?', 'So you know what to practise next', 'To get the highest score you can', 'It doesn\u2019t matter if you\u2019re honest', 'Only teachers should judge work', 'Honest checks make you better.'],
    ['What should happen to old mortar?', 'Swept up and bagged', 'Left on the patio', 'Put down the drain', 'Thrown in the garden pond', 'Keep the area tidy and drains clear.'],
    ['Which check needs the gauge rod?', 'Gauge', 'Plumb', 'Clean', 'Bond', 'Each course on its 75 mm mark.'],
    ['How many checks are in the table?', '6', '4', '8', '12', 'Level, plumb, gauge, joints, bond, clean.'],
    ['How should clean bricks be stored?', 'Stacked neatly, ready for next time', 'Thrown into a loose pile', 'Left soaking in a bucket of water', 'Kept inside the house', 'Neat stacks save time and breakages.'],
  ]),
},
];
