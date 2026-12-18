/* Written projects and a reading list for Mason (GCSE course), added 18 Dec 2026.
   A project write-up is saved as a writing submission titled "Project: <title>" and marked by the
   mark-writing function (subject knowledge and English). Projects don't count towards the daily plan
   or fishing time. Reading links were checked on 18 Dec 2026. */

export const PROJECT_PREFIX = 'Project: ';
export const isProjectTitle = t => typeof t === 'string' && t.startsWith(PROJECT_PREFIX);

export const READING = [
  { id: 'r-ncs', subject: 'Bricklaying', title: 'Bricklayer: job profile', source: 'National Careers Service', mins: 10,
    url: 'https://nationalcareers.service.gov.uk/job-profiles/bricklayer',
    think: 'What qualifications do you need, and what does a bricklayer earn starting out?' },
  { id: 'r-gocon', subject: 'Bricklaying', title: 'Bricklayer: what the job is like', source: 'Go Construct', mins: 10,
    url: 'https://goconstruct.org/construction-careers/what-jobs-are-right-for-me/bricklayer',
    think: 'What routes in are there apart from college?' },
  { id: 'r-hbc', subject: 'Bricklaying', title: 'Bricklayer in house building', source: 'House Building Careers', mins: 8,
    url: 'https://housebuildingcareers.org.uk/job/bricklayer',
    think: 'How long does a Level 2 Bricklayer apprenticeship take?' },
  { id: 'r-bonds', subject: 'Bricklaying', title: 'Types of brick bonding', source: 'Designing Buildings', mins: 10,
    url: 'https://www.designingbuildings.co.uk/wiki/Types_of_brick_bonding',
    think: 'Which bond is most common in the UK today, and why?' },
  { id: 'r-bondpick', subject: 'Bricklaying', title: 'A guide to brick bonding patterns', source: 'Wienerberger', mins: 8,
    url: 'https://www.wienerberger.co.uk/tips-and-advice/brickwork/how-do-i-choose-the-correct-brick-bonding-pattern.html',
    think: 'Why is English bond still used for bridges?' },
  { id: 'r-made', subject: 'Bricklaying', title: 'How are bricks made?', source: 'Wienerberger', mins: 10,
    url: 'https://www.wienerberger.co.uk/tips-and-advice/brickwork/how-are-bricks-made.html',
    think: 'What is a "green" brick, and why must it dry before firing?' },
  { id: 'r-area', subject: 'Estimating and geometry', title: 'Area of compound shapes', source: 'Oak National Academy', mins: 15,
    url: 'https://www.thenational.academy/teachers/programmes/maths-secondary-ks4-foundation/units/2d-and-3d-shape-compound-shapes/lessons/checking-and-securing-understanding-of-area-for-compound-shapes',
    think: 'How would you split an L-shaped wall into rectangles?' },
  { id: 'r-areatsl', subject: 'Estimating and geometry', title: 'Area of compound shapes: step by step', source: 'Third Space Learning', mins: 10,
    url: 'https://thirdspacelearning.com/gcse-maths/geometry-and-measure/area-of-compound-shapes/',
    think: 'Try two of the worked examples on paper.' },
  { id: 'r-insul', subject: 'Science', title: 'Thermal conduction and insulation (video lesson)', source: 'Oak National Academy', mins: 20,
    url: 'https://www.thenational.academy/pupils/lessons/thermal-conduction-and-insulation/video',
    think: 'Why is trapped air a good insulator?' },
  { id: 'r-build', subject: 'Science', title: 'Reducing energy transfer in buildings', source: 'MyEdSpace', mins: 10,
    url: 'https://myedspace.co.uk/myresources/gcse/physics/aqa/revision-notes/insulating-buildings',
    think: 'Name three ways to cut heat loss from a house.' },
  { id: 'r-sole', subject: 'Business', title: 'Sole traders', source: 'tutor2u', mins: 8,
    url: 'https://www.tutor2u.net/business/reference/organisation-sole-traders',
    think: 'What does "unlimited liability" mean for a self-employed bricklayer?' },
  { id: 'r-eng', subject: 'English', title: 'AQA GCSE English Language revision', source: 'BBC Bitesize', mins: 15,
    url: 'https://www.bbc.co.uk/bitesize/examspecs/zcbchv4',
    think: 'Pick one writing guide and note two tips you can use.' },
];

const steps = a => `<ol>${a.map(s => `<li>${s}</li>`).join('')}</ol>`;

export const PROJECTS = [
  { id: 'p-bonds', subject: 'Bricklaying', title: 'Brick bonds', words: [250, 450], reading: ['r-bonds', 'r-bondpick'],
    brief: `<p>Explain the three main brick bonds so that someone who has never laid a brick could understand them.</p>
${steps(['Read both articles below and make notes.', 'Write a paragraph each on <b>stretcher bond</b>, <b>English bond</b> and <b>Flemish bond</b>: what it looks like, and where it is used.', 'Finish with which one you would use for a garden wall and a house, and why.', 'Go and find a real wall near you: which bond is it?'])}` },
  { id: 'p-made', subject: 'Bricklaying', title: 'How a brick is made', words: [200, 400], reading: ['r-made'],
    brief: `<p>Describe how a clay brick goes from the ground to a building site.</p>
${steps(['Read the article and list the stages in order.', 'Write one paragraph per stage. Use time words: <i>first, next, after that, finally</i>.', 'Explain why the bricks are dried before they go in the kiln.'])}` },
  { id: 'p-route', subject: 'Bricklaying', title: 'My route to becoming a bricklayer', words: [250, 450], reading: ['r-ncs', 'r-gocon', 'r-hbc'],
    brief: `<p>Write your own plan for getting from where you are now to working as a qualified bricklayer.</p>
${steps(['Read the three career pages.', 'Explain the routes in (college, apprenticeship, starting as a labourer) and which suits you best.', 'Say which GCSEs and cards (like a CSCS card) you will need.', 'End with three things you will do in the next year.'])}` },
  { id: 'p-wall', subject: 'Estimating and geometry', title: 'Price a garden wall', words: [150, 350], reading: ['r-area', 'r-areatsl'],
    brief: `<p>A customer wants a garden wall <b>6 m long and 0.9 m high</b>, built half a brick thick in stretcher bond. Work out what it needs, then write it up as if explaining your quote to the customer.</p>
${steps(['Work out the area of the wall in m².', 'Allow <b>60 bricks per m²</b>. How many bricks is that?', 'Add <b>5%</b> for breakages and cuts. Round up.', 'Bricks cost <b>£0.65</b> each. What do the bricks cost?', 'Write it up: show each step of your working in words and numbers, and say why you added extra.'])}` },
  { id: 'p-warm', subject: 'Science', title: 'Keeping a house warm', words: [250, 450], reading: ['r-insul', 'r-build'],
    brief: `<p>Explain how a house loses heat, and how builders stop it.</p>
${steps(['Watch the lesson and read the notes.', 'Explain conduction, convection and radiation in your own words, with a house example of each.', 'Explain how a cavity wall with insulation slows heat loss.', 'Say why this matters to a bricklayer.'])}` },
  { id: 'p-biz', subject: 'Business', title: 'Starting my own bricklaying business', words: [250, 450], reading: ['r-sole'],
    brief: `<p>Imagine you are qualified and want to work for yourself. Write a short business plan.</p>
${steps(['Read the sole trader notes.', 'Explain what a sole trader is, with one advantage and one risk.', 'List what you would need to buy or pay for before your first job.', 'Explain how you would find customers and set your prices.'])}` },
  { id: 'p-letter', subject: 'English', title: 'Letter to a college', words: [200, 350], reading: ['r-eng'],
    brief: `<p>Write a formal letter to a college asking for a place on a Level 1 bricklaying course.</p>
${steps(['Start <i>Dear Admissions Team</i> and end <i>Yours faithfully</i>.', 'Paragraph 1: who you are and what you are applying for.', 'Paragraph 2: why you want to be a bricklayer, and what you have done towards it.', 'Paragraph 3: why you would be a good student.', 'Check every sentence starts with a capital and ends with a full stop.'])}` },
];

export const readingById = id => READING.find(r => r.id === id);
export const projectById = id => PROJECTS.find(p => p.id === id);
