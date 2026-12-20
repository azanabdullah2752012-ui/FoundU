import React from 'react';
import { ArrowRight, Check, ChevronRight, Lock } from 'lucide-react';
import type { ConceptId } from '../learning/ConceptRoom';
import { MixedReview } from './MixedReview';

interface LearningHomeProps {
  completedConcepts: ConceptId[];
  onChoose: (concept: ConceptId) => void;
  onResetSequence: () => void;
}

const NEEDS: { id: ConceptId; number: string; title: string; description: string; result: string }[] = [
  { id: 'fractions', number: '01', title: 'Fractions keep confusing me', description: 'See why ¾ is bigger than ⅔ by changing both pieces of the same whole.', result: 'Compare fractions' },
  { id: 'grammar', number: '02', title: 'I want to write clearer sentences', description: 'Build a sentence from the person, action, and thing that gives it meaning.', result: 'Build complete thoughts' },
  { id: 'logic', number: '03', title: 'I want to understand cause and effect', description: 'Turn a cause on and see whether the effect follows—or where the chain breaks.', result: 'Follow an idea' },
];

export const LearningHome: React.FC<LearningHomeProps> = ({ completedConcepts, onChoose, onResetSequence }) => (
  <main className="mx-auto w-full max-w-[1180px] px-4 py-12 sm:px-6 lg:py-20">
    <div className="max-w-3xl">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#4C5BEA]">FoundU / Basics first</span>
      <h1 className="display-type mt-5 text-6xl leading-[0.9] text-[#211B18] sm:text-8xl">What do you want to make easier?</h1>
      <p className="mt-7 max-w-xl text-base leading-relaxed text-[#5B5149] sm:text-lg">Build your foundation in order: start with fractions, strengthen your English, then learn to reason through logic.</p>
    </div>

    <section className="mt-14 border-y border-[#D6CCBC]" aria-label="Choose a concept">
      {NEEDS.map((need, index) => {
        const done = completedConcepts.includes(need.id);
        const unlocked = index === 0 || completedConcepts.includes(NEEDS[index - 1].id);
        return (
          <button key={need.id} type="button" disabled={!unlocked} aria-disabled={!unlocked} onClick={() => unlocked && onChoose(need.id)} className={`group grid w-full gap-4 border-b border-[#D6CCBC] py-6 text-left transition-colors last:border-b-0 sm:grid-cols-[70px_1fr_220px_28px] sm:items-center sm:gap-8 sm:py-8 ${unlocked ? 'hover:bg-[#EAE3D7]' : 'cursor-not-allowed opacity-45'}`}>
            <span className="text-sm font-bold text-[#B9AD9C] group-hover:text-[#4C5BEA]">{need.number}</span>
            <span><span className="block text-xl font-extrabold text-[#211B18] group-hover:text-[#294638] sm:text-2xl">{need.title}</span><span className="mt-2 block max-w-xl text-sm leading-relaxed text-[#857A6C]">{need.description}</span></span>
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#857A6C]">{done ? <span className="inline-flex items-center gap-1.5 text-[#4C5BEA]"><Check className="h-4 w-4" /> Done</span> : unlocked ? need.result : 'Complete the room above'}</span>
            {unlocked ? <ChevronRight className="h-5 w-5 text-[#B9AD9C] transition-transform group-hover:translate-x-1 group-hover:text-[#294638]" /> : <Lock className="h-4 w-4 text-[#B9AD9C]" />}
          </button>
        );
      })}
    </section>

    <div className="mt-12 flex flex-col gap-4 border-t border-[#D6CCBC] pt-6 text-sm text-[#5B5149] sm:flex-row sm:items-center sm:justify-between">
      <p><span className="font-bold text-[#294638]">Your sequence:</span> Math → English → Logic.</p>
      <div className="flex items-center gap-4"><span className="inline-flex items-center gap-2 text-xs font-bold text-[#857A6C]"><ArrowRight className="h-4 w-4 text-[#4C5BEA]" /> No points. No streaks. Just understanding.</span>{completedConcepts.length > 0 && <button type="button" onClick={onResetSequence} className="text-xs font-bold text-[#8B3042] underline-offset-4 hover:underline">Restart sequence</button>}</div>
    </div>
    {completedConcepts.length === NEEDS.length && <MixedReview />}
  </main>
);
