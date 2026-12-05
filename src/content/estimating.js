/* Estimating and geometry: maths for bricklaying (replaced GCSE Statistics from Mon 7 Dec 2026).
   Starter lessons; the Friday lesson writer adds more after them. Plain words, small steps. */
import { fromBank, ex, slip, ul } from './kit.js';

export default [
{
  id: 'g1', title: 'Area of a wall', sub: 'Length × height, and taking away windows and doors',
  lesson: `<p>Before you build a wall, you need to know how big it is. The size of a flat surface is its <b>area</b>. Area is measured in <b>square metres (m²)</b>.</p>
<p>For a rectangle-shaped wall: <b>area = length × height</b>.</p>
${ex('Example', 'A garden wall is 6 m long and 2 m high.', 'Area = 6 × 2 = <b>12 m²</b>')}
<p>Walls often have <b>openings</b>, such as a window or a door. You don't lay bricks there, so you <b>take away</b> the area of each opening.</p>
${ex('Example with a window', 'A wall is 5 m long and 3 m high. Area = 5 × 3 = 15 m².', 'The window is 2 m wide and 1 m high. Area = 2 × 1 = 2 m².', 'Brickwork area = 15 − 2 = <b>13 m²</b>')}
${ul(['Work out the whole wall first.', 'Work out each opening.', 'Take the openings away from the whole wall.'])}
${slip('Make sure every measurement is in metres before you multiply. 150 cm is 1.5 m.')}`,
  make: fromBank([
    ['What is the area of a wall 4 m long and 2 m high?', '8 m²', '6 m²', '12 m²', '16 m²', 'Area = length × height = 4 × 2 = 8 m².'],
    ['What is the area of a wall 10 m long and 3 m high?', '30 m²', '13 m²', '26 m²', '33 m²', '10 × 3 = 30 m².'],
    ['What is the area of a wall 7 m long and 2 m high?', '14 m²', '9 m²', '18 m²', '72 m²', '7 × 2 = 14 m².'],
    ['Area is measured in…', 'square metres (m²)', 'metres (m)', 'kilograms (kg)', 'litres (l)', 'Area is the size of a flat surface, so it is in square metres.'],
    ['How do you work out the area of a rectangle-shaped wall?', 'Length × height', 'Length + height', 'Length − height', 'Length ÷ height', 'Multiply the length by the height.'],
    ['A window is 2 m wide and 1 m high. What is its area?', '2 m²', '3 m²', '1 m²', '4 m²', '2 × 1 = 2 m².'],
    ['A door is 1 m wide and 2 m high. What is its area?', '2 m²', '3 m²', '1 m²', '4 m²', '1 × 2 = 2 m².'],
    ['A wall is 12 m² and has a 2 m² window in it. How much brickwork is there?', '10 m²', '14 m²', '12 m²', '24 m²', 'Take the window away: 12 − 2 = 10 m².'],
    ['A wall is 20 m² and has a 2 m² door in it. How much brickwork is there?', '18 m²', '22 m²', '20 m²', '40 m²', '20 − 2 = 18 m².'],
    ['A wall is 6 m long and 3 m high, with a 2 m² window. How much brickwork is there?', '16 m²', '18 m²', '20 m²', '9 m²', 'Wall: 6 × 3 = 18 m². Take away the window: 18 − 2 = 16 m².'],
    ['Why do you take away the area of a window?', 'You don\'t lay bricks where the window goes', 'Windows are heavier than bricks', 'Windows need more mortar than bricks', 'It makes the wall taller', 'There is no brickwork in an opening, so it isn\'t counted.'],
    ['How many metres is 150 cm?', '1.5 m', '15 m', '0.15 m', '150 m', 'There are 100 cm in a metre, so 150 cm = 1.5 m.'],
    ['What is the area of a wall 4 m long and 1.5 m high?', '6 m²', '5.5 m²', '8 m²', '4.5 m²', '4 × 1.5 = 6 m².'],
  ]),
},
{
  id: 'g2', title: 'How many bricks?', sub: 'Bricks per square metre, rounding up and extra for waste',
  lesson: `<p>Once you know the area of a wall, you can estimate how many bricks you need.</p>
<p>For a single-thickness wall (one brick thick, called a <b>half-brick wall</b>) built with standard bricks, you need about <b>60 bricks for every square metre</b>.</p>
<p><b>Number of bricks = area × 60</b></p>
${ex('Example', 'A wall is 10 m².', 'Bricks = 10 × 60 = <b>600 bricks</b>')}
<p>Some bricks get broken or cut, so builders order a little <b>extra for waste</b>. A common amount is <b>5% extra</b>, but always follow what the job says.</p>
${ex('Adding 5% extra', '5% of 600: 10% is 60, so 5% is half of that, 30.', 'Order 600 + 30 = <b>630 bricks</b>')}
<p>You can't buy part of a brick, so always <b>round up</b> to a whole brick. If you get 452.4, you need <b>453</b>.</p>
${slip('Rounding down on an order means running short on site. When ordering materials, always round up.')}`,
  make: fromBank([
    ['About how many bricks do you need for each square metre of a half-brick wall?', '60', '6', '600', '16', 'Use about 60 bricks per square metre.'],
    ['How many bricks do you need for a 5 m² half-brick wall?', '300', '65', '250', '360', '5 × 60 = 300 bricks.'],
    ['How many bricks do you need for a 2 m² half-brick wall?', '120', '62', '100', '160', '2 × 60 = 120 bricks.'],
    ['How many bricks do you need for a 10 m² half-brick wall?', '600', '70', '160', '6000', '10 × 60 = 600 bricks.'],
    ['How many bricks do you need for a 4 m² half-brick wall?', '240', '64', '200', '204', '4 × 60 = 240 bricks.'],
    ['Why do builders order a few extra bricks?', 'Some get broken or cut', 'Bricks shrink when they dry', 'Extra bricks make mortar stronger', 'It makes the wall taller', 'Some bricks are lost to breakages and cuts, called waste.'],
    ['You need 400 bricks. What is 5% extra?', '20', '40', '5', '80', '10% of 400 is 40, so 5% is 20.'],
    ['You need 600 bricks plus 5% extra. How many should you order?', '630', '605', '660', '650', '5% of 600 is 30. 600 + 30 = 630.'],
    ['You need 200 bricks plus 5% extra. How many should you order?', '210', '205', '220', '250', '5% of 200 is 10. 200 + 10 = 210.'],
    ['Your sum says you need 452.4 bricks. How many do you order?', '453', '452', '450', '460', 'You can\'t buy part of a brick, so round up to 453.'],
    ['Your sum says you need 118.2 bricks. How many do you order?', '119', '118', '110', '120.2', 'Always round up when ordering: 119.'],
    ['When ordering materials, should you round up or down?', 'Up, so you don\'t run short', 'Down, so you don\'t waste money', 'To the nearest ten', 'It doesn\'t matter at all', 'Rounding down means running short on site.'],
  ]),
},
{
  id: 'g3', title: 'Square corners and 3-4-5', sub: 'Right angles, perimeter and checking a corner is square',
  lesson: `<p>Most walls meet at a <b>right angle</b>, which is <b>90°</b>. This is a <b>square corner</b>, like the corner of a sheet of paper.</p>
<p>Builders check a corner is square with the <b>3-4-5 rule</b>:</p>
${ul(['Measure <b>3</b> along one line from the corner and mark it.', 'Measure <b>4</b> along the other line from the corner and mark it.', 'Measure across between the two marks. If it is exactly <b>5</b>, the corner is square.'])}
<p>You can use any unit, as long as all three are the same: 3 m, 4 m and 5 m, or 30 cm, 40 cm and 50 cm. You can also double them all: 6, 8 and 10.</p>
${ex('Example', 'You mark 3 m and 4 m from a corner. The measurement across is 5.2 m.', 'It isn\'t 5 m, so the corner is <b>not square</b>. Move one line and check again.')}
<p>The <b>perimeter</b> is the distance all the way round a shape. Add up every side.</p>
${ex('Example', 'A rectangle-shaped garden wall goes round a patch 4 m by 3 m.', 'Perimeter = 4 + 3 + 4 + 3 = <b>14 m</b>')}
${slip('Perimeter is a length (m). Area is a size (m²). Don\'t mix them up.')}`,
  make: fromBank([
    ['How many degrees is a right angle?', '90°', '45°', '180°', '360°', 'A right angle, or square corner, is 90°.'],
    ['Another name for a right angle is a…', 'square corner', 'straight line', 'half turn', 'full turn', 'A right angle makes a square corner.'],
    ['In the 3-4-5 rule, you measure 3 m and 4 m from a corner. What should the measurement across be?', '5 m', '7 m', '6 m', '12 m', 'If the corner is square, the distance across is exactly 5 m.'],
    ['You mark 3 m and 4 m from a corner. The measurement across is 5.3 m. Is the corner square?', 'No, it should be exactly 5 m', 'Yes, it is close enough', 'Yes, more than 5 m is square', 'You can\'t tell from this', 'Only exactly 5 m means square.'],
    ['You mark 30 cm and 40 cm from a corner. What should the measurement across be?', '50 cm', '70 cm', '60 cm', '5 cm', '30, 40, 50 is the same rule in centimetres.'],
    ['You double the 3-4-5 rule. What are the three measurements?', '6, 8 and 10', '6, 8 and 9', '5, 6 and 7', '3, 4 and 10', 'Double each one: 6, 8 and 10.'],
    ['What is the 3-4-5 rule used for?', 'Checking a corner is square', 'Mixing mortar', 'Counting bricks', 'Measuring a joint', 'It checks for a right angle.'],
    ['What is the perimeter of a shape?', 'The distance all the way round it', 'The space inside it', 'Its height only', 'The number of corners', 'Perimeter is the total length round the outside.'],
    ['What is the perimeter of a rectangle 4 m by 3 m?', '14 m', '12 m', '7 m', '24 m', '4 + 3 + 4 + 3 = 14 m.'],
    ['What is the perimeter of a square with 5 m sides?', '20 m', '25 m', '10 m', '15 m', 'Four sides of 5 m: 5 + 5 + 5 + 5 = 20 m.'],
    ['What is the perimeter of a rectangle 6 m by 2 m?', '16 m', '12 m', '8 m', '14 m', '6 + 2 + 6 + 2 = 16 m.'],
    ['Perimeter is measured in…', 'metres (m)', 'square metres (m²)', 'degrees (°)', 'litres (l)', 'Perimeter is a length, so it is in metres.'],
  ]),
},
];
