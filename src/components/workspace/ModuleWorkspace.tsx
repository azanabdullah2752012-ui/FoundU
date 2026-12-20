import React from 'react';
import type { ActId } from '../../types';
import { CURRICULUM_ACTS } from '../../data/curriculum';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { sound } from '../../utils/sound';

import { ActG1SentenceAnatomy } from '../explorable/grammar/ActG1SentenceAnatomy';
import { ActG2PartsOfSpeech } from '../explorable/grammar/ActG2PartsOfSpeech';
import { ActG3TenseTimeMachine } from '../explorable/grammar/ActG3TenseTimeMachine';
import { ActG4PunctuationTraffic } from '../explorable/grammar/ActG4PunctuationTraffic';
import { Act1SpatialCut } from '../explorable/Act1SpatialCut';
import { Act2UnrollingDisc } from '../explorable/Act2UnrollingDisc';
import { Act3TripleLens } from '../explorable/Act3TripleLens';
import { Act4BalanceScale } from '../explorable/Act4BalanceScale';
import { ActL1BinaryTruth } from '../explorable/logic/ActL1BinaryTruth';
import { ActL2CauseAndEffect } from '../explorable/logic/ActL2CauseAndEffect';

interface ModuleWorkspaceProps {
  actId: ActId;
  completedActs: ActId[];
  onBackToAtlas: () => void;
  onNavigateAct: (actId: ActId) => void;
  onMarkComplete: (actId: ActId) => void;
}

const TRACK_NAMES = {
  grammar: 'Grammar',
  math: 'Fractions & Math',
  logic: 'Logic',
} as const;

export const ModuleWorkspace: React.FC<ModuleWorkspaceProps> = ({
  actId,
  completedActs,
  onBackToAtlas,
  onNavigateAct,
  onMarkComplete,
}) => {
  const currentAct = CURRICULUM_ACTS.find((act) => act.id === actId) || CURRICULUM_ACTS[0];
  const trackActs = CURRICULUM_ACTS.filter((act) => act.track === currentAct.track);
  const trackIndex = trackActs.findIndex((act) => act.id === actId);
  const previous = trackActs[trackIndex - 1];
  const next = trackActs[trackIndex + 1];
  const isCompleted = completedActs.includes(actId);

  const renderExperiment = () => {
    switch (actId) {
      case 'g1_sentence': return <ActG1SentenceAnatomy />;
      case 'g2_parts': return <ActG2PartsOfSpeech />;
      case 'g3_tenses': return <ActG3TenseTimeMachine />;
      case 'g4_punctuation': return <ActG4PunctuationTraffic />;
      case 'm1_cut': return <Act1SpatialCut />;
      case 'm2_unrolling': return <Act2UnrollingDisc />;
      case 'm3_triple_lens': return <Act3TripleLens />;
      case 'm4_balance': return <Act4BalanceScale />;
      case 'l1_binary': return <ActL1BinaryTruth />;
      case 'l2_cause_effect': return <ActL2CauseAndEffect />;
      default: return null;
    }
  };

  const completeAndContinue = () => {
    sound.playChime();
    onMarkComplete(actId);
    if (next) onNavigateAct(next.id);
    else onBackToAtlas();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-[1320px]">
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#D8E6D7] pb-5">
        <button type="button" onClick={onBackToAtlas} className="inline-flex items-center gap-2 text-sm font-bold text-[#4A6B53] hover:text-[#005b32]">
          <ArrowLeft className="h-4 w-4" /> All paths
        </button>
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B8B74]">{TRACK_NAMES[currentAct.track]} · {trackIndex + 1} of {trackActs.length}</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(280px,0.72fr)_minmax(680px,1.28fr)] lg:gap-16 xl:gap-20">
        <aside className="lg:sticky lg:top-24">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#248b46]">The idea</span>
          <h1 className="display-type mt-3 text-4xl leading-[0.98] text-[#0F2417] sm:text-5xl">{currentAct.title}</h1>
          <p className="mt-5 text-base leading-relaxed text-[#4A6B53]">{currentAct.subtitle}</p>
          <div className="mt-8 border-l-2 border-[#248b46] pl-4">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#248b46]">When you finish</span>
            <p className="mt-2 text-sm leading-relaxed text-[#4A6B53]">{currentAct.learningOutcome}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {currentAct.tags.map((tag) => <span key={tag} className="border border-[#D8E6D7] bg-white px-2.5 py-1 text-xs font-semibold text-[#6B8B74]">{tag}</span>)}
          </div>
        </aside>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div><span className="text-xs font-bold uppercase tracking-[0.16em] text-[#248b46]">Experiment</span><p className="mt-1 text-sm text-[#6B8B74]">Change something. Watch what happens.</p></div>
            <span className="text-xs font-semibold text-[#6B8B74]">{currentAct.estimatedMinutes} min</span>
          </div>
          <div className="border border-[#D8E6D7] bg-white p-4 shadow-[0_14px_40px_rgba(15,36,23,0.06)] sm:p-6">{renderExperiment()}</div>

          <div className="mt-6 flex flex-col gap-4 border-t border-[#D8E6D7] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              {previous ? <button type="button" onClick={() => onNavigateAct(previous.id)} className="inline-flex items-center gap-2 text-xs font-bold text-[#4A6B53] hover:text-[#005b32]"><ArrowLeft className="h-3.5 w-3.5" /> Previous</button> : <span className="text-xs text-[#6B8B74]">First lesson</span>}
              {isCompleted && <span className="inline-flex items-center gap-1 text-xs font-bold text-[#248b46]"><Check className="h-3.5 w-3.5" /> Complete</span>}
            </div>
            <button type="button" onClick={completeAndContinue} className="inline-flex items-center justify-center gap-2 bg-[#005b32] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#248b46]">
              {next ? 'I understand · Next lesson' : 'Complete path'} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
