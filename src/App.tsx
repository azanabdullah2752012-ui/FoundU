import { useEffect, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { LearningHome } from './components/home/LearningHome';
import { ConceptRoom, type ConceptId } from './components/learning/ConceptRoom';
import { BrandMark } from './components/BrandMark';
import { getNextConcept } from './data/learningPath';

const CONCEPT_LABELS: Record<ConceptId, string> = {
  fractions: 'Fractions',
  grammar: 'Grammar',
  logic: 'Cause & effect',
};

interface LearnerProgress {
  completedConcepts: ConceptId[];
  currentConcept: ConceptId | null;
  lastVisitedAt: string | null;
}

const loadProgress = (): LearnerProgress => {
  try {
    const saved = localStorage.getItem('foundu_learning_progress');
    if (saved) return JSON.parse(saved) as LearnerProgress;
    const legacy = localStorage.getItem('foundu_completed_concepts');
    return { completedConcepts: legacy ? JSON.parse(legacy) : [], currentConcept: null, lastVisitedAt: null };
  } catch {
    return { completedConcepts: [], currentConcept: null, lastVisitedAt: null };
  }
};

export default function App() {
  const [activeConcept, setActiveConcept] = useState<ConceptId | null>(null);
  const [progress, setProgress] = useState<LearnerProgress>(loadProgress);
  const completedConcepts = progress.completedConcepts;
  const nextConcept = getNextConcept(completedConcepts);

  useEffect(() => {
    try {
      localStorage.setItem('foundu_learning_progress', JSON.stringify(progress));
    } catch {
      // Progress remains available for this session if storage is unavailable.
    }
  }, [progress]);

  const goHome = () => setActiveConcept(null);
  const openConcept = (concept: ConceptId) => {
    setActiveConcept(concept);
    setProgress((current) => ({ ...current, currentConcept: concept, lastVisitedAt: new Date().toISOString() }));
  };
  const completeConcept = () => {
    if (!activeConcept) return;
    setProgress((current) => ({
      ...current,
      completedConcepts: current.completedConcepts.includes(activeConcept) ? current.completedConcepts : [...current.completedConcepts, activeConcept],
      lastVisitedAt: new Date().toISOString(),
    }));
  };
  const resetSequence = () => setProgress({ completedConcepts: [], currentConcept: null, lastVisitedAt: null });

  return (
    <div className="min-h-screen bg-[#F4EFE6] font-sans text-[#211B18] selection:bg-[#E6D98A] selection:text-[#294638]">
      <header className="sticky top-0 z-50 border-b border-[#D6CCBC] bg-[#F4EFE6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <button type="button" onClick={goHome} className="text-left" aria-label="Go to FoundU home"><BrandMark /></button>
          <div className="flex items-center gap-4 text-xs font-bold text-[#857A6C]">
            {activeConcept ? <span className="hidden sm:inline">{CONCEPT_LABELS[activeConcept]}</span> : nextConcept && <span className="hidden sm:inline">Next: {CONCEPT_LABELS[nextConcept]}</span>}
            <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#4C5BEA]" /> {completedConcepts.length}/3 rooms done</span>
            {activeConcept && <button type="button" onClick={goHome} className="inline-flex items-center gap-1.5 text-[#294638] hover:text-[#4C5BEA]"><ArrowLeft className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Back</span></button>}
          </div>
        </div>
      </header>
      {activeConcept ? <ConceptRoom concept={activeConcept} isComplete={completedConcepts.includes(activeConcept)} onBack={goHome} onComplete={completeConcept} /> : <LearningHome completedConcepts={completedConcepts} onChoose={openConcept} onResetSequence={resetSequence} />}
    </div>
  );
}
