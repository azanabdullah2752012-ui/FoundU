import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';

export type ConceptId = 'fractions' | 'grammar' | 'logic';

interface ConceptRoomProps {
  concept: ConceptId;
  isComplete: boolean;
  onBack: () => void;
  onComplete: () => void;
}

const META: Record<ConceptId, { number: string; label: string; title: string; question: string; subtitle: string }> = {
  fractions: {
    number: '01',
    label: 'Fractions',
    title: 'Why is ¾ bigger than ⅔?',
    question: 'Put both fractions on the same whole. Then change them and see what your eye notices.',
    subtitle: 'A fraction is not two numbers arguing. It is a piece of one whole.',
  },
  grammar: {
    number: '02',
    label: 'Grammar',
    title: 'What makes a sentence complete?',
    question: 'Turn a loose fragment into a thought someone can understand.',
    subtitle: 'A complete sentence tells us who or what, and what happened.',
  },
  logic: {
    number: '03',
    label: 'Cause & effect',
    title: 'How does one thing lead to another?',
    question: 'Turn the cause on and watch the effect follow.',
    subtitle: 'Logic is a chain: when this happens, what should happen next?',
  },
};

const FractionBar: React.FC<{ numerator: number; denominator: number; color: string }> = ({ numerator, denominator, color }) => (
  <div className="flex h-16 w-full gap-1" aria-label={`${numerator} out of ${denominator} parts`}>
    {Array.from({ length: denominator }, (_, index) => (
      <div key={index} className={`flex-1 border border-[#D6CCBC] transition-colors ${index < numerator ? color : 'bg-white'}`} />
    ))}
  </div>
);

export const ConceptRoom: React.FC<ConceptRoomProps> = ({ concept, isComplete, onBack, onComplete }) => {
  const meta = META[concept];
  const [aNumerator, setANumerator] = useState(3);
  const [aDenominator, setADenominator] = useState(4);
  const [bNumerator, setBNumerator] = useState(2);
  const [bDenominator, setBDenominator] = useState(3);
  const [fractionMode, setFractionMode] = useState<'compare' | 'equivalent' | 'number-line' | 'decimals' | 'percentages' | 'ratios' | 'place-value' | 'operations' | 'proportions' | 'negatives' | 'algebra'>('compare');
  const [equivalentDenominator, setEquivalentDenominator] = useState(4);
  const [numberLineValue, setNumberLineValue] = useState(0.75);
  const [decimalValue, setDecimalValue] = useState(0.6);
  const [percentValue, setPercentValue] = useState(50);
  const [ratioValue, setRatioValue] = useState(2);
  const [placeValue, setPlaceValue] = useState<'ones' | 'tens' | 'hundreds' | 'thousands'>('hundreds');
  const [operationValue, setOperationValue] = useState(3);
  const [proportionValue, setProportionValue] = useState(2);
  const [negativeValue, setNegativeValue] = useState(-2);
  const [algebraValue, setAlgebraValue] = useState(4);
  const [grammarMode, setGrammarMode] = useState<'sentence' | 'parts' | 'word-types' | 'punctuation' | 'questions' | 'reading' | 'spelling' | 'paragraphs' | 'editing'>('sentence');
  const [grammarSubject, setGrammarSubject] = useState(true);
  const [grammarVerb, setGrammarVerb] = useState(true);
  const [punctuation, setPunctuation] = useState('.');
  const [adjectiveOn, setAdjectiveOn] = useState(false);
  const [questionOn, setQuestionOn] = useState(false);
  const [readingAnswer, setReadingAnswer] = useState<'shade' | 'rain' | null>(null);
  const [spellingChoice, setSpellingChoice] = useState<'hoping' | 'hopping' | null>(null);
  const [paragraphStep, setParagraphStep] = useState(1);
  const [editingFixed, setEditingFixed] = useState(false);
  const [sentenceComplete, setSentenceComplete] = useState(true);
  const [logicMode, setLogicMode] = useState<'cause' | 'rule' | 'sequence' | 'evidence' | 'patterns' | 'decompose'>('cause');
  const [logicOn, setLogicOn] = useState(true);
  const [ruleOn, setRuleOn] = useState(true);
  const [sequenceStep, setSequenceStep] = useState(2);
  const [evidenceChoice, setEvidenceChoice] = useState<'strong' | 'weak' | null>(null);
  const [patternStep, setPatternStep] = useState(2);
  const [decomposeStep, setDecomposeStep] = useState(1);
  const [answer, setAnswer] = useState<'correct' | 'wrong' | null>(null);
  const [mainPassed, setMainPassed] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<number, 'correct' | 'wrong'>>({});

  const fractionA = aNumerator / aDenominator;
  const fractionB = bNumerator / bDenominator;
  const comparison = fractionA > fractionB ? '>' : fractionA < fractionB ? '<' : '=';
  const fractionAnswer = answer === 'correct' || answer === 'wrong' ? answer : null;
  const sentenceStatus = sentenceComplete ? 'Complete thought' : 'Fragment — something is missing';
  const logicStatus = logicOn ? 'The ground is wet' : 'The ground is dry';
  const fractionHint = useMemo(() => {
    if (comparison === '>') return `${aNumerator}/${aDenominator} covers more of the whole.`;
    if (comparison === '<') return `${bNumerator}/${bDenominator} covers more of the whole.`;
    return 'They cover the same amount of the whole.';
  }, [aNumerator, aDenominator, bNumerator, bDenominator, comparison]);

  const reset = () => {
    setANumerator(3); setADenominator(4); setBNumerator(2); setBDenominator(3);
    setFractionMode('compare'); setEquivalentDenominator(4); setNumberLineValue(0.75); setDecimalValue(0.6); setPercentValue(50); setRatioValue(2); setPlaceValue('hundreds'); setOperationValue(3); setProportionValue(2); setNegativeValue(-2); setAlgebraValue(4);
    setGrammarMode('sentence'); setGrammarSubject(true); setGrammarVerb(true); setPunctuation('.'); setAdjectiveOn(false); setQuestionOn(false); setReadingAnswer(null); setSpellingChoice(null); setParagraphStep(1); setEditingFixed(false);
    setLogicMode('cause'); setLogicOn(true); setRuleOn(true); setSequenceStep(2); setEvidenceChoice(null); setPatternStep(2); setDecomposeStep(1);
    setSentenceComplete(true); setAnswer(null); setMainPassed(false); setHintVisible(false); setAttempts(0); setPracticeAnswers({});
  };

  const proofQuestion = concept === 'fractions'
    ? fractionMode === 'compare' ? 'Which sign is correct for ¾ and ⅔?' : fractionMode === 'equivalent' ? 'Is 1/2 equal to 2/4?' : fractionMode === 'number-line' ? 'Where is ¾ on the number line?' : fractionMode === 'decimals' ? 'Which decimal equals 3/5?' : fractionMode === 'percentages' ? 'What is 50% as a fraction?' : fractionMode === 'ratios' ? 'If the ratio is 2:3, how many blue pieces are there for 2 red pieces?' : fractionMode === 'place-value' ? 'In 3,405, what is the value of the 3?' : fractionMode === 'operations' ? 'What is 3 + 2?' : fractionMode === 'proportions' ? 'If 2 apples feed 3 people, how many apples feed 6 people?' : fractionMode === 'negatives' ? 'Which number is smaller: -2 or 1?' : 'If x + 3 = 7, what is x?' 
    : concept === 'grammar' ? grammarMode === 'sentence' ? 'Is “The dog runs” a complete sentence?' : grammarMode === 'parts' ? 'Does a sentence need an action?' : grammarMode === 'word-types' ? 'What does an adjective describe?' : grammarMode === 'punctuation' ? 'Which mark asks a question?' : grammarMode === 'questions' ? 'Which sentence is asking something?' : grammarMode === 'reading' ? 'Why did Maya carry an umbrella?' : grammarMode === 'spelling' ? 'Which spelling is correct?' : grammarMode === 'paragraphs' ? 'What should come after the opening sentence?' : 'Which sentence is edited correctly?'
    : logicMode === 'cause' ? 'If it rains, should we expect wet ground?' : logicMode === 'rule' ? 'If the light is red, should the car stop?' : logicMode === 'sequence' ? 'What comes after “plant the seed”?' : logicMode === 'evidence' ? 'Which evidence supports the claim?' : logicMode === 'patterns' ? 'What comes next: 2, 4, 6, …?' : 'What is the first step in solving a large problem?' ;
  const proofOptions = concept === 'fractions' ? fractionMode === 'compare' ? ['<', '=', '>'] : fractionMode === 'equivalent' ? ['Yes', 'No'] : fractionMode === 'number-line' ? ['1/4', '1/2', '3/4'] : fractionMode === 'decimals' ? ['0.3', '0.6', '0.8'] : fractionMode === 'percentages' ? ['1/4', '1/2', '3/4'] : fractionMode === 'ratios' ? ['2', '3', '5'] : fractionMode === 'place-value' ? ['3', '300', '3,000'] : fractionMode === 'operations' ? ['5', '6', '1'] : fractionMode === 'proportions' ? ['4', '6', '12'] : fractionMode === 'negatives' ? ['-2', '1', '0'] : ['3', '4', '7'] : concept === 'grammar' ? grammarMode === 'punctuation' ? ['.', '?', '!'] : grammarMode === 'word-types' ? ['A person', 'A describing word', 'An action'] : grammarMode === 'questions' ? ['The dog runs.', 'Does the dog run?', 'The dog runs!'] : grammarMode === 'reading' ? ['Because rain was coming', 'Because it was sunny', 'Because she was cold'] : grammarMode === 'spelling' ? ['hoping', 'hopping'] : grammarMode === 'paragraphs' ? ['She watered it.', 'The seed became a tree.', 'She bought a pot.'] : ['The dog runs.', 'The dog run.', 'The dogs runs.'] : logicMode === 'sequence' ? ['Water the seed', 'Eat the seed', 'Paint the seed'] : logicMode === 'evidence' ? ['A thermometer reads 39°C', 'Someone says it feels hot', 'A red shirt is nearby'] : logicMode === 'patterns' ? ['7', '8', '10'] : logicMode === 'decompose' ? ['Name the goal', 'Guess randomly', 'Skip the problem'] : ['Yes', 'No'];
  const correctProofAnswer = concept === 'fractions' ? fractionMode === 'compare' ? '>' : fractionMode === 'equivalent' ? 'Yes' : fractionMode === 'number-line' ? '3/4' : fractionMode === 'decimals' ? '0.6' : fractionMode === 'percentages' ? '1/2' : fractionMode === 'ratios' ? '3' : fractionMode === 'place-value' ? '3,000' : fractionMode === 'operations' ? '5' : fractionMode === 'proportions' ? '4' : fractionMode === 'negatives' ? '-2' : '4' : concept === 'grammar' ? grammarMode === 'punctuation' ? '?' : grammarMode === 'word-types' ? 'A describing word' : grammarMode === 'questions' ? 'Does the dog run?' : grammarMode === 'reading' ? 'Because rain was coming' : grammarMode === 'spelling' ? 'hoping' : grammarMode === 'paragraphs' ? 'She watered it.' : 'The dog runs.' : logicMode === 'sequence' ? 'Water the seed' : logicMode === 'evidence' ? 'A thermometer reads 39°C' : logicMode === 'patterns' ? '8' : logicMode === 'decompose' ? 'Name the goal' : 'Yes';
  const mathLesson = {
    compare: { title: 'The whole must stay the same', rule: 'A fraction names how many equal pieces you have out of how many make the whole.', example: '¾ means 3 of 4 equal pieces. Compare the filled bars—not just the top numbers.' },
    equivalent: { title: 'Different numbers can name the same amount', rule: 'Multiply the top and bottom by the same number and the value does not change.', example: '1/2 becomes 2/4 because the same half is cut into twice as many pieces.' },
    'number-line': { title: 'A fraction is a location', rule: 'The denominator tells how many equal spaces between 0 and 1. The numerator tells how far to move.', example: '¾ is the third mark when the whole is split into four equal spaces.' },
    decimals: { title: 'Decimals show tenths', rule: 'The first digit after the point counts tenths of one whole.', example: '0.6 means 6 tenths, which is the same amount as 6/10 and 60%.' },
    percentages: { title: 'Percent means out of one hundred', rule: 'The percent sign tells you the denominator is 100.', example: '50% means 50/100, which simplifies to 1/2.' },
    ratios: { title: 'Ratios compare groups', rule: 'A ratio keeps a relationship between amounts. Both sides can grow while the relationship stays the same.', example: '2:3 means every 2 red pieces match 3 blue pieces.' },
    'place-value': { title: 'A digit’s position gives it value', rule: 'Moving one place left makes a digit ten times larger.', example: 'The 3 in 3,405 means 3 hundreds, not just 3.' },
    operations: { title: 'Operations change quantities', rule: 'Addition joins amounts; subtraction finds the difference between them.', example: '3 + 2 means start with 3 and move 2 more.' },
    proportions: { title: 'Proportions keep relationships equal', rule: 'If one quantity doubles, the matching quantity must double too.', example: '2 apples for 3 people becomes 4 apples for 6 people.' },
    negatives: { title: 'Negative numbers are below zero', rule: 'On a number line, moving left makes a number smaller and moving right makes it larger.', example: '-2 is two steps left of zero.' },
    algebra: { title: 'An equation is a balanced relationship', rule: 'Whatever value makes one side equal the other is the unknown.', example: 'If x + 3 = 7, then x must be 4.' },
  }[fractionMode];
  const proofHint = concept === 'fractions'
    ? fractionMode === 'compare' ? 'Look at how much of the same-sized whole each bar covers.' : fractionMode === 'equivalent' ? 'The bars are the same length. Count how many pieces are shaded.' : fractionMode === 'number-line' ? 'Count equal spaces from zero.' : fractionMode === 'decimals' ? 'The first digit after the point counts tenths.' : fractionMode === 'percentages' ? 'Percent uses 100 as the denominator.' : fractionMode === 'ratios' ? 'Keep the relationship 2 red to 3 blue.' : fractionMode === 'place-value' ? 'The 3 is in the thousands place.' : fractionMode === 'operations' ? 'Join the 3 and 2 groups.' : fractionMode === 'proportions' ? 'Double both quantities to keep the relationship.' : fractionMode === 'negatives' ? 'Numbers farther left are smaller.' : 'Subtract 3 from both sides.'
    : concept === 'grammar' ? grammarMode === 'word-types' ? 'Ask: does the word name, act, or describe?' : grammarMode === 'questions' ? 'Look for the helper word and the question mark.' : grammarMode === 'reading' ? 'Look back at the sentence for the reason Maya carried it.' : grammarMode === 'spelling' ? 'Listen to the vowel sound in hop and hope.' : grammarMode === 'paragraphs' ? 'The next sentence should support the opening idea.' : grammarMode === 'editing' ? 'Match the verb to one dog or many dogs.' : 'Find who/what the sentence is about and what it does.'
    : logicMode === 'sequence' ? 'The next step should help the seed grow.' : logicMode === 'evidence' ? 'Strong evidence can be checked or measured.' : logicMode === 'patterns' ? 'The numbers increase by 2 each time.' : logicMode === 'decompose' ? 'Start by naming exactly what you are trying to solve.' : 'Ask whether the result follows from the condition.';
  const proofExplanation = concept === 'fractions'
    ? fractionMode === 'compare' ? '¾ covers more of the same whole than ⅔, so the sign is greater than.' : fractionMode === 'equivalent' ? 'Both bars show one half. Changing the number of equal pieces does not change the amount.' : fractionMode === 'number-line' ? '¾ is three of four equal steps from zero.' : fractionMode === 'decimals' ? 'Six tenths is written 0.6, so it matches 3/5.' : fractionMode === 'percentages' ? '50 out of 100 simplifies to one half.' : fractionMode === 'ratios' ? 'A 2:3 ratio means 3 blue pieces for every 2 red pieces.' : fractionMode === 'place-value' ? 'The 3 is in the thousands place, so its value is 3,000.' : fractionMode === 'operations' ? 'Adding 3 and 2 joins the groups to make 5.' : fractionMode === 'proportions' ? 'Doubling 2 apples requires doubling 3 people to 6, so 4 apples matches.' : fractionMode === 'negatives' ? '-2 is farther left than 1, so it is smaller.' : 'Subtracting 3 from both sides gives x = 4.'
    : concept === 'grammar' ? grammarMode === 'word-types' ? 'An adjective describes a noun. “Sleepy” tells us more about the dog.' : grammarMode === 'questions' ? '“Does the dog run?” asks for information and ends with a question mark.' : grammarMode === 'reading' ? 'The text says rain was coming, so that is evidence-based reading.' : grammarMode === 'spelling' ? 'Hop becomes hopping because the short vowel stays short; hope becomes hoping because the silent e drops.' : grammarMode === 'paragraphs' ? 'A supporting sentence should explain or develop the main idea.' : grammarMode === 'editing' ? 'Dog is singular, so its verb needs -s: runs.' : 'A clear sentence needs a subject and an action.'
    : logicMode === 'sequence' ? 'Watering is the next useful step after planting a seed.' : logicMode === 'evidence' ? 'A thermometer gives measurable evidence; a feeling is weaker evidence.' : logicMode === 'patterns' ? 'The pattern adds 2: 2, 4, 6, 8.' : logicMode === 'decompose' ? 'Naming the goal turns a large problem into a first clear step.' : 'The conclusion must be caused by, or follow from, the condition.';

  const logicLesson = {
    cause: { title: 'Causes explain effects', rule: 'A cause is what makes something happen; an effect is what happens because of it.', example: 'Rain is a cause. Wet ground is the effect.' },
    rule: { title: 'If/then rules make predictions', rule: 'A condition leads to a result when the rule applies.', example: 'If the light is red, then the car should stop.' },
    sequence: { title: 'Order can change the result', rule: 'A sequence is a set of steps that happen in a meaningful order.', example: 'Plant, water, then grow—not grow, plant, water.' },
    evidence: { title: 'Claims need evidence', rule: 'Evidence should be relevant and as checkable as possible.', example: 'A thermometer reading is stronger evidence of temperature than a guess.' },
    patterns: { title: 'Patterns help us predict', rule: 'Find what changes between each step, then apply the same change again.', example: '2, 4, 6 increases by 2, so the next number is 8.' },
    decompose: { title: 'Big problems become manageable parts', rule: 'Name the goal, list what you know, then choose one next step.', example: 'Before solving a word problem, identify what it is asking for.' },
  }[logicMode];

  const practiceSet = concept === 'fractions'
    ? [{ question: 'Which is larger: 2/3 or 3/5?', options: ['2/3', '3/5'], correct: '2/3' }, { question: 'Which fraction is equal to 1/2?', options: ['2/4', '2/5'], correct: '2/4' }, { question: '50% is the same as…', options: ['1/2', '1/5'], correct: '1/2' }]
    : concept === 'grammar'
      ? [{ question: 'Which word is the verb in “Birds fly”?', options: ['Birds', 'fly'], correct: 'fly' }, { question: 'Which word describes in “a bright star”?', options: ['bright', 'star'], correct: 'bright' }, { question: 'Which is a question?', options: ['You came.', 'Did you come?'], correct: 'Did you come?' }]
      : [{ question: 'If ice gets warm, what happens?', options: ['It melts', 'It grows'], correct: 'It melts' }, { question: 'What comes after planting a seed?', options: ['Water it', 'Harvest it'], correct: 'Water it' }, { question: 'If the light is red, what should a car do?', options: ['Stop', 'Speed up'], correct: 'Stop' }];

  const practiceComplete = practiceSet.every((_, index) => practiceAnswers[index] === 'correct');
  const practiceCorrectCount = practiceSet.filter((_, index) => practiceAnswers[index] === 'correct').length;
  const handlePracticeAnswer = (index: number, correct: boolean) => {
    const nextAnswers = { ...practiceAnswers, [index]: correct ? 'correct' as const : 'wrong' as const };
    setPracticeAnswers(nextAnswers);
    if (mainPassed && practiceSet.every((_, practiceIndex) => nextAnswers[practiceIndex] === 'correct')) onComplete();
  };

  const grammarLesson = {
    sentence: { title: 'A sentence is a complete thought', rule: 'A clear sentence tells us who or what, and what they do or are.', example: '“The dog runs” works because it has a subject and an action.' },
    parts: { title: 'Parts give a sentence its structure', rule: 'The subject is the actor. The verb is the action or state.', example: 'In “The dog runs,” dog is the subject and runs is the verb.' },
    'word-types': { title: 'Words have different jobs', rule: 'A noun names, a verb acts, and an adjective describes.', example: 'In “The sleepy dog runs,” sleepy describes the dog.' },
    punctuation: { title: 'Punctuation gives a sentence a job', rule: 'A full stop states, a question mark asks, and an exclamation mark shows feeling.', example: '“Does the dog run?” needs a question mark because it asks.' },
    questions: { title: 'Questions ask for information', rule: 'A question usually changes the word order and ends with a question mark.', example: '“Does the dog run?” asks for an answer; “The dog runs.” gives information.' },
    reading: { title: 'Reading means finding evidence', rule: 'A strong answer comes from what the text says, not a guess.', example: 'If Maya carries an umbrella because rain is coming, the text gives you the reason.' },
    spelling: { title: 'Spelling follows patterns', rule: 'When a short vowel word ends in one consonant, doubling the consonant can keep the vowel short.', example: 'hop becomes hopping; hope becomes hoping.' },
    paragraphs: { title: 'Paragraphs organize an idea', rule: 'A paragraph starts with a main idea, adds supporting details, then closes or moves on.', example: 'Introduce the seed, explain what you did, then describe what happened.' },
    editing: { title: 'Editing makes meaning clear', rule: 'Check the subject and verb together so they agree in number.', example: 'The dog runs is correct; The dog run needs editing.' },
  }[grammarMode];

  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="mb-8 flex items-center justify-between border-b border-[#D6CCBC] pb-5">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 text-sm font-bold text-[#5B5149] hover:text-[#294638]"><ArrowLeft className="h-4 w-4" /> What do you want to make easier?</button>
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#857A6C]"><span>{meta.number} / {meta.label}</span>{isComplete && <span className="inline-flex items-center gap-1 text-[#4C5BEA]"><Check className="h-3.5 w-3.5" /> Done</span>}</div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(280px,0.65fr)_minmax(680px,1.35fr)] lg:gap-16 xl:gap-24">
        <aside className="lg:pt-8">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4C5BEA]">Concept room</span>
          <h1 className="display-type mt-4 text-5xl leading-[0.94] text-[#211B18] sm:text-6xl">{meta.title}</h1>
          <p className="mt-6 text-base leading-relaxed text-[#5B5149]">{meta.question}</p>
          <div className="mt-8 border-l-2 border-[#4C5BEA] pl-4"><p className="text-sm font-semibold leading-relaxed text-[#294638]">{meta.subtitle}</p></div>
          <button type="button" onClick={reset} className="mt-8 inline-flex items-center gap-2 text-xs font-bold text-[#857A6C] hover:text-[#294638]"><RotateCcw className="h-3.5 w-3.5" /> Reset experiment</button>
        </aside>

        <section>
          <div className="border border-[#D6CCBC] bg-white shadow-[0_20px_70px_rgba(15,36,23,0.09)]">
            <div className="border-b border-[#D6CCBC] px-5 py-4 sm:px-8"><span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4C5BEA]">Change it</span><p className="mt-1 text-sm text-[#857A6C]">Use the controls. The model responds immediately.</p></div>
            <div className="bg-[#F4EFE6] p-5 sm:p-10">
              {concept === 'fractions' && (
                <div className="space-y-8">
                  <div className="flex flex-wrap gap-2 border-b border-[#D6CCBC] pb-5">
                    {([['compare', 'Compare'], ['equivalent', 'Equivalent'], ['number-line', 'Number line'], ['decimals', 'Decimals'], ['percentages', 'Percentages'], ['ratios', 'Ratios'], ['place-value', 'Place value'], ['operations', 'Operations'], ['proportions', 'Proportions'], ['negatives', 'Negative numbers'], ['algebra', 'Algebra']] as const).map(([mode, label]) => (
                      <button key={mode} type="button" onClick={() => { setFractionMode(mode); setAnswer(null); setHintVisible(false); setAttempts(0); }} className={`px-4 py-2 text-xs font-extrabold transition-colors ${fractionMode === mode ? 'bg-[#294638] text-white' : 'bg-white text-[#5B5149] hover:text-[#4C5BEA]'}`}>{label}</button>
                    ))}
                  </div>
                  <div className="border-l-4 border-[#8B3042] bg-[#EDE6C7] px-5 py-4 sm:px-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A263A]">Key idea</span>
                    <h3 className="mt-1 text-lg font-extrabold text-[#294638]">{mathLesson.title}</h3>
                    <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5B5149]"><span className="font-extrabold text-[#294638]">Rule:</span> {mathLesson.rule}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B5149]"><span className="font-extrabold text-[#294638]">Example:</span> {mathLesson.example}</p>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#857A6C]"><span className="text-[#4C5BEA]">1. Read the idea</span><span className="h-px flex-1 bg-[#D6CCBC]" /><span>2. Change the model</span><span className="h-px flex-1 bg-[#D6CCBC]" /><span>3. Prove it</span></div>
                  {fractionMode === 'compare' && <>
                    <p className="text-sm font-semibold text-[#5B5149]">Change the pieces or the size of the whole. The bars make the comparison visible.</p>
                    <div className="grid gap-8 md:grid-cols-2">
                      <div><div className="mb-3 flex items-end justify-between"><span className="text-3xl font-bold text-[#294638]">{aNumerator}/{aDenominator}</span><span className="text-xs font-bold uppercase tracking-widest text-[#857A6C]">A</span></div><FractionBar numerator={aNumerator} denominator={aDenominator} color="bg-[#4C5BEA]" /><label className="mt-4 block text-xs font-bold text-[#5B5149]">Pieces in A: {aNumerator}<input type="range" min="1" max={aDenominator} value={aNumerator} onChange={(event) => setANumerator(Number(event.target.value))} className="mt-2 w-full accent-[#294638]" aria-label="Numerator for fraction A" /></label><label className="mt-3 block text-xs font-bold text-[#5B5149]">Whole split into: {aDenominator}<input type="range" min="2" max="8" value={aDenominator} onChange={(event) => { const next = Number(event.target.value); setADenominator(next); setANumerator((value) => Math.min(value, next)); }} className="mt-2 w-full accent-[#294638]" aria-label="Denominator for fraction A" /></label></div>
                      <div><div className="mb-3 flex items-end justify-between"><span className="text-3xl font-bold text-[#7A263A]">{bNumerator}/{bDenominator}</span><span className="text-xs font-bold uppercase tracking-widest text-[#857A6C]">B</span></div><FractionBar numerator={bNumerator} denominator={bDenominator} color="bg-[#8B3042]" /><label className="mt-4 block text-xs font-bold text-[#5B5149]">Pieces in B: {bNumerator}<input type="range" min="1" max={bDenominator} value={bNumerator} onChange={(event) => setBNumerator(Number(event.target.value))} className="mt-2 w-full accent-[#294638]" aria-label="Numerator for fraction B" /></label><label className="mt-3 block text-xs font-bold text-[#5B5149]">Whole split into: {bDenominator}<input type="range" min="2" max="8" value={bDenominator} onChange={(event) => { const next = Number(event.target.value); setBDenominator(next); setBNumerator((value) => Math.min(value, next)); }} className="mt-2 w-full accent-[#294638]" aria-label="Denominator for fraction B" /></label></div>
                    </div>
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D6CCBC] pt-6 sm:flex-row"><span className="text-sm text-[#5B5149]">{fractionHint}</span><span className="font-mono text-4xl font-bold text-[#294638]">{comparison}</span></div>
                  </>}
                  {fractionMode === 'equivalent' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Split the same half into more equal pieces. The amount stays the same even when the numbers change.</p>
                    <div className="grid gap-6 md:grid-cols-2"><div><div className="mb-3 flex justify-between"><span className="text-3xl font-bold text-[#294638]">1/2</span><span className="text-xs font-bold uppercase tracking-widest text-[#857A6C]">same amount</span></div><FractionBar numerator={1} denominator={2} color="bg-[#4C5BEA]" /></div><div><div className="mb-3 flex justify-between"><span className="text-3xl font-bold text-[#7A263A]">{equivalentDenominator / 2}/{equivalentDenominator}</span><span className="text-xs font-bold uppercase tracking-widest text-[#857A6C]">new pieces</span></div><FractionBar numerator={equivalentDenominator / 2} denominator={equivalentDenominator} color="bg-[#8B3042]" /></div></div>
                    <div className="flex flex-wrap gap-2"><span className="mr-2 self-center text-xs font-bold text-[#5B5149]">Split into:</span>{[2, 4, 6, 8].map((value) => <button key={value} type="button" onClick={() => setEquivalentDenominator(value)} className={`px-3 py-2 text-xs font-bold ${equivalentDenominator === value ? 'bg-[#294638] text-white' : 'bg-white text-[#5B5149]'}`}>{value} pieces</button>)}</div>
                    <p className="border-t border-[#D6CCBC] pt-5 text-center font-mono text-2xl font-bold text-[#294638]">1/2 = {equivalentDenominator / 2}/{equivalentDenominator}</p>
                  </div>}
                  {fractionMode === 'number-line' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">A fraction is a position between zero and one. Move the marker and name where it lands.</p>
                    <div className="relative mx-2 mt-10 h-3 bg-[#D6CCBC]"><div className="absolute inset-y-0 left-0 bg-[#4C5BEA]" style={{ width: `${numberLineValue * 100}%` }} /><div className="absolute -top-3 h-9 w-1 bg-[#8B3042]" style={{ left: `calc(${numberLineValue * 100}% - 2px)` }} /><span className="absolute -top-9 -translate-x-1/2 font-mono text-lg font-bold text-[#7A263A]" style={{ left: `${numberLineValue * 100}%` }}>{Math.round(numberLineValue * 8)}/8</span></div>
                    <div className="flex justify-between text-xs font-bold text-[#857A6C]"><span>0</span><span>1/2</span><span>1</span></div>
                    <label className="block text-xs font-bold text-[#5B5149]">Move the fraction: <input type="range" min="0" max="1" step="0.125" value={numberLineValue} onChange={(event) => setNumberLineValue(Number(event.target.value))} className="mt-3 w-full accent-[#294638]" aria-label="Fraction position on number line" /></label>
                  </div>}
                  {fractionMode === 'decimals' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Decimals are another way to name parts of one whole. Move the value and watch the fraction and percent change with it.</p>
                    <div className="grid gap-4 text-center sm:grid-cols-3"><div className="bg-white p-5"><span className="block text-xs font-bold uppercase tracking-widest text-[#857A6C]">Decimal</span><span className="mt-2 block font-mono text-3xl font-bold text-[#294638]">{decimalValue.toFixed(1)}</span></div><div className="bg-[#EDE6C7] p-5"><span className="block text-xs font-bold uppercase tracking-widest text-[#857A6C]">Fraction</span><span className="mt-2 block font-mono text-3xl font-bold text-[#7A263A]">{Math.round(decimalValue * 10)}/10</span></div><div className="bg-white p-5"><span className="block text-xs font-bold uppercase tracking-widest text-[#857A6C]">Percent</span><span className="mt-2 block font-mono text-3xl font-bold text-[#294638]">{Math.round(decimalValue * 100)}%</span></div></div>
                    <label className="block text-xs font-bold text-[#5B5149]">Move the decimal: <input type="range" min="0.1" max="0.9" step="0.1" value={decimalValue} onChange={(event) => setDecimalValue(Number(event.target.value))} className="mt-3 w-full accent-[#294638]" aria-label="Decimal value" /></label>
                  </div>}
                  {fractionMode === 'percentages' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Percent means “out of one hundred.” Fill the whole bar and connect the percent to a fraction.</p>
                    <div className="h-12 w-full bg-white"><div className="flex h-full items-center justify-center bg-[#4C5BEA] text-lg font-bold text-white" style={{ width: `${percentValue}%` }}>{percentValue}%</div></div>
                    <div className="text-center font-mono text-3xl font-bold text-[#294638]">{percentValue}/100 = {percentValue / 100}</div><label className="block text-xs font-bold text-[#5B5149]">Fill the whole: <input type="range" min="0" max="100" step="10" value={percentValue} onChange={(event) => setPercentValue(Number(event.target.value))} className="mt-3 w-full accent-[#294638]" aria-label="Percentage of whole" /></label>
                  </div>}
                  {fractionMode === 'ratios' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">A ratio compares groups. Change the red group and see how many blue pieces keep the same 2:3 relationship.</p>
                    <div className="grid gap-6 sm:grid-cols-2"><div className="bg-[#F4E4E7] p-5 text-center"><span className="block text-xs font-bold uppercase tracking-widest text-[#857A6C]">Red</span><span className="mt-2 block font-mono text-4xl font-bold text-[#7A263A]">{ratioValue}</span></div><div className="bg-[#EDE6C7] p-5 text-center"><span className="block text-xs font-bold uppercase tracking-widest text-[#857A6C]">Blue</span><span className="mt-2 block font-mono text-4xl font-bold text-[#294638]">{ratioValue * 1.5}</span></div></div>
                    <p className="text-center font-mono text-2xl font-bold text-[#294638]">{ratioValue}:{ratioValue * 1.5}</p><label className="block text-xs font-bold text-[#5B5149]">Red pieces: <input type="range" min="1" max="4" step="1" value={ratioValue} onChange={(event) => setRatioValue(Number(event.target.value))} className="mt-3 w-full accent-[#294638]" aria-label="Red pieces in ratio" /></label>
                  </div>}
                  {fractionMode === 'place-value' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Click a place to see what the digit 3 is worth inside 3,405.</p><div className="flex justify-center gap-1 font-mono text-4xl font-bold text-[#294638]">{['3', ',', '4', '0', '5'].map((digit, index) => <button key={`${digit}-${index}`} type="button" onClick={() => setPlaceValue(index === 0 ? 'thousands' : index === 2 ? 'hundreds' : index === 4 ? 'ones' : 'tens')} className={`${(index === 0 && placeValue === 'thousands') || (index === 2 && placeValue === 'hundreds') || (index === 4 && placeValue === 'ones') ? 'bg-[#EDE6C7] text-[#8B3042]' : ''} px-1`}>{digit}</button>)}</div><p className="text-center text-lg font-bold text-[#294638]">The 3 is in the {placeValue} place, so its value is {placeValue === 'thousands' ? '3,000' : placeValue === 'hundreds' ? '300' : placeValue === 'tens' ? '30' : '3'}.</p></div>}
                  {fractionMode === 'operations' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Addition joins groups. Move the second group and watch the total change.</p><div className="text-center font-mono text-5xl font-bold text-[#294638]">3 + {operationValue} = {3 + operationValue}</div><input type="range" min="0" max="6" value={operationValue} onChange={(event) => setOperationValue(Number(event.target.value))} className="mx-auto block w-full max-w-md accent-[#294638]" aria-label="Second number in addition" /><p className="text-center text-sm text-[#5B5149]">Start with 3, then move {operationValue} more steps.</p></div>}
                  {fractionMode === 'proportions' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Keep the relationship equal: 2 apples feed 3 people. Change the number of groups.</p><div className="grid grid-cols-2 gap-4 text-center"><div className="bg-[#F4E4E7] p-5"><span className="block text-xs font-bold uppercase tracking-widest text-[#857A6C]">Apples</span><span className="mt-2 block font-mono text-4xl font-bold text-[#7A263A]">{proportionValue * 2}</span></div><div className="bg-[#EDE6C7] p-5"><span className="block text-xs font-bold uppercase tracking-widest text-[#857A6C]">People</span><span className="mt-2 block font-mono text-4xl font-bold text-[#294638]">{proportionValue * 3}</span></div></div><input type="range" min="1" max="4" value={proportionValue} onChange={(event) => setProportionValue(Number(event.target.value))} className="mx-auto block w-full max-w-md accent-[#294638]" aria-label="Proportion scale" /></div>}
                  {fractionMode === 'negatives' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Negative numbers live to the left of zero. Move the marker and compare its position.</p><div className="relative mx-2 h-3 bg-[#D6CCBC]"><div className="absolute left-1/2 top-[-12px] h-9 w-1 bg-[#8B3042]" /><div className="absolute top-[-12px] h-9 w-1 bg-[#4C5BEA]" style={{ left: `${((negativeValue + 5) / 10) * 100}%` }} /></div><div className="flex justify-between text-xs font-bold text-[#857A6C]"><span>-5</span><span>0</span><span>5</span></div><p className="text-center font-mono text-4xl font-bold text-[#294638]">{negativeValue}</p><input type="range" min="-5" max="5" value={negativeValue} onChange={(event) => setNegativeValue(Number(event.target.value))} className="w-full accent-[#294638]" aria-label="Negative number position" /></div>}
                  {fractionMode === 'algebra' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Find the value that keeps both sides balanced. Move x until the equation is true.</p><div className="text-center font-mono text-5xl font-bold text-[#294638]">x + 3 = 7</div><input type="range" min="0" max="7" value={algebraValue} onChange={(event) => setAlgebraValue(Number(event.target.value))} className="mx-auto block w-full max-w-md accent-[#294638]" aria-label="Value of x" /><p className={`text-center text-lg font-bold ${algebraValue === 4 ? 'text-[#657A5A]' : 'text-[#8B3042]'}`}>x = {algebraValue} {algebraValue === 4 ? '— balanced.' : '— try to make both sides equal.'}</p></div>}
                </div>
              )}

              {concept === 'grammar' && (
                <div className="space-y-8 py-2">
                  <div className="flex flex-wrap gap-2 border-b border-[#D6CCBC] pb-5">
                    {([['sentence', 'Complete thought'], ['parts', 'Sentence parts'], ['word-types', 'Word types'], ['punctuation', 'Punctuation'], ['questions', 'Questions'], ['reading', 'Reading'], ['spelling', 'Spelling'], ['paragraphs', 'Paragraphs'], ['editing', 'Editing']] as const).map(([mode, label]) => (
                      <button key={mode} type="button" onClick={() => { setGrammarMode(mode); setAnswer(null); setHintVisible(false); setAttempts(0); }} className={`px-4 py-2 text-xs font-extrabold transition-colors ${grammarMode === mode ? 'bg-[#294638] text-white' : 'bg-white text-[#5B5149] hover:text-[#4C5BEA]'}`}>{label}</button>
                    ))}
                  </div>
                  <div className="border-l-4 border-[#8B3042] bg-[#EDE6C7] px-5 py-4 sm:px-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A263A]">Key idea</span>
                    <h3 className="mt-1 text-lg font-extrabold text-[#294638]">{grammarLesson.title}</h3>
                    <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5B5149]"><span className="font-extrabold text-[#294638]">Rule:</span> {grammarLesson.rule}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B5149]"><span className="font-extrabold text-[#294638]">Example:</span> {grammarLesson.example}</p>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#857A6C]"><span className="text-[#4C5BEA]">1. Read the idea</span><span className="h-px flex-1 bg-[#D6CCBC]" /><span>2. Change the sentence</span><span className="h-px flex-1 bg-[#D6CCBC]" /><span>3. Prove it</span></div>
                  {grammarMode === 'sentence' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">A complete sentence tells us who or what, plus what they do.</p>
                    <div className="flex flex-wrap items-center justify-center gap-3"><span className="border-2 border-[#294638] bg-[#EDE6C7] px-5 py-4 text-lg font-bold text-[#294638]">The dog</span><ArrowRight className="h-5 w-5 text-[#4C5BEA]" /><span className="border-2 border-[#8B3042] bg-[#F4E4E7] px-5 py-4 text-lg font-bold text-[#7A263A]">{sentenceComplete ? 'runs' : 'running'}</span></div>
                    <div className="text-center"><p className="text-sm font-semibold text-[#294638]">{sentenceStatus}</p><p className="mt-2 text-sm text-[#5B5149]">{sentenceComplete ? 'We know who is acting and what they do.' : 'The action is floating without a complete thought.'}</p></div>
                    <button type="button" onClick={() => setSentenceComplete((value) => !value)} className="mx-auto flex items-center gap-2 bg-[#294638] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#4C5BEA]">{sentenceComplete ? 'Remove the action' : 'Add the action'} <ArrowRight className="h-4 w-4" /></button>
                  </div>}
                  {grammarMode === 'parts' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Take the sentence apart. Every clear thought needs a subject and a verb—the actor and the action.</p>
                    <div className="flex flex-wrap items-center justify-center gap-3"><button type="button" onClick={() => setGrammarSubject((value) => !value)} className={`border-2 px-5 py-4 text-lg font-bold ${grammarSubject ? 'border-[#294638] bg-[#EDE6C7] text-[#294638]' : 'border-[#D6CCBC] bg-white text-[#857A6C]'}`}>{grammarSubject ? 'The dog' : 'subject removed'}</button><ArrowRight className="h-5 w-5 text-[#4C5BEA]" /><button type="button" onClick={() => setGrammarVerb((value) => !value)} className={`border-2 px-5 py-4 text-lg font-bold ${grammarVerb ? 'border-[#8B3042] bg-[#F4E4E7] text-[#7A263A]' : 'border-[#D6CCBC] bg-white text-[#857A6C]'}`}>{grammarVerb ? 'runs' : 'action removed'}</button></div>
                    <p className="text-center text-sm font-semibold text-[#294638]">{grammarSubject && grammarVerb ? 'Complete sentence' : 'Fragment — something is missing'}</p><p className="text-center text-xs text-[#857A6C]">Click either part to remove it.</p>
                  </div>}
                  {grammarMode === 'word-types' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Words do different jobs. Turn on the describing word and see how it adds detail without changing the action.</p>
                    <div className="flex flex-wrap items-center justify-center gap-3"><span className="border-2 border-[#294638] bg-[#EDE6C7] px-5 py-4 text-lg font-bold text-[#294638]">The dog</span><button type="button" onClick={() => setAdjectiveOn((value) => !value)} className={`border-2 px-5 py-4 text-lg font-bold ${adjectiveOn ? 'border-[#4C5BEA] bg-[#EDE6C7] text-[#294638]' : 'border-[#D6CCBC] bg-white text-[#857A6C]'}`}>{adjectiveOn ? 'sleepy' : 'add a description'}</button><span className="border-2 border-[#8B3042] bg-[#F4E4E7] px-5 py-4 text-lg font-bold text-[#7A263A]">runs</span></div>
                    <p className="text-center text-sm font-semibold text-[#294638]">{adjectiveOn ? '“Sleepy” is an adjective: it describes the dog.' : 'The sentence works, but we do not know what the dog is like.'}</p>
                  </div>}
                  {grammarMode === 'punctuation' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Punctuation changes the job of a sentence. Choose the mark and notice its tone.</p>
                    <div className="text-center text-4xl font-bold text-[#294638]">You found it<span className="text-[#8B3042]">{punctuation}</span></div>
                    <div className="flex justify-center gap-3">{['.', '?', '!'].map((mark) => <button key={mark} type="button" onClick={() => setPunctuation(mark)} className={`h-14 w-14 text-2xl font-bold ${punctuation === mark ? 'bg-[#294638] text-white' : 'bg-white text-[#5B5149] hover:text-[#4C5BEA]'}`}>{mark}</button>)}</div>
                    <p className="text-center text-sm text-[#5B5149]">{punctuation === '?' ? 'A question asks for an answer.' : punctuation === '!' ? 'An exclamation shows strong feeling.' : 'A full stop closes a statement.'}</p>
                  </div>}
                  {grammarMode === 'questions' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Change a statement into a question. The helper word moves to the front and the question mark closes it.</p>
                    <div className="text-center text-3xl font-bold text-[#294638]">{questionOn ? 'Does the dog run?' : 'The dog runs.'}</div>
                    <button type="button" onClick={() => setQuestionOn((value) => !value)} className="mx-auto bg-[#294638] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#4C5BEA]">{questionOn ? 'Make it a statement' : 'Turn it into a question'}</button>
                    <p className="text-center text-sm text-[#5B5149]">{questionOn ? 'Now the sentence asks for information.' : 'This sentence gives information.'}</p>
                  </div>}
                  {grammarMode === 'reading' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Read the evidence: “Maya carried an umbrella because rain was coming.” Then choose the reason.</p><div className="border-l-4 border-[#4C5BEA] bg-white px-5 py-4 text-lg font-semibold italic text-[#294638]">Maya carried an umbrella because rain was coming.</div><div className="flex flex-wrap justify-center gap-2">{['shade', 'rain'].map((choice) => <button key={choice} type="button" onClick={() => setReadingAnswer(choice as 'shade' | 'rain')} className={`px-4 py-3 text-sm font-bold ${readingAnswer === choice ? 'bg-[#294638] text-white' : 'bg-white text-[#5B5149]'}`}>{choice === 'rain' ? 'Rain was coming' : 'She wanted shade'}</button>)}</div><p className="text-center text-sm font-semibold text-[#294638]">{readingAnswer === 'rain' ? 'That answer is supported by the sentence.' : readingAnswer === 'shade' ? 'That is possible, but the text gives a different reason.' : 'Find the reason stated in the text.'}</p></div>}
                  {grammarMode === 'spelling' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Watch what happens to the final consonant when a short-vowel word takes -ing.</p><div className="text-center font-mono text-4xl font-bold text-[#294638]">hop + ing = ?</div><div className="flex justify-center gap-2">{['hoping', 'hopping'].map((word) => <button key={word} type="button" onClick={() => setSpellingChoice(word as 'hoping' | 'hopping')} className={`px-4 py-3 text-sm font-bold ${spellingChoice === word ? 'bg-[#294638] text-white' : 'bg-white text-[#5B5149]'}`}>{word}</button>)}</div><p className="text-center text-sm text-[#294638]">{spellingChoice === 'hopping' ? 'Correct: the p doubles to keep the short o sound.' : spellingChoice === 'hoping' ? 'Try again: hoping changes the vowel sound to long o.' : 'Choose the spelling that keeps the sound in hop.'}</p></div>}
                  {grammarMode === 'paragraphs' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Build a tiny paragraph: introduce the seed, add what you did, then show the result.</p><div className="space-y-2">{['We planted a seed.', 'She watered it.', 'The seed became a tree.'].map((line, index) => <div className={`border-2 px-4 py-3 text-sm font-bold ${paragraphStep > index ? 'border-[#657A5A] bg-[#EDE6C7] text-[#294638]' : 'border-[#D6CCBC] bg-white text-[#857A6C]'}`} key={line}>{paragraphStep > index ? `${index + 1}. ${line}` : `${index + 1}. Add this idea next`}</div>)}</div><input type="range" min="1" max="3" value={paragraphStep} onChange={(event) => setParagraphStep(Number(event.target.value))} className="w-full accent-[#294638]" aria-label="Paragraph progress" /><p className="text-center text-sm font-semibold text-[#294638]">{paragraphStep === 3 ? 'The paragraph now has a beginning, middle, and result.' : 'Move forward one supporting idea at a time.'}</p></div>}
                  {grammarMode === 'editing' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Read the sentence aloud and check whether the subject and verb agree.</p><div className="text-center text-3xl font-bold text-[#294638]">The dog {editingFixed ? 'runs.' : 'run.'}</div><button type="button" onClick={() => setEditingFixed((value) => !value)} className="mx-auto bg-[#294638] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#4C5BEA]">{editingFixed ? 'Restore the error' : 'Fix the sentence'}</button><p className="text-center text-sm font-semibold text-[#294638]">{editingFixed ? 'Correct: one dog runs.' : 'The verb needs to agree with one dog.'}</p></div>}
                </div>
              )}

              {concept === 'logic' && (
                <div className="space-y-8 py-2">
                  <div className="flex flex-wrap gap-2 border-b border-[#D6CCBC] pb-5">
                    {([['cause', 'Cause & effect'], ['rule', 'If / then'], ['sequence', 'Sequences'], ['evidence', 'Evidence'], ['patterns', 'Patterns'], ['decompose', 'Break it down']] as const).map(([mode, label]) => (
                      <button key={mode} type="button" onClick={() => { setLogicMode(mode); setAnswer(null); setHintVisible(false); setAttempts(0); }} className={`px-4 py-2 text-xs font-extrabold transition-colors ${logicMode === mode ? 'bg-[#294638] text-white' : 'bg-white text-[#5B5149] hover:text-[#4C5BEA]'}`}>{label}</button>
                    ))}
                  </div>
                  <div className="border-l-4 border-[#8B3042] bg-[#EDE6C7] px-5 py-4 sm:px-6"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A263A]">Key idea</span><h3 className="mt-1 text-lg font-extrabold text-[#294638]">{logicLesson.title}</h3><p className="mt-2 text-sm font-semibold leading-relaxed text-[#5B5149]"><span className="font-extrabold text-[#294638]">Rule:</span> {logicLesson.rule}</p><p className="mt-2 text-sm leading-relaxed text-[#5B5149]"><span className="font-extrabold text-[#294638]">Example:</span> {logicLesson.example}</p></div>
                  <div className="flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#857A6C]"><span className="text-[#4C5BEA]">1. Read the idea</span><span className="h-px flex-1 bg-[#D6CCBC]" /><span>2. Test it</span><span className="h-px flex-1 bg-[#D6CCBC]" /><span>3. Prove it</span></div>
                  {logicMode === 'cause' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Change the cause and observe the effect. A good explanation connects the two.</p>
                    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8"><div className="border-2 border-[#294638] bg-white px-6 py-5 text-center"><span className="block text-[10px] font-bold uppercase tracking-widest text-[#857A6C]">Cause</span><span className="mt-2 block text-lg font-bold text-[#211B18]">It rains</span></div><ArrowRight className={`h-6 w-6 ${logicOn ? 'text-[#4C5BEA]' : 'text-[#B9AD9C]'}`} /><div className={`border-2 px-6 py-5 text-center ${logicOn ? 'border-[#4C5BEA] bg-[#EDE6C7]' : 'border-[#D6CCBC] bg-white'}`}><span className="block text-[10px] font-bold uppercase tracking-widest text-[#857A6C]">Effect</span><span className="mt-2 block text-lg font-bold text-[#211B18]">{logicStatus}</span></div></div>
                    <p className="text-center text-sm font-semibold text-[#294638]">{logicOn ? 'The chain is connected.' : 'The chain is broken.'}</p><button type="button" onClick={() => setLogicOn((value) => !value)} className="mx-auto flex items-center gap-2 bg-[#294638] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#4C5BEA]"><ArrowRight className="h-4 w-4" /> {logicOn ? 'Turn the cause off' : 'Turn the cause on'}</button>
                  </div>}
                  {logicMode === 'rule' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">An if/then rule makes a prediction. Turn the condition on and check whether the result follows.</p>
                    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"><div className="border-2 border-[#294638] bg-[#EDE6C7] px-6 py-5 text-center"><span className="block text-[10px] font-bold uppercase tracking-widest text-[#857A6C]">If</span><span className="mt-2 block text-lg font-bold text-[#211B18]">Light is red</span></div><ArrowRight className="h-6 w-6 text-[#4C5BEA]" /><div className={`border-2 px-6 py-5 text-center ${ruleOn ? 'border-[#8B3042] bg-[#F4E4E7]' : 'border-[#D6CCBC] bg-white'}`}><span className="block text-[10px] font-bold uppercase tracking-widest text-[#857A6C]">Then</span><span className="mt-2 block text-lg font-bold text-[#211B18]">{ruleOn ? 'Car stops' : 'Car keeps moving'}</span></div></div>
                    <p className="text-center text-sm font-semibold text-[#294638]">{ruleOn ? 'The rule predicts a stop.' : 'Without the condition, we cannot use this rule.'}</p><button type="button" onClick={() => setRuleOn((value) => !value)} className="mx-auto bg-[#294638] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#4C5BEA]">{ruleOn ? 'Change the condition' : 'Turn the red light on'}</button>
                  </div>}
                  {logicMode === 'sequence' && <div className="space-y-8 py-4">
                    <p className="text-sm font-semibold text-[#5B5149]">Order matters. Move through the steps of growing a plant and notice what must happen next.</p>
                    <div className="flex flex-wrap items-center justify-center gap-2"><span className="border-2 border-[#294638] bg-[#EDE6C7] px-4 py-3 text-sm font-bold text-[#294638]">1. Plant the seed</span><ArrowRight className="h-5 w-5 text-[#4C5BEA]" /><span className={`border-2 px-4 py-3 text-sm font-bold ${sequenceStep >= 2 ? 'border-[#8B3042] bg-[#F4E4E7] text-[#7A263A]' : 'border-[#D6CCBC] bg-white text-[#857A6C]'}`}>2. {sequenceStep >= 2 ? 'Water it' : 'Next step?'}</span><ArrowRight className="h-5 w-5 text-[#4C5BEA]" /><span className={`border-2 px-4 py-3 text-sm font-bold ${sequenceStep >= 3 ? 'border-[#4C5BEA] bg-[#EDE6C7] text-[#294638]' : 'border-[#D6CCBC] bg-white text-[#857A6C]'}`}>3. {sequenceStep >= 3 ? 'It grows' : 'After that?'}</span></div>
                    <input type="range" min="1" max="3" value={sequenceStep} onChange={(event) => setSequenceStep(Number(event.target.value))} className="mx-auto block w-full max-w-md accent-[#294638]" aria-label="Progress through the plant sequence" /><p className="text-center text-sm font-semibold text-[#294638]">Step {sequenceStep} of 3</p>
                  </div>}
                  {logicMode === 'evidence' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Claim: “The room is hot.” Compare evidence that could support the claim.</p><div className="flex flex-wrap justify-center gap-2">{(['strong', 'weak'] as const).map((choice) => <button key={choice} type="button" onClick={() => setEvidenceChoice(choice)} className={`border-2 px-5 py-4 text-sm font-bold ${evidenceChoice === choice ? 'border-[#294638] bg-[#EDE6C7] text-[#294638]' : 'border-[#D6CCBC] bg-white text-[#5B5149]'}`}>{choice === 'strong' ? 'A thermometer reads 39°C' : 'Someone says it feels hot'}</button>)}</div><p className="text-center text-sm font-semibold text-[#294638]">{evidenceChoice === 'strong' ? 'Measurable evidence can be checked.' : evidenceChoice === 'weak' ? 'A feeling may be useful, but it is harder to verify.' : 'Choose the evidence you would trust more.'}</p></div>}
                  {logicMode === 'patterns' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">Find the change between numbers, then apply it again.</p><div className="flex justify-center gap-3 font-mono text-3xl font-bold text-[#294638]"><span>2</span><ArrowRight className="h-7 w-7 text-[#4C5BEA]" /><span>4</span><ArrowRight className="h-7 w-7 text-[#4C5BEA]" /><span>6</span><ArrowRight className="h-7 w-7 text-[#4C5BEA]" /><span className="text-[#8B3042]">{patternStep >= 2 ? '8' : '?'}</span></div><input type="range" min="1" max="2" value={patternStep} onChange={(event) => setPatternStep(Number(event.target.value))} className="mx-auto block w-full max-w-md accent-[#294638]" aria-label="Reveal next number in pattern" /><p className="text-center text-sm font-semibold text-[#294638]">{patternStep >= 2 ? 'The pattern adds 2 each time.' : 'Move the control to test your prediction.'}</p></div>}
                  {logicMode === 'decompose' && <div className="space-y-8 py-4"><p className="text-sm font-semibold text-[#5B5149]">A word problem feels smaller when you separate the work into steps.</p><div className="grid gap-3 sm:grid-cols-3">{['Name the goal', 'List what you know', 'Choose a next step'].map((step, index) => <div className={`border-2 p-4 text-center text-sm font-bold ${decomposeStep > index ? 'border-[#657A5A] bg-[#EDE6C7] text-[#294638]' : 'border-[#D6CCBC] bg-white text-[#857A6C]'}`}>{decomposeStep > index ? `${index + 1}. ${step}` : `${index + 1}. Locked`}</div>)}</div><input type="range" min="1" max="3" value={decomposeStep} onChange={(event) => setDecomposeStep(Number(event.target.value))} className="w-full accent-[#294638]" aria-label="Problem solving steps" /><p className="text-center text-sm font-semibold text-[#294638]">{decomposeStep === 3 ? 'The large problem is now a sequence of smaller decisions.' : 'Reveal the next step.'}</p></div>}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 border-t border-[#D6CCBC] pt-6">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4C5BEA]">Prove it</span>
            <h2 className="display-type mt-2 text-2xl text-[#211B18]">{proofQuestion}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5B5149]">Use the model above to answer. Take your time—this is where the idea becomes yours.</p>
            <button type="button" onClick={() => setHintVisible((value) => !value)} className="mt-3 text-xs font-extrabold text-[#4C5BEA] underline-offset-4 hover:underline">{hintVisible ? 'Hide hint' : 'Need a hint?'}</button>
            {hintVisible && <p className="mt-2 border-l-2 border-[#E8C75A] pl-3 text-sm font-semibold text-[#5B5149]">{proofHint}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {proofOptions.map((option) => {
                const isCorrect = option === correctProofAnswer;
                const selected = (fractionAnswer === 'correct' && isCorrect) || (fractionAnswer === 'wrong' && !isCorrect);
                return <button key={option} type="button" onClick={() => { setAttempts((value) => value + 1); setAnswer(isCorrect ? 'correct' : 'wrong'); if (isCorrect) { setMainPassed(true); if (practiceComplete) onComplete(); } }} className={`border px-4 py-3 text-sm font-bold transition-colors ${selected ? (isCorrect ? 'border-[#4C5BEA] bg-[#EDE6C7] text-[#294638]' : 'border-[#8B3042] bg-[#F4E4E7] text-[#7A263A]') : 'border-[#D6CCBC] bg-white text-[#5B5149] hover:border-[#4C5BEA] hover:text-[#294638]'}`}>{option}</button>;
              })}
            </div>
            {answer && <div className={`mt-5 border-l-4 px-4 py-3 ${answer === 'correct' ? 'border-[#657A5A] bg-[#EDE6C7]' : 'border-[#8B3042] bg-[#F4E4E7]'}`}><p className={`text-sm font-extrabold ${answer === 'correct' ? 'text-[#294638]' : 'text-[#7A263A]'}`}>{answer === 'correct' ? 'Correct — you used the model, not a memorised rule.' : 'Not quite — use the model and try again.'}</p><p className="mt-1 text-sm leading-relaxed text-[#5B5149]">{proofExplanation}</p>{answer === 'correct' && <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#657A5A]">Understood in {attempts} {attempts === 1 ? 'try' : 'tries'}</p>}</div>}
          </div>

          <section className="mt-10 border-t-2 border-[#D6CCBC] pt-8" aria-label="Practice set">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4C5BEA]">Practice set</span>
            <h2 className="display-type mt-2 text-2xl text-[#211B18]">Can you use it somewhere new?</h2>
            <p className="mt-2 text-sm text-[#5B5149]">These are new examples. If you miss one, return to the model instead of guessing.</p><p className="mt-3 text-xs font-bold uppercase tracking-widest text-[#857A6C]">{practiceCorrectCount} / {practiceSet.length} transfer questions correct</p>
            <div className="mt-5 grid gap-3">
              {practiceSet.map((item, index) => {
                const result = practiceAnswers[index];
                return <div key={item.question} className="border border-[#D6CCBC] bg-white p-4"><p className="text-sm font-bold text-[#294638]">{index + 1}. {item.question}</p><div className="mt-3 flex flex-wrap gap-2">{item.options.map((option) => { const correct = option === item.correct; return <button key={option} type="button" onClick={() => handlePracticeAnswer(index, correct)} className={`border px-3 py-2 text-xs font-bold ${result && correct && result === 'correct' ? 'border-[#657A5A] bg-[#EDE6C7] text-[#294638]' : result && !correct && result === 'wrong' ? 'border-[#8B3042] bg-[#F4E4E7] text-[#7A263A]' : 'border-[#D6CCBC] text-[#5B5149] hover:border-[#4C5BEA]'}`}>{option}</button>; })}</div>{result && <p className={`mt-3 text-xs font-bold ${result === 'correct' ? 'text-[#657A5A]' : 'text-[#8B3042]'}`}>{result === 'correct' ? 'Yes — you transferred the idea.' : `Try again. ${proofHint}`}</p>}</div>;
              })}
            </div>
            <div className={`mt-5 border-l-4 px-4 py-3 ${mainPassed && practiceComplete ? 'border-[#657A5A] bg-[#EDE6C7]' : 'border-[#D6CCBC] bg-[#F4EFE6]'}`}><p className="text-sm font-bold text-[#294638]">{mainPassed && practiceComplete ? 'Room complete — you can apply this idea.' : 'To complete this room, pass the proof and all three transfer questions.'}</p></div>
          </section>
        </section>
      </div>
    </main>
  );
};
