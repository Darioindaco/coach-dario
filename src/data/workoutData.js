export const weekSchedule = {
  1: { mon:'push', tue:'legs', wed:'rest', thu:'pull', fri:'circuit_a', sat:'skill_mobility', sun:'rest' },
  2: { mon:'push', tue:'legs', wed:'rest', thu:'pull', fri:'circuit_a', sat:'skill_mobility', sun:'rest' },
  3: { mon:'push', tue:'legs', wed:'rest', thu:'pull', fri:'circuit_b', sat:'skill_mobility', sun:'rest' },
  4: { mon:'push', tue:'pull_core', wed:'legs', thu:'upper_full', fri:'circuit_b', sat:'skill_mobility', sun:'rest' },
  5: { mon:'push', tue:'pull_core', wed:'legs', thu:'upper_full', fri:'circuit_b', sat:'skill_mobility', sun:'rest' },
  6: { mon:'push', tue:'pull_core', wed:'legs', thu:'upper_full', fri:'circuit_c', sat:'skill_mobility', sun:'rest' },
  7: { mon:'push', tue:'pull_core', wed:'legs', thu:'upper_full', fri:'circuit_c', sat:'skill_mobility', sun:'rest' },
  8: { mon:'push', tue:'pull_core', wed:'legs', thu:'upper_full', fri:'circuit_c', sat:'skill_mobility', sun:'rest' },
}

export const sessionLabels = {
  push: 'Push — Borst & Schouders',
  pull: 'Pull — Rug & Biceps',
  legs: 'Legs — Benen & Glutes',
  pull_core: 'Pull + Core',
  upper_full: 'Upper Full Body',
  circuit_a: 'Circuit A — Geen Equipment',
  circuit_b: 'Circuit B — Dumbbell',
  circuit_c: 'Circuit C — Skill Mix',
  skill_mobility: 'Skill + Mobility',
  rest: 'Rustdag',
}

export const sessionDuration = {
  push: '45 min', pull: '45 min', legs: '50 min',
  pull_core: '50 min', upper_full: '55 min',
  circuit_a: '35 min', circuit_b: '40 min', circuit_c: '45 min',
  skill_mobility: '30 min', rest: null,
}

export const exercises = {
  push: [
    { id:'push1', name:'Push-up', bw:'Archer push-up', db:'DB Floor Press', sets:4, reps:'12', rest:45, cue:'Borst raakt de grond, ellebogen 45 graden' },
    { id:'push2', name:'Pike push-up', bw:'Voeten elevated', db:'DB OHP 1 arm', sets:3, reps:'10 per arm', rest:45, cue:'Hoofd tussen de armen door omlaag' },
    { id:'push3', name:'Diamond push-up', bw:'Regular', db:'DB Skull Crusher', sets:3, reps:'12', rest:45, cue:'Ellebogen stabiel, alleen onderarm beweegt' },
    { id:'push4', name:'Bench dips', bw:'Parallel bars', db:'DB Tricep Kickback', sets:3, reps:'12', rest:30, cue:'Schouders laag, niet optrekken' },
    { id:'push5', name:'Pseudo planche lean', bw:'Alleen BW', db:'Alleen BW', sets:3, reps:'20 sec hold', rest:45, cue:'Handen naast heupen, lean forward, armen gestrekt' },
  ],
  pull: [
    { id:'pull1', name:'Pull-up', bw:'Negatives (10 sec)', db:'DB Row 1 arm', sets:4, reps:'max', rest:60, cue:'Schouderbladen eerst, dan armen' },
    { id:'pull2', name:'Chin-up', bw:'Isometric hold top', db:'DB Bicep Curl', sets:3, reps:'max', rest:45, cue:'Supineer de pols onderaan voor maximale activatie' },
    { id:'pull3', name:'Bodyweight row', bw:'Tafel of lage bar', db:'DB Rear Delt Fly', sets:3, reps:'12', rest:45, cue:'Trek elleboog achter je lichaam langs' },
    { id:'pull4', name:'Dead hang', bw:'Actieve hang', db:'—', sets:3, reps:'45 sec', rest:45, cue:'Schouders actief omlaag duwen, niet hangen als een zak' },
    { id:'pull5', name:'Hollow body hold', bw:'Rock variation', db:'DB boven hoofd houden', sets:3, reps:'20 sec', rest:30, cue:'Onderrug plat op de grond, alles gespannen' },
  ],
  legs: [
    { id:'legs1', name:'Squat', bw:'Jump squat', db:'DB Goblet Squat', sets:4, reps:'15', rest:45, cue:'Knieën over tenen, heupen onder parallel' },
    { id:'legs2', name:'Reverse lunge', bw:'Jump lunge', db:'DB Walking Lunge', sets:3, reps:'10 per been', rest:45, cue:'Achterste knie raakt bijna de grond' },
    { id:'legs3', name:'Pistol squat', bw:'Geassisteerd (stoel)', db:'DB Split Squat', sets:3, reps:'8 per been', rest:90, cue:'Vrij been gestrekt voor je, gewicht op hiel' },
    { id:'legs4', name:'Hip thrust', bw:'Schouders op bank', db:'DB op heupen', sets:4, reps:'15', rest:60, cue:'Squeeze glutes volledig boven, houd 1 sec' },
    { id:'legs5', name:'Nordic curl', bw:'Voeten onder bank', db:'DB Leg Curl', sets:3, reps:'8', rest:90, cue:'Controleer de neerwaartse beweging, 4 sec down' },
    { id:'legs6', name:'Calf raise', bw:'1 been, traptrede', db:'DB in hand', sets:4, reps:'20', rest:30, cue:'Volledig omhoog én volledig omlaag' },
  ],
  core: [
    { id:'core1', name:'L-sit', bw:'Tuck hold op grond', db:'—', sets:4, reps:'15 sec', rest:45, cue:'Handen naast heupen, druk actief omlaag' },
    { id:'core2', name:'Dragon flag', bw:'Tuck progressie', db:'—', sets:3, reps:'6', rest:60, cue:'Lichaam als een plank, geen knik in heupen' },
    { id:'core3', name:'Hanging leg raise', bw:'Knie raises eerst', db:'—', sets:3, reps:'12', rest:45, cue:'Stuur de beweging vanuit de heupen, niet de benen' },
  ],
}

// pull_core = pull + core
exercises.pull_core = [...exercises.pull, ...exercises.core]

// upper_full = 3 pull + 3 push
exercises.upper_full = [
  ...exercises.pull.slice(0, 3),
  ...exercises.push.slice(0, 3),
  { id:'mu1', name:'Muscle-up prep', bw:'Jumping muscle-up', db:'—', sets:4, reps:'5', rest:60, cue:'Explosieve pull, transitie boven de bar' },
]

export const circuits = {
  circuit_a: {
    rounds: 4,
    workSec: 40,
    restSec: 15,
    exercises: ['Burpee','Jump squat','Push-up','Mountain climber','Australian pull-up / pull-up','Hollow body rock'],
  },
  circuit_b: {
    rounds: 4,
    workSec: 35,
    restSec: 20,
    exercises: ['DB Thruster (squat + OHP)','Renegade row push-up','DB Swing','Jump lunge','DB Man maker','Hanging knee raise'],
  },
  circuit_c: {
    rounds: 5,
    workSec: null,
    restSec: 60,
    exercises: [
      'Jumping muscle-up ×5',
      'Pseudo planche lean ×25 sec',
      'Pistol squat ×5 per been',
      'L-sit hold ×20 sec',
      'Explosive pull-up ×5',
    ],
  },
}

export const skillMobility = {
  skill: [
    { name:'Handstand wall hold', sets:5, reps:'30 sec' },
    { name:'L-sit progression', sets:5, reps:'15 sec' },
    { name:'Explosive pull-up', sets:5, reps:'5' },
    { name:'Muscle-up prep / attempt', sets:4, reps:'5' },
  ],
  mobility: [
    { name:'Hip flexor lunge', duration:'60 sec per kant' },
    { name:'Pigeon pose', duration:'60 sec per kant' },
    { name:'Thoracic open book', duration:'10 reps per kant' },
    { name:'Seated forward fold', duration:'60 sec' },
    { name:'Doorway chest stretch', duration:'30 sec per kant' },
    { name:'Deep squat hold', duration:'60 sec' },
  ],
}

export const warmup = [
  { name:'Arm circles', reps:'30 sec' },
  { name:'Hip rotations', reps:'30 sec' },
  { name:'Leg swings', reps:'10 per been' },
  { name:'Inch worms', reps:'8' },
  { name:'Jumping jacks', reps:'30 sec' },
]

export const cooldown = [
  { name:'Child\'s pose', reps:'60 sec' },
  { name:'Chest stretch doorway', reps:'30 sec per kant' },
  { name:'Hip flexor stretch', reps:'45 sec per kant' },
  { name:'Seated hamstring stretch', reps:'60 sec' },
]

// Day index → session type for a given week
export const DAY_KEYS = ['sun','mon','tue','wed','thu','fri','sat']
