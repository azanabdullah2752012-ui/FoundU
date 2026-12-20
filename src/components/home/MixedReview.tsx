import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

const QUESTIONS = [
  { subject: 'Math', prompt: 'Which fraction is equal to 1/2?', options: ['2/4', '2/3', '3/5'], answer: '2/4', explain: 'Multiplying the top and bottom of 1/2 by 2 gives 2/4.' },
  { subject: 'English', prompt: 'Which word is the verb in “The bird flies”?', options: ['bird', 'flies', 'the'], answer: 'flies', explain: 'The verb tells us the action. The bird flies.' },
  { subject: 'Logic', prompt: 'If the ground is wet, which is a reasonable cause?', options: ['It rained', 'The sun is shining', 'A book is open'], answer: 'It rained', explain: 'Rain can cause the ground to become wet.' },
  { subject: 'Math', prompt: '50% is the same as…', options: ['1/2', '1/5', '2/5'], answer: '1/2', explain: '50% means 50 out of 100, which simplifies to 1/2.' },
  { subject: 'English', prompt: 'Which sentence is a question?', options: ['The dog runs.', 'Does the dog run?', 'The dog runs!'], answer: 'Does the dog run?', explain: 'Questions ask for information and end with a question mark.' },
  { subject: 'Logic', prompt: 'What comes after planting a seed?', options: ['Water it', 'Harvest it', 'Eat it'], answer: 'Water it', explain: 'The sequence matters: plant, water, then grow.' },
];

export const MixedReview: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const question = QUESTIONS[index];
  const correct = selected === question.answer;

  const choose = (option: string) => setSelected(option);
  const next = () => { setIndex((value) => (value + 1) % QUESTIONS.length); setSelected(null); };
  const restart = () => { setIndex(0); setSelected(null); };

  return <section className="mt-16 border-t-2 border-[#D6CCBC] pt-10" aria-label="Mixed review">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#4C5BEA]">Mixed review</span><h2 className="display-type mt-2 text-4xl text-[#211B18]">Can you switch gears?</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5B5149]">Real learning means carrying an idea into a new situation. These questions mix Math, English, and Logic.</p></div><span className="text-xs font-bold text-[#857A6C]">{index + 1} / {QUESTIONS.length}</span></div>
    <div className="mt-7 max-w-3xl border border-[#D6CCBC] bg-white p-6 sm:p-8"><span className="text-xs font-bold uppercase tracking-[0.16em] text-[#8B3042]">{question.subject}</span><h3 className="mt-3 text-xl font-extrabold text-[#294638]">{question.prompt}</h3><div className="mt-5 flex flex-wrap gap-2">{question.options.map((option) => <button key={option} type="button" onClick={() => choose(option)} className={`border px-4 py-3 text-sm font-bold transition-colors ${selected === option ? (option === question.answer ? 'border-[#657A5A] bg-[#EDE6C7] text-[#294638]' : 'border-[#8B3042] bg-[#F4E4E7] text-[#7A263A]') : 'border-[#D6CCBC] text-[#5B5149] hover:border-[#4C5BEA]'}`}>{option}</button>)}</div>{selected && <div className={`mt-5 border-l-4 px-4 py-3 ${correct ? 'border-[#657A5A] bg-[#EDE6C7]' : 'border-[#8B3042] bg-[#F4E4E7]'}`}><p className={`text-sm font-extrabold ${correct ? 'text-[#294638]' : 'text-[#7A263A]'}`}>{correct ? 'Correct — you transferred the idea.' : 'Not quite — return to the concept and reason it through.'}</p><p className="mt-1 text-sm text-[#5B5149]">{question.explain}</p></div>}<div className="mt-6 flex flex-wrap items-center gap-4">{selected && <button type="button" onClick={next} className="bg-[#294638] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#4C5BEA]">Next review question</button>}<button type="button" onClick={restart} className="inline-flex items-center gap-2 text-xs font-bold text-[#857A6C] hover:text-[#294638]"><RotateCcw className="h-3.5 w-3.5" /> Start review again</button>{correct && <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#657A5A]"><Check className="h-4 w-4" /> Understood</span>}</div></div>
  </section>;
};
