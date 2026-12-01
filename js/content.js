// All the words in the game live here, so they can be edited without touching the engine.

export const HABITS = {
  experimentation: {
    name: 'Experimentation',
    kind: 'lamps',
    place: { owner: 'Wren\u2019s', lines: ['Experimentation', 'Workshop'] },
    district: 'Curiosity',
    move: 'Change one condition and compare what happens.',
    villager: 'Wren',
    role: 'the tinkerer',
    hail: 'Hi, I’m Wren. Welcome to my workshop.', hailBack: 'Welcome back to my workshop.',
    about: 'My habit is Experimentation. It matters because a guess is not proof. Change one thing, keep the rest the same, and you learn what truly works.',
    keepsake: { id: 'glass', label: 'Lamp glass', icon: 'glass' },

    outside: [
      'Hello, traveler. I keep the lamps on these paths.',
      'My path lamps keep blowing out before dawn, and people walk home in the dark.',
      'I have three things to try on the lamps: a longer wick, pine oil, and a glass cover.',
      'Come into my workshop and help me test them.'
    ],
    outsideDone: [
      'Hello again, traveler. Thank you for helping me test the path lamps.',
      'With a glass cover and a longer wick, every lamp now stays lit until dawn.',
      'Testing one change at a time showed me which parts to buy.'
    ],

    choose: {
      problem: 'The lamps blow out before dawn. I have a longer wick, pine oil, and a glass cover to try. What should I do first?',
      options: [
        {
          id: 'all',
          text: 'Put all three on one lamp tonight. That gives the best chance of fixing it.',
          right: false,
          demo: { wick: true, oil: true, glass: true },
          result: 'The lamp burns until dawn. Wren frowns anyway.',
          why: 'It worked, but which change did it? The glass costs the most, and there are forty lamps. Wren still does not know what to buy.'
        },
        {
          id: 'one',
          text: 'Change one thing, keep the rest the same, and compare it with an old lamp.',
          right: true,
          result: 'Wren sets an old lamp beside a test lamp.',
          why: 'With only one thing changed, it is much easier to see whether that change helped.'
        },
        {
          id: 'ask',
          text: 'Ask the lamplighter which of the three he likes best.',
          right: false,
          demo: { wick: false, oil: true, glass: false },
          result: 'He likes the pine oil. It smells good. The lamp still dies at the same hour.',
          why: 'That tells Wren what he likes. It does not tell her what keeps a flame alive in the wind.'
        }
      ]
    },

    play: {
      intro: 'Set up the test lamp, then run the night. The old lamp burns beside it so you can compare.',
      conditions: [
        { id: 'wick', label: 'Wick', off: 'Old wick', on: 'Longer wick', gain: 1 },
        { id: 'oil', label: 'Oil', off: 'Old oil', on: 'Pine oil', gain: 0 },
        { id: 'glass', label: 'Cover', off: 'No cover', on: 'Glass cover', gain: 5 }
      ],
      final: { wick: true, oil: false, glass: true },
      baseHours: 2,
      nightHours: 8,
      noteNone: 'Nothing changed, so there is nothing to compare.',
      noteMany: 'changes at once. You cannot tell which one did it.',
      hint: 'Wren: Put everything back the way it was, then change only one thing.',
      question: 'Your notebook has a clean test of each change. Which one does the most to keep the flame alive?',
      answer: 'glass',
      wrong: 'Look at the hours in your notebook again.',
      solved: 'The glass cover adds five hours. The longer wick adds one more, which is enough to reach dawn. The pine oil only smells nice. Now Wren knows what to buy.'
    },

    say: {
      question: 'You change things in your work too. Think of something that is not going the way you want. What one thing would you change first, and what would you keep the same?',
      placeholder: 'A sentence or two is plenty.',
      fallback: 'I will carry that with me. One change, everything else held still, then compare. Come back and tell me what you saw.',
      skipped: 'No matter. When you next change something, change it alone and watch what happens.'
    },

    lit: 'The lamps along the path stay lit. Experimentation is alive in the village.',
    notice: {
      systems: 'Odo closed the water gate at his mill halfway. His wheel turns slower now, and his flour no longer burns.',
      resourcefulness: 'Tam fixed the sleigh with scrap iron from around the forge. I should look through my own shelves.'
    }
  },

  systems: {
    name: 'Systems Thinking',
    kind: 'mill',
    district: 'Connections',
    move: 'Follow how one part moves the next.',
    villager: 'Odo',
    role: 'the miller',
    hail: 'Hi, I’m Odo. Welcome to my mill.', hailBack: 'Welcome back to my mill.',
    about: 'My habit is Systems Thinking. It matters because nothing works alone. Fix one part without seeing how it connects to the rest, and the trouble only moves.',
    place: { owner: 'Odo’s', lines: ['Systems Thinking', 'Mill'] },
    keepsake: { id: 'cog', label: 'Mill cog', icon: 'cog' },

    outside: [
      'Hello, traveler. I am the miller here.',
      'My mill keeps burning the flour. It comes out brown.',
      'The flour burns at the millstones, so I keep checking the millstones. I find nothing wrong with them.',
      'Some other part of the mill may be making them too hot. I cannot see which.',
      'Come into my mill and help me find it.'
    ],
    outsideDone: [
      'Hello again, traveler. Thank you for helping me find why my flour was burning.',
      'The water gate was open too wide, so the wheel and the millstones turned too fast.',
      'With the gate half open, my flour comes out pale and cool.'
    ],

    choose: {
      problem: 'The flour comes out brown and burnt. It burns at the millstones. What should I do first?',
      options: [
        {
          id: 'stones',
          text: 'Put in new millstones. The flour burns at the stones, so fix the stones.',
          right: false,
          demo: { gate: true, feed: true, stones: true },
          result: 'The new stones turn. The flour still comes out brown.',
          why: 'The stones are where the trouble shows. That does not mean it starts there.'
        },
        {
          id: 'trace',
          text: 'Follow the mill from the water to the flour, and see how each part moves the next.',
          right: true,
          result: 'Odo walks you along the mill, from the water gate to the flour chute.',
          why: 'In a mill no part works alone. To find the cause, you have to see how the parts push on each other.'
        },
        {
          id: 'slow',
          text: 'Pour the grain in more slowly, so each handful gets more care.',
          right: false,
          demo: { gate: true, feed: false, stones: false },
          result: 'With less grain between them, the stones run hotter. The flour comes out darker.',
          why: 'The fix made it worse. Darker flour would make Odo pour even less grain, and the burning would keep growing.'
        }
      ]
    },

    play: {
      intro: 'This is how Odo runs the mill today. Change one part, run the mill, and watch what else changes down the line.',
      parts: [
        { id: 'gate', label: 'Gate', off: 'Half open', on: 'Wide open', name: 'the water gate' },
        { id: 'feed', label: 'Grain', off: 'Slow', on: 'Steady', name: 'the grain' },
        { id: 'stones', label: 'Stones', off: 'Old stones', on: 'New stones', name: 'the millstones' }
      ],
      start: { gate: true, feed: true, stones: false },
      final: { gate: false, feed: true, stones: false },
      noteNone: 'You changed nothing, so the mill ran the same as before.',
      noteMany: 'parts changed at once. You cannot tell which one the flour followed.',
      hint: 'Odo: Try a part you have not touched yet, by itself, and watch what follows it.',
      question: 'You have moved every part. The flour burns at the millstones. Where does the trouble start?',
      answers: [
        { id: 'gate', text: 'At the water gate' },
        { id: 'feed', text: 'Where the grain goes in' },
        { id: 'stones', text: 'At the millstones' }
      ],
      answer: 'gate',
      wrong: 'Look at your notebook. Which part moved everything after it?',
      solved: 'The stream is high this week, so the wide gate spins the wheel too fast. The stones only pass that speed along. Odo sets the gate to half, and the flour comes out pale and cool.'
    },

    say: {
      question: 'Think of something in your work that keeps going wrong in the same place. What sits a step or two before it that might be driving it?',
      placeholder: 'A sentence or two is plenty.',
      fallback: 'I will think on that. Where trouble shows is rarely where it starts. Walk back along the line, one step at a time, and see what you find.',
      skipped: 'No matter. Next time something breaks, look one step before it, and then one step before that.'
    },

    lit: 'The great wheel turns slow and even. Systems Thinking is alive in the village.',
    notice: {
      experimentation: 'Wren tested her lamps one change at a time. The path was lit all the way home last night.',
      resourcefulness: 'Tam fixed the sleigh with iron from old horseshoes and barrel hoops. I will look twice before I throw things away.'
    }
  },

  resourcefulness: {
    name: 'Resourcefulness',
    kind: 'forge',
    district: 'Creating Value',
    move: 'Start from what you have, and let the limit shape the plan.',
    villager: 'Tam',
    role: 'the smith',
    hail: 'Hi, I’m Tam. Welcome to my forge.', hailBack: 'Welcome back to my forge.',
    about: 'My habit is Resourcefulness. It matters because time, tools and money always run short. What you do with what you have decides whether the work gets done.',
    place: { owner: 'Tam’s', lines: ['Resourcefulness', 'Forge'] },
    keepsake: { id: 'shoe', label: 'Horseshoe', icon: 'shoe' },

    outside: [
      'Hello, traveler. I am the smith here.',
      'I have a sleigh to fix before tonight. One of its runners has snapped. A runner is the iron rail a sleigh slides on.',
      'A new runner takes as much iron as five bars. I have two bars.',
      'The cart that brings more iron is stuck in the snow until next week.',
      'Come into my forge and help me look for iron we can use.'
    ],
    outsideDone: [
      'Hello again, traveler. Thank you for helping me fix the sleigh.',
      'The new runner is on, and the sleigh is ready to leave tonight.',
      'I had two bars of iron. The old scraps around my forge gave me as much as three more.'
    ],

    choose: {
      problem: 'The sleigh needs a new runner tonight, the iron rail it slides on. It takes as much iron as five bars, and I have two. What should I do?',
      options: [
        {
          id: 'wait',
          text: 'Wait for the iron cart. A proper job needs proper iron.',
          right: false,
          result: 'The cart is stuck until next week. The sleigh sits where it is.',
          why: 'Waiting for what is missing only works when there is time. Tonight there is none.'
        },
        {
          id: 'look',
          text: 'Look around the forge for iron that is already here, in any shape.',
          right: true,
          result: 'Tam looks around the forge as if for the first time.',
          why: 'Two bars and one day is the limit. Inside that limit, the question becomes: what else in here is iron?'
        },
        {
          id: 'thin',
          text: 'Make a thinner runner out of the two bars.',
          right: false,
          demo: { thin: true },
          result: 'The thin runner bends under the first load and snaps.',
          why: 'That hides the shortage. It does not solve it. The sleigh still needs five bars of strength.'
        }
      ]
    },

    play: {
      intro: 'Look around the forge. Put on the scale any old iron that could go into the runner, then forge it.',
      need: 5,
      have: 2,
      items: [
        { id: 'shoes', label: 'Worn horseshoes', bars: 1, ok: true, note: 'Too thin to shoe a horse. Still good iron.' },
        { id: 'plow', label: 'Broken plow blade', bars: 1, ok: true, note: 'Cracked down the middle. It will never plow again.' },
        { id: 'hammer', label: 'Tam’s hammer', bars: 1, ok: false, note: 'Tam: Not that. I need the hammer to make the runner.' },
        { id: 'hoops', label: 'Iron hoops from a split barrel', bars: 0.5, ok: true, note: 'The barrel is firewood now. The hoops are still iron.' },
        { id: 'hinges', label: 'The door hinges', bars: 1, ok: false, note: 'Tam: Then the door falls off, and the wind kills the fire.' },
        { id: 'nails', label: 'Box of bent nails', bars: 0.5, ok: true, note: 'A bent nail is still iron.' },
        { id: 'beam', label: 'Oak beam', bars: 0, ok: false, note: 'Tam: Good wood. It will not melt into iron.' }
      ],
      short: 'Not enough yet. The runner comes out too short for the sleigh.',
      question: 'Tam started with two bars and ended with enough iron for five. What changed?',
      answers: [
        { id: 'more', text: 'More iron arrived' },
        { id: 'see', text: 'What Tam counted as iron' },
        { id: 'less', text: 'The runner got smaller' }
      ],
      answer: 'see',
      wrong: 'Look at the scale again. Where did the other three bars come from?',
      solved: 'Nothing new came into the forge. Tam stopped looking for bars and started looking for iron. The old horseshoes, plow blade, hoops and nails gave as much as three more bars.'
    },

    say: {
      question: 'Think of something you want to do but lack the time, money, or tools for. What do you already have that could do part of the job?',
      placeholder: 'A sentence or two is plenty.',
      fallback: 'Good. Start with what is in reach, and let the shortage tell you where to look. Come back and show me what you made.',
      skipped: 'No matter. Next time you are short of something, look again at what is already around you.'
    },

    lit: 'The forge fire burns bright, and the sleigh has its runner. Resourcefulness is alive in the village.',
    notice: {
      experimentation: 'Wren tested her lamps one change at a time. Now the paths stay lit until dawn.',
      systems: 'Odo closed his water gate halfway, and his flour no longer burns. I would not have thought to check the water.'
    }
  }
};

// What the mill does for a given setting. gate: true is wide open. feed: true is a steady pour. stones: true is new stones.
export function millOutcome(s) {
  const heat = (s.gate ? 2 : 0) + (s.feed ? 0 : 1);
  return {
    heat,
    wheel: s.gate ? 'turning fast' : 'turning slow and even',
    stones: ['running cool', 'running warm', 'running hot', 'running very hot'][heat],
    flour: ['pale and cool', 'pale, a little warm', 'brown and burnt', 'nearly black'][heat],
    sacks: s.feed ? (s.gate ? 8 : 6) : 3,
    good: heat < 2
  };
}

// The flat 2D game (index.html) still shows these two as "coming soon". The 3D village plays them in full.
export const COMING = {
  mill: { name: 'Systems Thinking', villager: 'Odo', lines: ['I am Odo, the miller. The wheel turns, but the grain comes out wrong.', 'I cannot see which part upsets which. Come back soon and help me trace it.'] },
  forge: { name: 'Resourcefulness', villager: 'Tam', lines: ['I am Tam. I have half the iron I need and one day to finish.', 'Come back soon. We will make it work with what is here.'] }
};

export const SIGNS = {
  start: ['The River corner. Three habits live here: Experimentation, Systems Thinking, and Resourcefulness.'],
  east: ['The road to the rest of the village is still under snow. Fifteen more habits wait beyond the river.']
};

// Small things hidden beside the paths. x, y are map points (the same map as the buildings).
export const FINDS = [
  { id: 'shoe', label: 'Horseshoe', x: 150, y: 745, line: 'A lost horseshoe. Tam the smith could reuse the iron.' },
  { id: 'wick', label: 'Lamp wick', x: 805, y: 385, line: 'A spare lamp wick. Wren, who keeps the path lamps, must have dropped it.' },
  { id: 'cog', label: 'Wooden gear', x: 1150, y: 900, line: 'A small wooden gear, like the ones in Odo\u2019s mill.' },
  { id: 'cone', label: 'Pine cone', x: 215, y: 565, line: 'A pine cone, heavy with frost.' },
  { id: 'bell', label: 'Sleigh bell', x: 215, y: 1185, line: 'A sleigh bell. It still rings.' },
  { id: 'mitten', label: 'Red mitten', x: 800, y: 615, line: 'One red mitten. Someone has a cold hand.' }
];
export const FINDS_ALL = 'You found everything hidden in this corner of the village.';

// Errands between neighbors, done in this order. from and to are habit ids.
export const ERRANDS = [
  { from: 'systems', to: 'resourcefulness', item: 'a sack of flour', color: 0xe9dcc0,
    ask: 'Could you do me a favor? Please carry this sack of flour to Tam at the forge.',
    thanks: 'You brought the flour Odo sent me. Thank you. There will be bread at the forge tonight.' },
  { from: 'resourcefulness', to: 'experimentation', item: 'an iron lamp hook', color: 0x4a5266,
    ask: 'Now a favor for me. Could you take this iron lamp hook to Wren at the workshop? I made it from an old horseshoe.',
    thanks: 'You brought the lamp hook Tam made for me. Thank you. The lamp by my door has needed one all winter.' },
  { from: 'experimentation', to: 'systems', item: 'a lamp', color: 0xffd36a,
    ask: 'Now a favor for me. Could you take this lamp to Odo at the mill? He needs light to work after dark.',
    thanks: 'You brought the lamp Wren sent me. Thank you. Now I can watch the millstones turn after dark.' }
];
export const ERRANDS_ALL = 'You carried flour from Odo to Tam, a lamp hook from Tam to Wren, and a lamp from Wren to Odo. The three neighbors are looking after each other.';

// ---------- the other fifteen places ----------
// Their doors are not open yet: each villager greets you, says what the habit is and why it matters, and helps with the Santa hunt.
// v: villager, p: the place in the villager's own words, sign: the two big lines on the sign, job: what they do there.
const more = (name, v, p, sign, job, why) => ({ name, villager: v, soon: true, place: { owner: v + '’s', lines: sign },
  hail: `Hi, I’m ${v}. Welcome to my ${p}.`, hailBack: `Welcome back to my ${p}.`, about: `My habit is ${name}. It matters because ${why}`,
  outside: [`Hello, traveler. ${job}`], again: [`Hello again, traveler. It is good to see you back at my ${p}.`],
  closed: `My ${p} is not open to visitors yet. Come back soon, and I will show you this habit at work.`,
  invite: `Come inside my ${p}. There is a short lantern show about this habit.` });
Object.assign(HABITS, {
  inquisitiveness: more('Inquisitiveness', 'Pip', 'retreat', ['Inquisitiveness', 'Retreat'], 'I keep this quiet retreat.', 'the first answer you hear is often not the whole story. Ask one more question before you accept it.'),
  ambiguity: more('Confronting Ambiguity', 'Marlo', 'lighthouse', ['Confronting Ambiguity', 'Lighthouse'], 'I keep the lighthouse.', 'real problems arrive unclear. Stay in the fog a little longer, and you learn what kind of problem you have.'),
  contrarian: more('Contrarian Thinking', 'Bram', 'debate hall', ['Contrarian Thinking', 'Debate Hall'], 'I run the debate hall.', 'the first idea is rarely the only one. Give other ways a fair chance before you defend your own.'),
  opportunity: more('Opportunity Seeking', 'Skye', 'lookout', ['Opportunity Seeking', 'Lookout'], 'I keep watch from the lookout.', 'people put up with needs that nobody has met well. Look closely, and you find where something better is wanted.'),
  future: more('Future-Minded', 'Nova', 'observatory', ['Future-Minded', 'Observatory'], 'I watch the sky from the observatory.', 'the world keeps changing. Plan for more than one future, and change does not catch you by surprise.'),
  implications: more('Implications Thinking', 'Ines', 'bridge house', ['Implications Thinking', 'Bridge House'], 'I keep the bridge house.', 'every choice leads to something next. Think one step further, and you see trouble before you cause it.'),
  synthesis: more('Knowledge Synthesis', 'Quill', 'library', ['Knowledge Synthesis', 'Library'], 'I keep the library.', 'one source shows only part of the picture. Bring several together, and you understand enough to explain it yourself.'),
  creativity: more('Creativity', 'Fern', 'studio', ['Creativity', 'Studio'], 'I paint in this studio.', 'good ideas often come from somewhere else. Borrow what works in one place, and make it fit your own problem.'),
  strategic: more('Strategic Thinking', 'Rook', 'map room', ['Strategic Thinking', 'Map Room'], 'I draw the maps in the map room.', 'big goals are reached in steps. Plan the order of the steps, then adjust as you learn.'),
  risk: more('Risk Awareness', 'Hale', 'watch post', ['Risk Awareness', 'Watch Post'], 'I stand guard at the watch post.', 'things can fail. Name what could go wrong early, and there is still time to do something about it.'),
  value: more('Value Awareness', 'Penny', 'market', ['Value Awareness', 'Market'], 'I run the market.', 'the person who receives the work decides what it is worth. Judge it from their side, not from yours.'),
  customer: more('Customer-Centric Thinking', 'Rosa', 'inn', ['Customer-Centric', 'Inn'], 'I run the inn.', 'people often cannot tell you what they need. Watch and listen, and let them show you.'),
  impact: more('Impact Thinking', 'Belle', 'bell tower', ['Impact Thinking', 'Bell Tower'], 'I ring the bell in the tower.', 'helping one person is only a start. Ask whether what worked once can work for many.'),
  social: more('Socially Minded', 'Jo', 'commons', ['Socially Minded', 'Commons'], 'I look after the commons.', 'some people, and some effects of our work, are easy to overlook. Bring them into the picture before you decide.'),
  persistence: more('Persistence', 'Greta', 'stoneworks', ['Persistence', 'Stoneworks'], 'I cut stone at the stoneworks.', 'hard work goes wrong along the way. Learn from each setback, and carry that into the next try.')
});

// ---------- the hunt for Santa ----------
// say: what the villager tells you. card: the short form kept on the clue card.
export const HUNT = {
  title: 'Find Santa',
  intro: 'Santa is hiding in one of the 18 buildings. Step into the houses. After each visit, the villager will tell you something about where he went.',
  none: 'Step into a house and see its habit. Then the villager gives you your first clue.',
  tease: 'Step inside and see my habit first. Then I will tell you what I know about Santa.',
  district: {
    'Curiosity': { say: 'Are you looking for Santa? I saw him this morning. He walked north, up toward the red roofs.', card: 'He went north, to the red roofs.' },
    'Connections': { say: 'Are you looking for Santa? I saw him this morning. He walked toward the blue roofs, in the middle of the village.', card: 'He went to the blue roofs, in the middle of the village.' },
    'Creating Value': { say: 'Are you looking for Santa? I saw him this morning. He walked south, down toward the gold roofs.', card: 'He went south, to the gold roofs.' }
  },
  pair: {
    sleigh: 'the sleigh and the reindeer', pond: 'the frozen pond', pines: 'the pine wood', bridge: 'the stone bridge beside the mill', park: 'the fountain in the park',
    orchard: 'the apple orchard', quarry: 'the stone quarry', market: 'the market stalls and the well', tree: 'the great Christmas tree'
  },
  notSay: (w) => `Are you looking for Santa? I walked past ${w} this morning. He was not there.`, notCard: (w) => `He is not by ${w}.`,
  pairSay: (w) => `Are you looking for Santa? I saw fresh boot prints in the snow by ${w}.`, pairCard: (w) => `Boot prints by ${w}.`,
  place: {
    experimentation: 'a gold weather vane on its roof', contrarian: 'four stone columns at its front', inquisitiveness: 'a round tower of gray stone with a pointed red cap', ambiguity: 'a tall white tower with red bands',
    opportunity: 'a wooden lookout tower on four legs', future: 'a round red dome with a telescope', systems: 'a big water wheel', implications: 'a big stone arch under it', synthesis: 'a clock high on its front',
    creativity: 'a roof window of colored glass', strategic: 'a square stone tower with battlements on top', risk: 'a fire basket on top of a stone tower', resourcefulness: 'an anvil under an open roof',
    persistence: 'a wooden crane lifting a stone block', value: 'a red and white striped awning', customer: 'a long balcony across its front', impact: 'a stone tower with a pointed gold roof', social: 'a long porch with benches'
  },
  placeSay: (w) => `Are you looking for Santa? I saw him slip into the building that has ${w}.`, placeCard: (w) => `Look for ${w}.`,
  enough: 'I have nothing new about Santa. Your four clues are enough to find him.',
  here: 'You are looking for Santa? He has been warming his hands by my fire all morning. Here he comes now.',
  santa: ['Ho ho ho! You found me, traveler.', 'I have been hiding because my sleigh will not fly. It runs on the habits of this village, and too few of them are alive.', 'Will you help me? Visit every house. Each one you visit adds to the sleigh\u2019s power.'],
  santaAgain: (n) => n >= 18 ? ['Ho ho ho! The sleigh is ready, thanks to you.', 'Climb in whenever you like, traveler. We have somewhere to be.'] : [`Ho ho ho! The sleigh\u2019s power is at ${n} of 18.`, 'Keep visiting, traveler. Every house helps.'],
  ready: 'All 18 habits are alive in the village, and the sleigh is ready! Santa is waiting for you at the airstrip, in the north-west.',
  end: { title: 'Next stop: the KEEN National Conference in Oklahoma City', body: 'You brought all 18 habits of the entrepreneurial mindset to life, and Santa\u2019s sleigh is on its way. Thank you for playing.', again: 'Play again', stay: 'Keep exploring the village' },
  sleighTitle: 'Help Santa fly', sleighPower: (n) => `Sleigh power ${n} / 18`,
  sleighNext: (n) => n >= 18 ? 'The sleigh is ready. Meet Santa at the airstrip, in the north-west.' : n >= 12 ? 'The reindeer are harnessed. Light the last houses.' : n >= 6 ? 'The runners are glowing. At 12 the reindeer are harnessed.' : 'At 6 the sleigh\u2019s runners begin to glow.',
  sleighStep: { 6: 'Sleigh power 6 of 18. The sleigh\u2019s runners have begun to glow.', 12: 'Sleigh power 12 of 18. The reindeer are harnessed and stamping to go.' },
  found: (place) => `You found Santa at the ${place}. Merry Christmas!`, foundCard: (place) => `You found Santa at the ${place}.`
};

// ---------- the opening, shown once to a new player ----------
export const OPENING = {
  title: 'The EM Village',
  lines: ['An entrepreneurial mindset is a way of working: stay curious, connect what you learn, and make something that helps people.',
    'It is built from 18 small habits. Each house in this village keeps one. Red roofs are for curiosity, blue for connections, gold for creating value.',
    'Tonight Santa’s sleigh sits dark in the snow. It will not fly. Santa has gone looking for help, and nobody knows which house he is in.',
    'Step into the houses. In each one, a villager will show you a habit and then give you a clue. Follow the clues to find Santa, then visit all 18 houses for a sleigh ride with him to a very special occasion.'],
  go: 'Begin', hint: 'Arrow keys or tap to walk. A gold arrow will lead you to your first house.'
};

// ---------- what to take with you: each habit in one line, and one small thing to try ----------
export const TAKE = {
  inquisitiveness: ['Ask questions that deepen your understanding.', 'Next time something seems settled, ask one more question.'],
  contrarian: ['Give alternatives a chance before defending your first idea.', 'Before you choose, ask what the thing is really for, and find one more way to do it.'],
  opportunity: ['Discover where people need something better.', 'Watch someone at work this week, and notice where they struggle.'],
  experimentation: ['Plan tests that reveal whether an idea holds up.', 'Change one thing, keep the rest the same, and watch what happens.'],
  ambiguity: ['Stay with uncertainty long enough to understand the problem.', 'When things are unclear, name what you do not yet know.'],
  future: ['Prepare for several futures and watch for change.', 'Picture two different tomorrows, and ask what you would do in each.'],
  creativity: ['Borrow a useful principle and make it fit.', 'When you are stuck, ask how nature solves it.'],
  systems: ['Understand the pattern that keeps producing the problem.', 'When a problem keeps coming back, follow it upstream.'],
  synthesis: ['Bring sources together into an understanding you can explain.', 'Take two sources that disagree, and say in your own words how they fit.'],
  implications: ['Think through what could happen next.', 'Before you decide, ask “and then what?” three times.'],
  strategic: ['Plan the sequence, then adjust as you learn.', 'Put your steps in a line, and find the ones everything else waits on.'],
  risk: ['Identify possible failures while there is time to respond.', 'Name the one thing most likely to go wrong, and decide who will watch it.'],
  value: ['Judge value from the recipient’s point of view.', 'Before you polish everything, find the one part that matters most to them.'],
  customer: ['Let people show you what they need.', 'Sit with the people you are helping, watch and listen, and let them show you.'],
  impact: ['Find out whether an early success can work more widely.', 'Ask what made it work, and whether that can grow.'],
  social: ['Include the people and consequences that are easy to overlook.', 'Before you finish, ask who else will live with what you made.'],
  persistence: ['Learn from difficulty and carry that learning forward.', 'Write down what you have tried, and take the next small step.'],
  resourcefulness: ['Meet the need with the resources available.', 'Ask what the missing thing was really for, and look around for something that can do that job.']
};
export const KEEPSAKE = { found: 'You found Santa!', foundLead: 'Here is what you have met so far. There is more behind the other doors.', end: 'What to take with you', endLead: 'The 18 habits of the entrepreneurial mindset, each in one line, with one small thing to try.',
  pick: 'One to try this week', met: 'The habits you have met', go: 'Keep going', button: 'What to take with you' };
