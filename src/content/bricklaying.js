/* Bricklaying: absolute beginner lessons (entry level, England). These come first; the Friday lesson
   writer adds more after them. Plain words, small steps, no formulas. */
import { fromBank, ex, slip, ul, table } from './kit.js';

export default [
{
  id: 'b1', title: 'Bricks, blocks and mortar', sub: 'Starting from zero: what a wall is made of',
  lesson: `<p>A brick wall is made of two things: <b>bricks</b> (or blocks) and <b>mortar</b>, the paste that sticks them together and fills the gaps.</p>
<p>A standard UK brick is <b>215 mm long</b>, <b>102.5 mm wide</b> and <b>65 mm tall</b>. Every brick has names for its faces:</p>
${ul(['<b>Stretcher:</b> the long side face you see in most walls.', '<b>Header:</b> the short end face.', '<b>Bed:</b> the bottom (and top) face that sits on the mortar.', '<b>Frog:</b> the dip pressed into the top of some bricks. It is usually laid <b>facing up</b>, so it fills with mortar.'])}
<p><b>Blocks</b> are much bigger than bricks. A common concrete block is <b>440 mm long and 215 mm tall</b>. Blocks are quicker to lay and are often used for the inside skin of a house wall, where they will be plastered over.</p>
<p><b>Mortar</b> is a mix of <b>sand</b>, <b>cement</b> and <b>water</b>. The cement is what makes it set hard. On many jobs the mix is about 1 part cement to 4 or 5 parts sand, but you always follow the mix the job asks for.</p>
<p>The mortar lines between bricks are called <b>joints</b>, and they are normally <b>10 mm</b> thick.</p>
${ul(['<b>Bed joint:</b> the flat, horizontal joint each row of bricks sits on.', '<b>Perpend</b> (or <b>perp</b>): the upright joint between the ends of two bricks.', '<b>Course:</b> one row of bricks.'])}
${ex('Example: one brick plus its joint', 'A brick is 65 mm tall. Add a 10 mm bed joint.', 'Each course of brickwork rises <b>75 mm</b>. So 4 courses rise 300 mm.')}
${slip('Wet cement and mortar can burn your skin. It does not hurt straight away, so wear gloves and wash it off quickly with clean water.')}`,
  make: fromBank([
    ['What two things is a brick wall made of?', 'Bricks and mortar', 'Bricks and glue', 'Bricks and plaster', 'Bricks and sand only', 'Mortar is the paste that sticks the bricks together and fills the gaps.'],
    ['How long is a standard UK brick?', '215 mm', '65 mm', '102.5 mm', '440 mm', '215 mm long, 102.5 mm wide and 65 mm tall.'],
    ['How tall is a standard UK brick?', '65 mm', '215 mm', '102.5 mm', '10 mm', 'A brick is 65 mm tall. With a 10 mm joint, each course rises 75 mm.'],
    ['The long side face of a brick you see in most walls is the…', 'stretcher', 'header', 'bed', 'frog', 'The stretcher is the long face. The header is the short end.'],
    ['The short end face of a brick is the…', 'header', 'stretcher', 'bed', 'perpend', 'The header is the end of the brick.'],
    ['What is the frog on a brick?', 'The dip pressed into the top of the brick', 'The short end face at each side of the brick', 'The thin mortar joint laid underneath the brick', 'A long crack that runs along the brick', 'The frog is the dip. It is usually laid facing up, so it fills with mortar.'],
    ['Which way up is a brick with a frog usually laid?', 'Frog facing up', 'Frog facing down', 'Frog facing out of the wall', 'Frog facing the end of the wall', 'Frog up, so the dip fills with mortar and the wall is stronger.'],
    ['Mortar is a mix of…', 'sand, cement and water', 'sand, gravel and paint', 'cement, glue and water', 'clay, wood and water', 'Sand, cement and water. The cement makes it set hard.'],
    ['Which part of mortar makes it set hard?', 'The cement', 'The sand', 'The water', 'The bucket it is mixed in', 'Cement reacts with the water and sets hard.'],
    ['How thick is a normal mortar joint?', '10 mm', '1 mm', '50 mm', '100 mm', 'Joints are normally 10 mm thick.'],
    ['The flat, horizontal joint a row of bricks sits on is the…', 'bed joint', 'perpend', 'header', 'frog', 'The bed joint runs along under each course.'],
    ['The upright joint between the ends of two bricks is the…', 'perpend', 'bed joint', 'stretcher', 'course', 'It is called a perpend, or perp for short.'],
    ['One row of bricks is called a…', 'course', 'perpend', 'header', 'frog', 'Each row is a course.'],
    ['A brick is 65 mm tall and the bed joint is 10 mm. How much does each course rise?', '75 mm', '65 mm', '55 mm', '100 mm', '65 + 10 = 75 mm for each course.'],
    ['Why should you wear gloves when using mortar?', 'Wet cement can burn your skin', 'Gloves make the mortar set faster', 'Gloves stop the bricks from cracking', 'Mortar will not stick without gloves', 'Wet cement can cause burns that do not hurt at first. Wash it off quickly.'],
  ]),
},
{
  id: 'b2', title: 'Tools of the trade', sub: 'The tools a bricklayer uses every day',
  lesson: `<p>A bricklayer only needs a small kit, but each tool has a job.</p>
${table(['Tool', 'What it is for'], [
    ['<b>Brick trowel</b>', 'The big trowel. Picks up mortar and spreads it, and taps bricks into place.'],
    ['<b>Pointing trowel</b>', 'A small trowel for filling and tidying joints.'],
    ['<b>Spirit level</b>', 'Checks a wall is <b>level</b> (flat across) and <b>plumb</b> (straight up and down).'],
    ['<b>Line and pins</b>', 'A string line stretched along the wall so every brick in a course is laid straight and at the same height.'],
    ['<b>Gauge rod</b>', 'A marked stick to check each course is at the right height.'],
    ['<b>Club hammer and bolster</b>', 'Used together to cut bricks and blocks by hand.'],
    ['<b>Jointer</b>', 'Shapes and smooths the mortar joints for a neat finish.'],
    ['<b>Tape measure</b>', 'For measuring and setting out.'],
  ])}
<p>Two words you will hear a lot:</p>
${ul(['<b>Level</b> means perfectly flat across, like the surface of still water.', '<b>Plumb</b> means perfectly upright, straight up and down.'])}
<p>Mortar is kept on a <b>spot board</b> (or mortar board) next to where you are working, so it is easy to reach with your trowel.</p>
${ex('Example: building a short wall', 'Lay the two end bricks first and check them with the spirit level.', 'Stretch the line between them.', 'Lay the bricks in between so each one just touches the line.')}
${slip('Look after your spirit level. If it gets knocked or bent, every wall you check with it can end up wrong.')}`,
  make: fromBank([
    ['Which tool picks up and spreads mortar?', 'Brick trowel', 'Spirit level', 'Gauge rod', 'Bolster', 'The brick trowel is the big trowel used for mortar.'],
    ['What is a pointing trowel used for?', 'Filling and tidying joints', 'Cutting bricks in half', 'Checking a wall is level', 'Measuring the length of a wall', 'It is a small trowel for joint work.'],
    ['Which tool checks a wall is level and plumb?', 'Spirit level', 'Club hammer', 'Jointer', 'Brick trowel', 'The bubbles in a spirit level show level and plumb.'],
    ['What does "plumb" mean?', 'Perfectly upright, straight up and down', 'Perfectly flat across, like still water', 'Cut exactly in half with a bolster', 'Covered all over in wet mortar', 'Plumb is upright. Level is flat across.'],
    ['What does "level" mean?', 'Perfectly flat across', 'Perfectly upright', 'Cut to the right size', 'Laid frog up', 'Level means flat across, like still water.'],
    ['What are line and pins used for?', 'Keeping each course straight and at the same height', 'Cutting bricks and blocks by hand on site', 'Mixing the sand and cement together evenly', 'Measuring how thick each mortar joint is', 'The string line shows where the top edge of every brick in the course should be.'],
    ['Which two tools are used together to cut bricks by hand?', 'Club hammer and bolster', 'Trowel and spirit level', 'Jointer and tape measure', 'Line and gauge rod', 'The bolster is placed on the brick and struck with the club hammer.'],
    ['What is a jointer used for?', 'Shaping and smoothing mortar joints', 'Checking a wall is plumb and level', 'Holding the string line in place', 'Carrying bricks over to the wall', 'It gives the joints a neat, finished shape.'],
    ['What is a gauge rod used for?', 'Checking each course is at the right height', 'Spreading mortar along the bed joint', 'Cutting blocks and bricks to size', 'Cleaning dried mortar off the bricks', 'It is a stick marked with the course heights.'],
    ['Where is mortar kept while you lay bricks?', 'On a spot board next to you', 'Back in the empty cement bag', 'In a bucket full of water', 'Spread along the top of the wall', 'A spot board keeps the mortar close and easy to reach.'],
    ['When building a short wall, which bricks are usually laid first?', 'The two end bricks', 'The middle bricks', 'Any brick, in any order', 'The top course', 'The ends go first and are checked, then the line is stretched between them.'],
    ['Why look after your spirit level?', 'If it is damaged, every wall checked with it can be wrong', 'A damaged level makes the mortar set much more slowly', 'It is also the tool used to cut bricks and blocks', 'It holds the bricks up in place while the mortar dries', 'A knocked level gives false readings.'],
  ]),
},
{
  id: 'b3', title: 'Staying safe on site', sub: 'PPE, lifting, dust and scaffolding',
  lesson: `<p>Building sites have lots of hazards. Bricklayers stay safe by wearing the right kit and working the right way.</p>
<p><b>PPE</b> means <b>personal protective equipment</b>. On most sites you need:</p>
${ul(['<b>Hard hat</b> to protect your head from falling objects.', '<b>Safety boots</b> with toe protection.', '<b>Hi-vis</b> vest or jacket so you can be seen.', '<b>Gloves</b> to protect your hands from cement and rough bricks.', '<b>Safety glasses</b> when cutting or when bits could fly.'])}
<p><b>Lifting:</b> blocks and bags of cement are heavy. Bend your knees, keep your back straight and hold the load close to your body. If it is too heavy, get help or use a trolley.</p>
<p><b>Dust:</b> cutting bricks, blocks and concrete makes fine dust that contains <b>silica</b>. Breathing it in over time can cause a serious lung disease called <b>silicosis</b>. Cut with water or a dust extractor, and wear a proper dust mask.</p>
<p><b>Scaffolding:</b> only trained scaffolders put it up or change it. Never remove a board or rail yourself. If something looks wrong, tell your supervisor.</p>
<p><b>Getting started:</b> most bricklayers start with a college course (Level 1 or 2) or an apprenticeship. To work on most sites you also need a <b>CSCS card</b>, which shows you have passed a health and safety test.</p>
${ex('Example: unloading blocks', 'Each block is heavy, so lift one at a time.', 'Bend your knees, keep it close, and turn with your feet, not by twisting your back.')}
${slip('If you see something unsafe, stop and tell your supervisor. Never carry on just to finish a job.')}`,
  make: fromBank([
    ['What does PPE stand for?', 'Personal protective equipment', 'Proper plastering equipment', 'Personal power equipment', 'Public protection enforcement', 'PPE is the kit you wear to protect yourself.'],
    ['Why do you wear a hard hat on site?', 'To protect your head from falling objects', 'To keep your hair free of brick dust', 'To show which company you work for', 'To keep the rain off your face and neck', 'Things can drop from scaffolding and higher floors.'],
    ['Why do you wear hi-vis on site?', 'So drivers and others can see you', 'To keep you warm in winter', 'To stop cement burns', 'To protect you from falling objects', 'Hi-vis makes you easy to spot, especially near vehicles.'],
    ['When should you wear safety glasses?', 'When cutting or when bits could fly', 'Only on bright and sunny days', 'Only when using a spirit level', 'Never, as they get in the way', 'Chips of brick and dust can damage your eyes.'],
    ['What is the safest way to lift a heavy block?', 'Bend your knees, back straight, load close', 'Bend your back, legs straight, arms out', 'Lift it as quickly as you possibly can', 'Twist round at the waist while you lift', 'Use your legs, not your back, and keep the load close.'],
    ['A load is too heavy to lift safely. What should you do?', 'Get help or use a trolley', 'Try lifting it anyway', 'Drag it along the ground by one end', 'Leave it where it is in the walkway', 'Never risk your back. Get help or use equipment.'],
    ['Cutting bricks and blocks makes dust containing…', 'silica', 'salt', 'sugar', 'chalk', 'Silica dust can cause serious lung disease.'],
    ['Breathing in silica dust over time can cause…', 'silicosis, a serious lung disease', 'a cold that clears up in a week', 'stronger and healthier lungs', 'nothing, as long as it is outside', 'Silicosis damages the lungs and cannot be cured.'],
    ['How can you reduce dust when cutting blocks?', 'Cut with water or a dust extractor, and wear a dust mask', 'Cut as fast as you can, so less dust is made overall', 'Stand with the wind behind you, so you need no mask', 'Hold your breath each time you make a cut', 'Water or extraction stops the dust, and the mask protects what is left.'],
    ['Who is allowed to put up or change scaffolding?', 'Trained scaffolders', 'Anyone on site', 'The bricklayer using it', 'The customer', 'Only trained scaffolders. Never remove a board or rail yourself.'],
    ['Most sites ask you to have a card showing you passed a health and safety test. It is a…', 'CSCS card', 'bank card', 'library card', 'MOT certificate', 'The CSCS card shows you have passed the health and safety test.'],
    ['You spot something unsafe on site. What should you do?', 'Stop and tell your supervisor', 'Carry on and finish the job first', 'Ignore it if it is not your area', 'Fix the scaffolding yourself', 'Stop and report it. Never carry on just to finish.'],
  ]),
},
];
