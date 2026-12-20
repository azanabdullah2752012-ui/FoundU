import type { ActModule } from '../types';

export const CURRICULUM_ACTS: ActModule[] = [
  // ==================== ✍️ WORDS & SENTENCES ====================
  {
    id: 'g1_sentence',
    track: 'grammar',
    actNumber: 'Act I',
    title: 'How Sentences Work',
    subtitle: 'Every complete thought needs a Doer and an Action',
    learningOutcome: 'Connect a doer and an action to make a real sentence, and see why broken pieces fail.',
    estimatedMinutes: 4,
    corePrinciple: 'Think of a sentence like an electric wire. Someone turns it on (Subject), something happens (Verb), and someone gets hit (Object).',
    tags: ['The Doer', 'The Action', 'The Target', 'Fix Broken Sentences'],
    blueprint: {
      headline: 'The 3 Parts of a Complete Sentence',
      formula: '[Doer: The Dog ⚡] ──(Does something)──► [Action: chases 🔥] ──(At)──► [Target: the ball 🎯]',
      nodes: [
        { label: 'The Doer (Subject)', role: 'Who is doing it? (The Dog)', badge: 'Step 1: The Doer', symbol: '🐶', color: '#005b32' },
        { label: 'The Action (Verb)', role: 'What are they doing? (Chases)', badge: 'Step 2: The Action', symbol: '⚡', color: '#2563EB' },
        { label: 'The Target (Object)', role: 'Who or what gets hit? (The Ball)', badge: 'Step 3: The Target', symbol: '🎾', color: '#E76F51' },
      ],
      contrast: {
        badExample: '"Walking in the park on a rainy night."',
        badTag: '❌ Incomplete (Broken Fragment)',
        badReason: 'Who is walking? There is no doer! It is just a hanging piece.',
        goodExample: '"The dog walked in the park."',
        goodTag: '✅ Complete Sentence',
        goodReason: 'Now we know WHO (The dog) did WHAT (walked).',
      },
      rulePunch: 'A long sentence can still be broken, and a 2-word sentence ("Dogs bark") can be 100% complete!',
    },
    practice: [
      {
        id: 'g1_q1',
        question: 'Which of the following is a 100% complete sentence?',
        options: [
          { id: 'a', text: 'Running through the tall forest trees.', isCorrect: false, explanation: 'Missing the doer! Who is running through the trees?' },
          { id: 'b', text: 'Birds fly.', isCorrect: true, explanation: 'Spot on! It has a Doer ("Birds") and an Action ("fly"). Two words are all you need!' },
          { id: 'c', text: 'The shiny blue spaceship in the sky.', isCorrect: false, explanation: 'Missing the action! What did the spaceship do?' },
          { id: 'd', text: 'Because of the heavy thunder and rain.', isCorrect: false, explanation: 'This gives a reason, but leaves the entire action hanging!' },
        ],
        hint: 'Ask yourself two simple questions: 1. Is there a Doer? 2. Is there an Action?',
      },
      {
        id: 'g1_q2',
        question: 'In the sentence "The golden eagle catches a fish", what is the TARGET (Object)?',
        options: [
          { id: 'a', text: 'The golden eagle', isCorrect: false, explanation: 'The eagle is the Doer (Subject) performing the action!' },
          { id: 'b', text: 'catches', isCorrect: false, explanation: '"Catches" is the Action (Verb) being performed.' },
          { id: 'c', text: 'a fish', isCorrect: true, explanation: 'Correct! The fish receives the action—it is what gets caught!' },
          { id: 'd', text: 'golden', isCorrect: false, explanation: '"Golden" is an adjective describing what the eagle looks like.' },
        ],
        hint: 'Who or what gets hit or received by the action?',
      },
      {
        id: 'g1_q3',
        question: 'Why is "Although she studied all night for the test" considered incomplete?',
        options: [
          { id: 'a', text: 'It has no subject.', isCorrect: false, explanation: '"She" is the subject.' },
          { id: 'b', text: 'It leaves the thought hanging: what happened next?!', isCorrect: true, explanation: 'Exactly! Words like "Although" make you wait for the second half of the thought.' },
          { id: 'c', text: 'It has no verb.', isCorrect: false, explanation: '"Studied" is a verb.' },
          { id: 'd', text: 'It is too short.', isCorrect: false, explanation: 'Sentence length does not matter; completion does!' },
        ],
        hint: 'Imagine someone said this to you in conversation and then walked away. Would you be waiting for more?',
      },
    ],
  },
  {
    id: 'g2_parts',
    track: 'grammar',
    actNumber: 'Act II',
    title: 'The 4 Types of Words',
    subtitle: 'Things, Actions, Descriptions, and Locations',
    learningOutcome: 'Build clear mental pictures using Nouns (things), Verbs (actions), Adjectives (look), and Prepositions (where).',
    estimatedMinutes: 5,
    corePrinciple: 'Nouns are things you can touch. Verbs are actions. Adjectives describe what they look like. Prepositions tell you where they are.',
    tags: ['Things (Nouns)', 'Actions (Verbs)', 'Look (Adjectives)', 'Where (Prepositions)'],
    blueprint: {
      headline: 'How Words Paint a Picture in Your Head',
      formula: '[Thing: Noun] + [Action: Verb] + [Look: Adjective] + [Where: Preposition]',
      nodes: [
        { label: 'Thing (Noun)', role: 'A person, animal, or object', badge: 'The Thing', symbol: '🦅', color: '#005b32' },
        { label: 'Action (Verb)', role: 'What the thing is doing', badge: 'The Action', symbol: '💨', color: '#2563EB' },
        { label: 'Look (Adjective)', role: 'Color, size, or feel', badge: 'The Look', symbol: '🎨', color: '#E9A03F' },
        { label: 'Where (Preposition)', role: 'In, on, above, under, through', badge: 'The Location', symbol: '🧭', color: '#7C3AED' },
      ],
      contrast: {
        badExample: '"The bird sky."',
        badTag: '❌ Makes No Sense',
        badReason: 'Without a "where" word, the two things crash together with no meaning.',
        goodExample: '"The golden eagle flies across the sky."',
        goodTag: '✅ Clear Picture',
        goodReason: 'We know the thing (Eagle), look (Golden), action (Flies), and where (Across the sky).',
      },
      rulePunch: 'Without "where" words (in, on, under, across), things have nowhere to exist!',
    },
    practice: [
      {
        id: 'g2_q1',
        question: 'In "The playful kitten leaped onto the couch", which word is the PREPOSITION (Where)?',
        options: [
          { id: 'a', text: 'playful', isCorrect: false, explanation: '"Playful" is an Adjective describing how the kitten acts.' },
          { id: 'b', text: 'onto', isCorrect: true, explanation: 'Great job! "Onto" tells you WHERE the kitten landed.' },
          { id: 'c', text: 'leaped', isCorrect: false, explanation: '"Leaped" is the Verb (Action).' },
          { id: 'd', text: 'kitten', isCorrect: false, explanation: '"Kitten" is the Noun (the Thing).' },
        ],
        hint: 'Look for the word that acts like a GPS position or direction.',
      },
      {
        id: 'g2_q2',
        question: 'Which word category answers "What does it look, feel, or sound like?"',
        options: [
          { id: 'a', text: 'Noun', isCorrect: false, explanation: 'A Noun is the actual person, place, or thing.' },
          { id: 'b', text: 'Adjective', isCorrect: true, explanation: 'Yes! Adjectives (like huge, green, loud) describe things.' },
          { id: 'c', text: 'Verb', isCorrect: false, explanation: 'A Verb describes what the thing is doing.' },
          { id: 'd', text: 'Preposition', isCorrect: false, explanation: 'A Preposition tells you where something is located.' },
        ],
        hint: 'Think of words like "colorful", "sparkly", or "gigantic".',
      },
    ],
  },
  {
    id: 'g3_tenses',
    track: 'grammar',
    actNumber: 'Act III',
    title: 'Past, Present & Future',
    subtitle: 'When did it happen?',
    learningOutcome: 'Slide across time to see how verbs change when things happen yesterday, today, or tomorrow.',
    estimatedMinutes: 5,
    corePrinciple: 'Tense tells you WHEN something happened. Add helper words like "was" or "have" to show if you are still doing it or already finished.',
    tags: ['Yesterday (Past)', 'Right Now (Present)', 'Tomorrow (Future)', 'Time Slider'],
    blueprint: {
      headline: 'The Timeline of Time',
      formula: 'Past [Yesterday ⏪] ────── Present [Right Now ⚡] ────── Future [Tomorrow ⏩]',
      nodes: [
        { label: 'Past (Yesterday)', role: 'Already done and over', badge: 'Past', symbol: '⏪', color: '#2563EB' },
        { label: 'Present (Right Now)', role: 'Happening this very second', badge: 'Now', symbol: '⚡', color: '#005b32' },
        { label: 'Future (Tomorrow)', role: 'Has not happened yet', badge: 'Later', symbol: '⏩', color: '#E76F51' },
      ],
      contrast: {
        badExample: '"I lost my keys." vs "I have lost my keys."',
        badTag: '⚠️ Tricky Difference',
        badReason: '"I lost" happened in the past. "I have lost" means they are STILL missing right now!',
        goodExample: '"I am coding" vs "I was coding"',
        goodTag: '✅ Right Now vs Past',
        goodReason: '"Am" means you are typing right this second; "was" means you already stopped.',
      },
      rulePunch: 'Tense tells you WHEN. Helper words tell you if you are STILL doing it or already finished.',
    },
    practice: [
      {
        id: 'g3_q1',
        question: 'Which sentence means you are typing right this very second?',
        options: [
          { id: 'a', text: 'I coded a game.', isCorrect: false, explanation: 'This happened in the past—you already finished it.' },
          { id: 'b', text: 'I am coding a game.', isCorrect: true, explanation: 'Bingo! "Am coding" means the action is happening right now live!' },
          { id: 'c', text: 'I will code a game.', isCorrect: false, explanation: 'This will happen later in the future.' },
          { id: 'd', text: 'I had coded a game.', isCorrect: false, explanation: 'This happened in the past before another event.' },
        ],
        hint: 'Look for the helper word "am" + "-ing".',
      },
      {
        id: 'g3_q2',
        question: 'What does "She has finished her homework" tell us?',
        options: [
          { id: 'a', text: 'She will start it tomorrow.', isCorrect: false, explanation: 'No, it is already done.' },
          { id: 'b', text: 'She is done right now and ready for what is next.', isCorrect: true, explanation: 'Correct! "Has finished" links her past work directly to the present moment.' },
          { id: 'c', text: 'She failed to finish.', isCorrect: false, explanation: 'No, she succeeded in finishing.' },
        ],
        hint: '"Has" connects past work to your present situation.',
      },
    ],
  },
  {
    id: 'g4_punctuation',
    track: 'grammar',
    actNumber: 'Act IV',
    title: 'Traffic Lights for Reading',
    subtitle: 'Periods, Commas, and Semicolons',
    learningOutcome: 'Control how people read your words: where to stop, where to take a quick breath, and where to link thoughts.',
    estimatedMinutes: 4,
    corePrinciple: 'Periods are red lights (full stop). Commas are yield signs (take a quick breath). Semicolons glue two related sentences together.',
    tags: ['Period (.)', 'Comma (,)', 'Semicolon (;)', 'Question (?)'],
    blueprint: {
      headline: 'Road Signs for Your Voice',
      formula: '[🔴 Period: Full Stop] | [🟡 Comma: Quick Breath] | [🔵 Semicolon: Equal Bridge]',
      nodes: [
        { label: 'Period (.)', role: 'Full Stop (Drop your voice and stop)', badge: 'Red Light', symbol: '🔴', color: '#DC2626' },
        { label: 'Comma (,)', role: 'Yield (Take a quick breath, keep talking)', badge: 'Yellow Light', symbol: '🟡', color: '#E9A03F' },
        { label: 'Semicolon (;)', role: 'Bridge (Glues 2 full sentences together)', badge: 'Bridge', symbol: '🔵', color: '#2563EB' },
      ],
      contrast: {
        badExample: '"The train arrived, the whistle sounded."',
        badTag: '❌ Comma Splice (Crash!)',
        badReason: 'A comma is too weak to hold two full sentences together. It crashes!',
        goodExample: '"The train arrived; the whistle sounded."',
        goodTag: '✅ Clean Bridge',
        goodReason: 'A semicolon bridges both full thoughts smoothly.',
      },
      rulePunch: 'Punctuation tells the reader when to pause and when to stop. It is musical notation for speaking.',
    },
    practice: [
      {
        id: 'g4_q1',
        question: 'Which mark is like a RED TRAFFIC LIGHT, telling your voice to come to a full stop?',
        options: [
          { id: 'a', text: 'Comma (,)', isCorrect: false, explanation: 'A comma is a yellow light—just a quick pause.' },
          { id: 'b', text: 'Period (.)', isCorrect: true, explanation: 'Exactly! A period is a full stop where your voice drops and you take a full breath.' },
          { id: 'c', text: 'Hyphen (-)', isCorrect: false, explanation: 'A hyphen connects words.' },
        ],
        hint: 'Which mark ends a complete sentence?',
      },
      {
        id: 'g4_q2',
        question: 'Why can\'t you just use a comma to connect "The sun set, the stars appeared"?',
        options: [
          { id: 'a', text: 'A comma is too weak to join two full sentences by itself.', isCorrect: true, explanation: 'Yes! That is called a comma splice. Use a semicolon (;) or a period (.) instead.' },
          { id: 'b', text: 'Commans can only be used at the end of paragraphs.', isCorrect: false, explanation: 'Commas go inside sentences.' },
          { id: 'c', text: 'Sentences cannot have more than 5 words.', isCorrect: false, explanation: 'Sentences can be as long as you want.' },
        ],
        hint: 'Both sides are full independent sentences.',
      },
    ],
  },

  // ==================== 📐 NUMBERS & MATH ====================
  {
    id: 'm1_cut',
    track: 'math',
    actNumber: 'Act I',
    title: 'Fair Slices (Fractions)',
    subtitle: 'What fractions actually mean',
    learningOutcome: 'Slice shapes in half and into thirds to see that fractions are just fair sharing.',
    estimatedMinutes: 4,
    corePrinciple: 'A fraction is just a fair cut. The bottom number is how many equal slices total. The top number is how many you get.',
    tags: ['Fair Slices', 'Halves (1/2)', 'Thirds (1/3)', 'Equal Area'],
    blueprint: {
      headline: 'Fractions are Just Fair Sharing',
      formula: 'Fraction 1/2 = [Slices you get: 1] / [Total equal slices: 2]',
      nodes: [
        { label: 'Top Number', role: 'How many slices you have (1)', badge: 'Your Slices', symbol: '🍕', color: '#005b32' },
        { label: 'Fraction Bar', role: 'The knife cutting equally', badge: 'Fair Cut', symbol: '🔪', color: '#248b46' },
        { label: 'Bottom Number', role: 'Total equal slices (2, 3, 4...)', badge: 'Total Slices', symbol: '🍽️', color: '#2563EB' },
      ],
      contrast: {
        badExample: '"Equal slices must always have the exact same shape."',
        badTag: '❌ The Shape Trap',
        badReason: 'People think if two slices look different, one must be bigger.',
        goodExample: 'Triangle Median Cut (Cut from top tip to middle of bottom).',
        goodTag: '✅ The Equal Amount Truth',
        goodReason: 'The two pieces look totally different, but they have the EXACT same amount of cake (50% each)!',
      },
      rulePunch: 'The bigger the bottom number, the smaller each slice is! 1/8 is much smaller than 1/2.',
    },
    practice: [
      {
        id: 'm1_q1',
        question: 'Which pizza slice is BIGGER: 1/2 of a pizza or 1/8 of the same pizza?',
        options: [
          { id: 'a', text: '1/8 is bigger because 8 is larger than 2.', isCorrect: false, explanation: 'Tricky trap! The bottom number means dividing into 8 slices—so each slice is tiny!' },
          { id: 'b', text: '1/2 is much bigger because you only shared with 2 people!', isCorrect: true, explanation: 'Spot on! Sharing with 2 people gives you half the whole pizza. Sharing with 8 gives you a tiny sliver.' },
          { id: 'c', text: 'They are exactly the same size.', isCorrect: false, explanation: '1/2 and 1/8 are very different.' },
        ],
        hint: 'Would you rather share a cake with 2 people or 8 people?',
      },
      {
        id: 'm1_q2',
        question: 'What does the BOTTOM number (denominator) in a fraction tell you?',
        options: [
          { id: 'a', text: 'How many total equal pieces the whole was cut into.', isCorrect: true, explanation: 'Correct! 4 in 3/4 means the pie was sliced into 4 equal slices.' },
          { id: 'b', text: 'How many slices you ate.', isCorrect: false, explanation: 'That is the top number!' },
          { id: 'c', text: 'The price of the food.', isCorrect: false, explanation: 'Fractions measure parts of a whole, not price.' },
        ],
        hint: 'Think: "Bottom = Total Cuts".',
      },
    ],
  },
  {
    id: 'm2_unrolling',
    track: 'math',
    actNumber: 'Act II',
    title: 'Numbers Bigger Than 1',
    subtitle: 'Rolling past 1 on the number line',
    learningOutcome: 'Roll a wheel along a track to see that fractions keep going past 1 into mixed numbers like 1½ and 7/4.',
    estimatedMinutes: 5,
    corePrinciple: 'Fractions aren\'t just pizza slices smaller than 1. When a wheel rolls more than one full turn, you get numbers like 1½ or 7/4.',
    tags: ['Number Line', 'Bigger Than 1', 'Mixed Numbers (1½)', 'Wheel Race'],
    blueprint: {
      headline: 'Fractions are Spots on a Ruler',
      formula: 'Distance = Wheel Turns × 1 Full Meter [0 ─── ½ ─── 1.0 ─── 1½ ─── 2.0]',
      nodes: [
        { label: 'Under 1 (½, ¾)', role: 'Less than one full spin of the wheel', badge: 'Under 1', symbol: '🔄', color: '#005b32' },
        { label: 'Exactly 1 (1.0)', role: 'One complete 360° wheel spin', badge: 'One Whole', symbol: '🎯', color: '#2563EB' },
        { label: 'Over 1 (1½ or 7/4)', role: 'Rolling past 1 into the next spin', badge: 'Over 1', symbol: '🚀', color: '#E76F51' },
      ],
      contrast: {
        badExample: '"Fractions can never be bigger than 1."',
        badTag: '❌ The Pizza Box Trap',
        badReason: 'School makes people think fractions only live inside one single pizza box.',
        goodExample: '7/4 on the wheel track = 1 full roll + 3/4 of the next roll (1¾).',
        goodTag: '✅ Easy Ruler Reality',
        goodReason: '7/4 and 1¾ land on the exact same spot on the ground.',
      },
      rulePunch: 'Every fraction is just an exact address on a ruler. Mixed numbers are just rolls past 1.',
    },
    practice: [
      {
        id: 'm2_q1',
        question: 'If a wheel turns 5 quarters of a turn (5/4), where does it land on the ruler?',
        options: [
          { id: 'a', text: 'Before 1.0 (between 0 and 1)', isCorrect: false, explanation: '4/4 is already 1 whole. 5/4 goes past 1!' },
          { id: 'b', text: 'Past 1.0 at exactly 1 and 1/4.', isCorrect: true, explanation: 'Perfect! 4/4 makes 1 whole turn, plus 1 extra quarter turn = 1 ¼.' },
          { id: 'c', text: 'At 5 wholes.', isCorrect: false, explanation: 'It is 5 fourths, not 5 whole meters.' },
        ],
        hint: '4 quarters make one whole dollar. What does 5 quarters make?',
      },
      {
        id: 'm2_q2',
        question: 'Which fraction is greater than 1?',
        options: [
          { id: 'a', text: '3/4', isCorrect: false, explanation: '3 out of 4 is less than 1 whole.' },
          { id: 'b', text: '8/5', isCorrect: true, explanation: 'Great job! The top number (8) is bigger than the bottom (5), so it equals 1 and 3/5!' },
          { id: 'c', text: '1/2', isCorrect: false, explanation: '1/2 is half of 1.' },
        ],
        hint: 'Look for a fraction where the top number is bigger than the bottom number.',
      },
    ],
  },
  {
    id: 'm3_triple_lens',
    track: 'math',
    actNumber: 'Act III',
    title: 'Fractions, Decimals & %',
    subtitle: 'Three ways to write the exact same thing',
    learningOutcome: 'See how fractions (¾), decimals (0.75), and percentages (75%) are identical twins dressed in different clothes.',
    estimatedMinutes: 4,
    corePrinciple: '½, 0.50, and 50% are NOT different numbers. They are just three different languages saying the exact same amount.',
    tags: ['Twins', '¾ = 0.75 = 75%', 'Repeating Decimals', 'Money Intuition'],
    blueprint: {
      headline: 'One Amount, Three Different Names',
      formula: 'Fraction [¾] = Decimal [0.75] = Percentage [75%] (Exact Same Value)',
      nodes: [
        { label: 'Fraction (¾)', role: '3 slices out of 4 total', badge: 'The Slices', symbol: '🍰', color: '#005b32' },
        { label: 'Decimal (0.75)', role: '75 cents out of 1 dollar', badge: 'The Cents', symbol: '🪙', color: '#2563EB' },
        { label: 'Percentage (75%)', role: '75 points out of 100', badge: 'Out of 100', symbol: '💯', color: '#E76F51' },
      ],
      contrast: {
        badExample: '"0.333... is a broken, inaccurate number."',
        badTag: '❌ The Repeating Myth',
        badReason: '0.333... is NOT broken. It is the exact number 1/3.',
        goodExample: '1/3 = 0.333... (Our number system uses 10s, and 10 can\'t divide by 3 evenly).',
        goodTag: '✅ Base-10 Artifact',
        goodReason: 'The repeating 3s are just a limit of our 10-finger counting system!',
      },
      rulePunch: 'Whenever you get stuck on a decimal, think of money: 0.25 is a quarter, 0.50 is fifty cents, 0.75 is 75 cents.',
    },
    practice: [
      {
        id: 'm3_q1',
        question: 'If an item is on sale for 50% off, what fraction of the original price do you pay?',
        options: [
          { id: 'a', text: '1/2', isCorrect: true, explanation: 'Yes! 50% = 50 cents on the dollar = exactly 1/2.' },
          { id: 'b', text: '1/4', isCorrect: false, explanation: '1/4 is 25%, not 50%.' },
          { id: 'c', text: '3/4', isCorrect: false, explanation: '3/4 is 75%.' },
        ],
        hint: 'What is 50 cents out of 1 dollar?',
      },
      {
        id: 'm3_q2',
        question: 'Which of these three is an IMPOSTOR and not equal to the other two?',
        options: [
          { id: 'a', text: 'Fraction: 1/4', isCorrect: false, explanation: '1/4 = 0.25 (25%). This matches!' },
          { id: 'b', text: 'Decimal: 0.25', isCorrect: false, explanation: '0.25 = 25%. This matches!' },
          { id: 'c', text: 'Percentage: 40%', isCorrect: true, explanation: 'Got the fake! 1/4 and 0.25 equal 25%, NOT 40%!' },
        ],
        hint: 'Think of 4 quarters in a dollar ($0.25).',
      },
    ],
  },
  {
    id: 'm4_balance',
    track: 'math',
    actNumber: 'Act IV',
    title: 'The Balance Scale (Algebra)',
    subtitle: 'Finding the mystery number x',
    learningOutcome: 'Solve algebra equations by keeping a seesaw balanced: whatever you take off the left, take off the right.',
    estimatedMinutes: 5,
    corePrinciple: 'An equation is just a balanced seesaw. If you take 3 off the left side, you must take 3 off the right side so it doesn\'t tip over.',
    tags: ['Balance Scale', 'Mystery Box (x)', 'Left = Right', 'Simple Algebra'],
    blueprint: {
      headline: 'Algebra is Just a Seesaw in Balance',
      formula: 'Left Pan [x + 3 weights] ⚖️ Right Pan [7 weights] ⟹ Remove 3 from both ⟹ [x] = [4]',
      nodes: [
        { label: 'Mystery Box (x)', role: 'A box with a secret weight inside', badge: 'Find This', symbol: '📦', color: '#005b32' },
        { label: 'Equals Sign (=)', role: 'The balance pivot in the middle', badge: 'Must Stay Level', symbol: '⚖️', color: '#248b46' },
        { label: 'Equal Move', role: 'Remove or divide equally on both sides', badge: 'Fair Move', symbol: '✂️', color: '#2563EB' },
      ],
      contrast: {
        badExample: '"Move 3 to the other side and flip the sign." (Feels like magic spells)',
        badTag: '❌ Confusing School Rule',
        badReason: 'Kids memorize rules without knowing why, then get confused and make errors.',
        goodExample: 'Just lift 3 weights off both sides! Left has x left over, right has 4.',
        goodTag: '✅ Simple Scale Reality',
        goodReason: 'The seesaw stays level because you took the exact same weight off both pans!',
      },
      rulePunch: 'Whatever you do to one side of the scale, do the exact same thing to the other side. That\'s all algebra is.',
    },
    practice: [
      {
        id: 'm4_q1',
        question: 'If x + 5 = 12 on a balanced scale, how do you find what x weighs?',
        options: [
          { id: 'a', text: 'Add 5 to both sides.', isCorrect: false, explanation: 'Adding 5 would make the left pan x + 10! You want to remove the 5.' },
          { id: 'b', text: 'Take 5 away from both sides of the scale.', isCorrect: true, explanation: 'Spot on! Taking 5 off both sides leaves [x] alone on the left, and 12 - 5 = 7 on the right!' },
          { id: 'c', text: 'Multiply 12 by 5.', isCorrect: false, explanation: 'Multiplying does not isolate x.' },
        ],
        hint: 'What operation undoes + 5?',
      },
      {
        id: 'm4_q2',
        question: 'If 2 mystery boxes [x][x] balance 10 weights (2x = 10), what does one box weigh?',
        options: [
          { id: 'a', text: 'x = 5', isCorrect: true, explanation: 'Awesome! Divide both sides in half: 10 / 2 = 5.' },
          { id: 'b', text: 'x = 20', isCorrect: false, explanation: 'You multiplied instead of dividing in half.' },
          { id: 'c', text: 'x = 8', isCorrect: false, explanation: 'You subtracted 2 instead of dividing.' },
        ],
        hint: 'Cut both pans in half.',
      },
    ],
  },

  // ==================== 💡 LOGIC & THINKING ====================
  {
    id: 'l1_binary',
    track: 'logic',
    actNumber: 'Act I',
    title: 'True or False (Computer Logic)',
    subtitle: 'How computers use 1s and 0s to make decisions',
    learningOutcome: 'Flip physical switches to see how computers think with AND (both must be on) and OR (either can be on).',
    estimatedMinutes: 4,
    corePrinciple: 'A light switch is either ON (1 = True) or OFF (0 = False). Connect two switches in a line for AND; side-by-side for OR.',
    tags: ['True (1) / False (0)', 'AND (Both)', 'OR (Either)', 'Switches'],
    blueprint: {
      headline: 'How Simple Light Switches Create Computer Brains',
      formula: 'AND = Both switches flipped ON | OR = Either switch flipped ON | NOT = Flips it opposite',
      nodes: [
        { label: 'AND Switch', role: 'Light turns on ONLY if BOTH switches are ON', badge: 'Requires Both', symbol: '🔒', color: '#2563EB' },
        { label: 'OR Switch', role: 'Light turns on if Switch A, Switch B, OR BOTH are ON', badge: 'Either One Works', symbol: '🔓', color: '#005b32' },
        { label: 'NOT Switch', role: 'Flips it: Turns ON into OFF, and OFF into ON', badge: 'The Flipper', symbol: '🔄', color: '#7C3AED' },
      ],
      contrast: {
        badExample: '"Do you want soup or salad?" (Usually means you can only pick one).',
        badTag: '⚠️ Everyday English Trap',
        badReason: 'In casual talk, "or" means pick one. In logic, OR means either is fine, or BOTH!',
        goodExample: 'In computer logic, OR means: Soup is fine, salad is fine, OR BOTH is totally fine.',
        goodTag: '✅ Computer Logic OR',
        goodReason: 'Two water pipes side-by-side: if both valves are open, water flows happily.',
      },
      rulePunch: 'Every smartphone, video game, and computer chip on Earth is built from these simple ON/OFF switches.',
    },
    practice: [
      {
        id: 'l1_q1',
        question: 'In an AND circuit, when does the light bulb turn ON?',
        options: [
          { id: 'a', text: 'When only one switch is on.', isCorrect: false, explanation: 'In an AND circuit, having only one switch on leaves the circuit open.' },
          { id: 'b', text: 'ONLY when BOTH Switch A and Switch B are on.', isCorrect: true, explanation: 'Correct! "AND" demands that both conditions are true.' },
          { id: 'c', text: 'When both switches are turned off.', isCorrect: false, explanation: 'If both are off, no power flows.' },
        ],
        hint: 'Think of two security doors in a bank: you need Door A AND Door B unlocked to get in.',
      },
      {
        id: 'l1_q2',
        question: 'What does a NOT gate do to an input of 1 (TRUE)?',
        options: [
          { id: 'a', text: 'It flips it to 0 (FALSE).', isCorrect: true, explanation: 'Yes! NOT is an inverter—it always flips the truth value to its opposite.' },
          { id: 'b', text: 'It doubles it to 2.', isCorrect: false, explanation: 'Logic only has 0 and 1.' },
          { id: 'c', text: 'It keeps it as 1.', isCorrect: false, explanation: 'That would be a pass-through, not a NOT gate.' },
        ],
        hint: 'NOT always flips to the opposite.',
      },
    ],
  },
  {
    id: 'l2_cause_effect',
    track: 'logic',
    actNumber: 'Act II',
    title: 'If This, Then That',
    subtitle: 'Don\'t flip the arrow backwards!',
    learningOutcome: 'Test rain vs sprinklers to avoid the #1 thinking mistake people make in arguments.',
    estimatedMinutes: 5,
    corePrinciple: 'If it rains, the grass gets wet. But if the grass is wet, that does NOT mean it rained! The garden sprinkler could have done it.',
    tags: ['If / Then', 'Cause and Effect', 'Don\'t Flip Backwards', 'Spot Bad Arguments'],
    blueprint: {
      headline: 'The One-Way Street of Cause and Effect',
      formula: 'Cause [Rain 🌧️] ──(Makes it happen ➡️)──► Result [Wet Grass 🌱] | Flipping it backwards is a TRAP 🚫',
      nodes: [
        { label: 'The Cause: Rain (🌧️)', role: 'Rain will definitely soak the grass', badge: 'Guaranteed Cause', symbol: '🌧️', color: '#2563EB' },
        { label: 'One-Way Arrow (➡️)', role: 'The rule only goes forward!', badge: 'One-Way Only', symbol: '➡️', color: '#7C3AED' },
        { label: 'The Result: Wet Grass (🌱)', role: 'The grass is wet (from rain OR sprinklers)', badge: 'The Result', symbol: '🌱', color: '#005b32' },
      ],
      contrast: {
        badExample: '"The grass is wet, so it definitely rained!"',
        badTag: '❌ The Silly Mistake (Flipping It Backwards)',
        badReason: 'The garden sprinkler was running! Wet grass does not prove rain.',
        goodExample: '"The grass is completely dry, so it definitely did NOT rain!"',
        goodTag: '✅ Smart Thinking',
        goodReason: 'If it had rained, the grass would be wet. Since it\'s dry, rain was impossible!',
      },
      rulePunch: 'Rain guarantees wet grass. But wet grass does NOT prove it rained. Never flip an If/Then rule backwards.',
    },
    practice: [
      {
        id: 'l2_q1',
        question: 'Rule: "If it rains, the sidewalk gets wet." You look outside and the sidewalk is bone dry. What can you 100% conclude?',
        options: [
          { id: 'a', text: 'It definitely did NOT rain.', isCorrect: true, explanation: 'Smart logic! If it had rained, the sidewalk would have to be wet. Since it is dry, rain was impossible.' },
          { id: 'b', text: 'It might have rained heavily.', isCorrect: false, explanation: 'If it had rained heavily, the sidewalk would be soaked!' },
          { id: 'c', text: 'Someone turned on a garden hose.', isCorrect: false, explanation: 'A hose would make it wet, but it is dry.' },
        ],
        hint: 'If the result didn\'t happen, could the cause have happened?',
      },
      {
        id: 'l2_q2',
        question: 'Why is it a mistake to say "The street is wet, therefore it rained"?',
        options: [
          { id: 'a', text: 'Streets can never get wet.', isCorrect: false, explanation: 'Streets get wet all the time.' },
          { id: 'b', text: 'Other things could have made it wet (a street sweeper, fire hydrant, or garden hose).', isCorrect: true, explanation: 'Exactly! The rule only flows forward (Rain -> Wet), you cannot flip it backwards!' },
          { id: 'c', text: 'Rain only falls on grass, not streets.', isCorrect: false, explanation: 'Rain falls everywhere.' },
        ],
        hint: 'Think of other possible reasons the street could be wet.',
      },
    ],
  },
];

// ==================== 🏆 KHAN ACADEMY UNIT MASTERY TESTS ====================
import type { UnitTestConfig, DisciplineTrack } from '../types';

export const UNIT_TESTS: Record<DisciplineTrack, UnitTestConfig> = {
  grammar: {
    unitId: 'grammar',
    unitNumber: 'Unit 1',
    unitTitle: 'Words & Sentences path',
    challenges: [
      {
        id: 'u1_t1',
        question: 'Identify the sentence with both a proper Doer (Subject) and an Action (Verb):',
        options: [
          { id: 'a', text: 'Running quietly beneath the midnight sky.', isCorrect: false, explanation: 'Missing a Doer! Who is running?' },
          { id: 'b', text: 'The lightning illuminated the city.', isCorrect: true, explanation: 'Spot on! "The lightning" is the Doer, "illuminated" is the Action, and "the city" is the Target.' },
          { id: 'c', text: 'Because the clock struck midnight.', isCorrect: false, explanation: 'A subordinating fragment—leaves the main clause incomplete.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Check the Two Pillars', content: 'Every complete sentence requires someone doing something: a Subject and a Verb.' },
          { stepNumber: 2, title: 'Spot the Missing Part', content: 'Option A has an action with no doer. Option C starts with "Because" and never completes the thought.' },
          { stepNumber: 3, title: 'Confirm the Connection', content: '"The lightning" (Doer) + "illuminated" (Action) makes a full, self-contained thought.' },
        ],
      },
      {
        id: 'u1_t2',
        question: 'In the sentence "The fierce tiger prowled the jungle", what role does "fierce" play?',
        options: [
          { id: 'a', text: 'Verb (Action word)', isCorrect: false, explanation: '"Prowled" is the verb.' },
          { id: 'b', text: 'Adjective (Describer)', isCorrect: true, explanation: 'Correct! "Fierce" describes what kind of tiger.' },
          { id: 'c', text: 'Noun (Person, place, or thing)', isCorrect: false, explanation: '"Tiger" is the noun.' },
        ],
        hints: [
          { stepNumber: 1, title: 'What question does it answer?', content: 'Does "fierce" tell us who, what is happening, or what kind?' },
          { stepNumber: 2, title: 'Spot the Describer', content: 'Adjectives paint colors and characteristics onto nouns.' },
        ],
      },
      {
        id: 'u1_t3',
        question: 'Which sentence correctly travels to the PAST without mixing up tenses?',
        options: [
          { id: 'a', text: 'Yesterday, Maya will write three letters.', isCorrect: false, explanation: '"Yesterday" cannot pair with future "will write".' },
          { id: 'b', text: 'Yesterday, Maya wrote three letters.', isCorrect: true, explanation: 'Spot on! "Yesterday" pairs perfectly with past tense "wrote".' },
          { id: 'c', text: 'Yesterday, Maya writes three letters.', isCorrect: false, explanation: '"Writes" is present tense, which clashes with yesterday.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Match the Time Machine', content: 'If the event happened yesterday, the verb must wear its past-tense coat.' },
          { stepNumber: 2, title: 'Irregular Verb Form', content: 'The past tense of "write" is "wrote".' },
        ],
      },
      {
        id: 'u1_t4',
        question: 'Which sentence correctly uses punctuation to prevent two independent sentences from crashing?',
        options: [
          { id: 'a', text: 'The sun set over the horizon the stars came out.', isCorrect: false, explanation: 'Run-on sentence crash! It needs a period or semicolon.' },
          { id: 'b', text: 'The sun set over the horizon, the stars came out.', isCorrect: false, explanation: 'Comma splice! A comma alone is not strong enough to join two complete sentences.' },
          { id: 'c', text: 'The sun set over the horizon. The stars came out.', isCorrect: true, explanation: 'Perfect! A period gives a full stop between two independent thoughts.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Red Light vs Yellow Light', content: 'A comma is only a yellow yield sign. To separate two full thoughts, you need a red light (period).' },
          { stepNumber: 2, title: 'Identify the thoughts', content: 'Thought 1: "The sun set." Thought 2: "The stars came out." Both can stand completely alone.' },
        ],
      },
    ],
  },

  math: {
    unitId: 'math',
    unitNumber: 'Unit 2',
    unitTitle: 'Numbers & Math path',
    challenges: [
      {
        id: 'u2_t1',
        question: 'If you have a cake cut into 4 equal slices and you eat 3 of them, what fraction remains on the table?',
        options: [
          { id: 'a', text: '3/4', isCorrect: false, explanation: '3/4 is what you ate, not what remains!' },
          { id: 'b', text: '1/4', isCorrect: true, explanation: 'Spot on! 4/4 total - 3/4 eaten = 1/4 left.' },
          { id: 'c', text: '1/3', isCorrect: false, explanation: 'The denominator was 4, so each slice is fourths.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Find the Total Slices', content: 'The whole cake was split into 4 equal pieces (the denominator is 4).' },
          { stepNumber: 2, title: 'Subtract the Eaten Parts', content: '4 total pieces minus 3 eaten pieces leaves how many pieces?' },
        ],
      },
      {
        id: 'u2_t2',
        question: 'Where does the fraction 3/2 land on a standard number line?',
        options: [
          { id: 'a', text: 'Between 0 and 1', isCorrect: false, explanation: '3/2 is greater than 1 because the numerator (3) is larger than the denominator (2).' },
          { id: 'b', text: 'Exactly halfway between 1 and 2 (at 1.5)', isCorrect: true, explanation: 'Bingo! 3 halves = 1 whole and 1 half (1.5).' },
          { id: 'c', text: 'Between 2 and 3', isCorrect: false, explanation: '3/2 is only 1.5, which is before 2.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Convert to Mixed Number', content: 'How many times does 2 go into 3? It goes in 1 whole time with 1 left over (1 1/2).' },
          { stepNumber: 2, title: 'Spot the Mark', content: '1 1/2 is halfway between 1 and 2.' },
        ],
      },
      {
        id: 'u2_t3',
        question: 'What is 3/4 expressed as a percentage and decimal?',
        options: [
          { id: 'a', text: '0.34 and 34%', isCorrect: false, explanation: 'Common mistake! 3/4 is 75%, not 34%.' },
          { id: 'b', text: '0.75 and 75%', isCorrect: true, explanation: 'Exactly right! 3 quarters = 75 cents out of 100.' },
          { id: 'c', text: '0.25 and 25%', isCorrect: false, explanation: '25% is 1/4.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Think of 4 Quarters in a Dollar', content: '1 quarter is 25 cents. 2 quarters is 50 cents. How much are 3 quarters?' },
          { stepNumber: 2, title: 'Divide 3 by 4', content: '3 ÷ 4 = 0.75, which translates to 75 out of 100 (75%).' },
        ],
      },
      {
        id: 'u2_t4',
        question: 'On a balanced seesaw scale: Left side has [Box X + 4 kg]. Right side has [10 kg]. What must Box X weigh to keep the scale level?',
        options: [
          { id: 'a', text: '14 kg', isCorrect: false, explanation: 'If X was 14, the left side would be 14 + 4 = 18 kg, tipping the scale down!' },
          { id: 'b', text: '6 kg', isCorrect: true, explanation: 'Spot on! Subtract 4 kg from both sides: X = 10 - 4 = 6 kg.' },
          { id: 'c', text: '4 kg', isCorrect: false, explanation: '4 + 4 = 8, which is less than 10.' },
        ],
        hints: [
          { stepNumber: 1, title: 'The Golden Rule of the Scale', content: 'Whatever you remove from one side, you must remove from the other.' },
          { stepNumber: 2, title: 'Take away 4 kg', content: 'Remove 4 kg from the left (leaving just X). Remove 4 kg from the right (10 - 4 = 6).' },
        ],
      },
    ],
  },

  logic: {
    unitId: 'logic',
    unitNumber: 'Unit 3',
    unitTitle: 'Logic & Thinking path',
    challenges: [
      {
        id: 'u3_t1',
        question: 'In an AND gate (both switches in a single line), when will the bulb illuminate?',
        options: [
          { id: 'a', text: 'When Switch A is ON and Switch B is OFF', isCorrect: false, explanation: 'If switch B is open, the electric flow is broken!' },
          { id: 'b', text: 'Only when BOTH Switch A AND Switch B are ON', isCorrect: true, explanation: 'Correct! Both switches must close the circuit for electricity to flow.' },
          { id: 'c', text: 'When neither switch is on', isCorrect: false, explanation: 'No current can flow without closed switches.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Picture the Bridge', content: 'In an AND gate, there are two drawbridges in a row. Both must be down for the train to cross.' },
        ],
      },
      {
        id: 'u3_t2',
        question: 'In an OR gate (two parallel pathways), how many switches must be ON to light the bulb?',
        options: [
          { id: 'a', text: 'At least ONE switch (either A, or B, or both)', isCorrect: true, explanation: 'Exactly right! Electricity has two alternate roads, so either one is enough.' },
          { id: 'b', text: 'Only both simultaneously', isCorrect: false, explanation: 'That is an AND gate.' },
          { id: 'c', text: 'Exactly zero switches', isCorrect: false, explanation: 'A switch must close a path.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Two Parallel Roads', content: 'If Road A is open, you can take it. If Road B is open, you can take it. You only need one open path.' },
        ],
      },
      {
        id: 'u3_t3',
        question: 'Rule: "If an animal is a whale, it lives in water." An animal is found living in water. Can you conclude it is 100% definitely a whale?',
        options: [
          { id: 'a', text: 'Yes, because all water creatures are whales.', isCorrect: false, explanation: 'Fish, sharks, dolphins, and turtles also live in water!' },
          { id: 'b', text: 'No! It could be a shark, fish, octopus, or crab.', isCorrect: true, explanation: 'Spot on! The rule goes Whale -> Water. You cannot flip it backwards!' },
          { id: 'c', text: 'Yes, that is the definition of the rule.', isCorrect: false, explanation: 'Flipping an If/Then arrow backwards is the classic arrow trap.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Beware the Arrow Trap', content: 'Whale -> Water does NOT mean Water -> Whale.' },
          { stepNumber: 2, title: 'Look for counter-examples', content: 'Are there other creatures that live in water? If yes, water alone does not prove it is a whale.' },
        ],
      },
      {
        id: 'u3_t4',
        question: 'Rule: "If a battery is dead, the flashlight will not turn on." The flashlight DOES turn on. What can you conclude with 100% certainty?',
        options: [
          { id: 'a', text: 'The battery is NOT dead.', isCorrect: true, explanation: 'Perfect deduction! If the battery were dead, the light could not turn on. Since it is on, the battery is alive!' },
          { id: 'b', text: 'The bulb is broken.', isCorrect: false, explanation: 'The light turned on, so the bulb is working!' },
          { id: 'c', text: 'Nothing can be known.', isCorrect: false, explanation: 'We know for sure the battery has power.' },
        ],
        hints: [
          { stepNumber: 1, title: 'Check the Result', content: 'The rule says: Dead Battery -> No Light.' },
          { stepNumber: 2, title: 'If the result failed', content: 'Since we HAVE light, the cause (dead battery) could NOT have occurred!' },
        ],
      },
    ],
  },
};
