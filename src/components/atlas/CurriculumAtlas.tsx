import React, { useState } from 'react';
import type { ActId, DisciplineTrack } from '../../types';
import { CURRICULUM_ACTS } from '../../data/curriculum';
import { Check, ArrowRight, Compass, RotateCcw, BookOpen, ChevronDown, ChevronUp, Zap, XCircle, CheckCircle2 } from 'lucide-react';
import { sound } from '../../utils/sound';
import { ThoughtSynthesizer } from './ThoughtSynthesizer';

interface CurriculumAtlasProps {
  completedActs: ActId[];
  onLaunchAct: (actId: ActId) => void;
  onResetProgress: () => void;
}

export const CurriculumAtlas: React.FC<CurriculumAtlasProps> = ({
  completedActs,
  onLaunchAct,
  onResetProgress,
}) => {
  const [activeTrack, setActiveTrack] = useState<DisciplineTrack>('grammar');
  const [expandedActId, setExpandedActId] = useState<ActId | null>(null);

  const completedCount = completedActs.length;
  const progressPercent = Math.round((completedCount / CURRICULUM_ACTS.length) * 100);

  const filteredActs = CURRICULUM_ACTS.filter((act) => act.track === activeTrack);

  // Custom Bespoke SVG Glyphs for all 10 Foundation Acts
  const renderActGlyph = (actId: ActId) => {
    switch (actId) {
      // ===== GRAMMAR GLYPHS =====
      case 'g1_sentence':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <rect x="6" y="18" width="16" height="20" rx="4" fill="#005b32" />
            <text x="14" y="31" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">S</text>
            <line x1="22" y1="28" x2="34" y2="28" stroke="#248b46" strokeWidth="2.5" />
            <circle cx="28" cy="28" r="2.5" fill="#E9A03F" />
            <rect x="34" y="18" width="16" height="20" rx="4" fill="#E76F51" />
            <text x="42" y="31" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">V</text>
          </svg>
        );
      case 'g2_parts':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <rect x="8" y="35" width="40" height="9" rx="2" fill="#005b32" />
            <text x="28" y="42" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">NOUN</text>
            <rect x="12" y="24" width="32" height="9" rx="2" fill="#248b46" />
            <text x="28" y="31" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">VERB</text>
            <rect x="16" y="13" width="24" height="9" rx="2" fill="#E76F51" />
            <text x="28" y="20" fill="#FFFFFF" fontSize="6" fontWeight="bold" fontFamily="monospace" textAnchor="middle">ADJ</text>
          </svg>
        );
      case 'g3_tenses':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <line x1="8" y1="28" x2="48" y2="28" stroke="#C8DBC8" strokeWidth="2" strokeLinecap="round" />
            <polygon points="50,28 44,24 44,32" fill="#005b32" />
            <circle cx="16" cy="28" r="3.5" fill="#2563EB" />
            <circle cx="28" cy="28" r="5" fill="#005b32" />
            <circle cx="40" cy="28" r="3.5" fill="#E76F51" />
            <text x="28" y="44" fill="#005b32" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">NOW</text>
          </svg>
        );
      case 'g4_punctuation':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <circle cx="16" cy="28" r="5.5" fill="#DC2626" />
            <text x="16" y="32" fill="#FFFFFF" fontSize="10" fontWeight="black" fontFamily="monospace" textAnchor="middle">.</text>
            <circle cx="28" cy="28" r="5.5" fill="#E9A03F" />
            <text x="28" y="32" fill="#FFFFFF" fontSize="9" fontWeight="black" fontFamily="monospace" textAnchor="middle">,</text>
            <circle cx="40" cy="28" r="5.5" fill="#2563EB" />
            <text x="40" y="32" fill="#FFFFFF" fontSize="9" fontWeight="black" fontFamily="monospace" textAnchor="middle">;</text>
          </svg>
        );

      // ===== MATH GLYPHS =====
      case 'm1_cut':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <rect x="8" y="12" width="40" height="32" rx="4" fill="#EDF3ED" stroke="#D8E6D7" strokeWidth="1" />
            <rect x="8" y="12" width="20" height="32" rx="3" fill="#248b46" />
            <line x1="28" y1="8" x2="28" y2="48" stroke="#E9A03F" strokeWidth="2" strokeLinecap="round" />
            <text x="18" y="31" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">½</text>
            <text x="38" y="31" fill="#4A6B53" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">½</text>
          </svg>
        );
      case 'm2_unrolling':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <line x1="6" y1="38" x2="50" y2="38" stroke="#D8E6D7" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="6" y1="38" x2="30" y2="38" stroke="#248b46" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="30" cy="24" r="14" fill="#FFFFFF" stroke="#005b32" strokeWidth="1.5" />
            <path d="M 30 24 L 30 10 A 14 14 0 0 1 44 24 Z" fill="#40ab5d" />
            <circle cx="30" cy="24" r="2" fill="#005b32" />
          </svg>
        );
      case 'm3_triple_lens':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <rect x="8" y="12" width="40" height="8" rx="2" fill="#248b46" />
            <rect x="8" y="24" width="40" height="8" rx="2" fill="#2563EB" fillOpacity="0.85" />
            <rect x="8" y="36" width="40" height="8" rx="2" fill="#E76F51" fillOpacity="0.85" />
            <text x="28" y="19" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">¾</text>
            <text x="28" y="31" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">0.75</text>
            <text x="28" y="43" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">75%</text>
          </svg>
        );
      case 'm4_balance':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <polygon points="28,30 24,42 32,42" fill="#005b32" />
            <line x1="10" y1="30" x2="46" y2="30" stroke="#40ab5d" strokeWidth="2" strokeLinecap="round" />
            <rect x="11" y="24" width="7" height="7" rx="1.5" fill="#005b32" />
            <circle cx="41" cy="27" r="3.5" fill="#E9A03F" />
          </svg>
        );

      // ===== LOGIC GLYPHS =====
      case 'l1_binary':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <circle cx="28" cy="20" r="11" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="1.5" />
            <text x="28" y="24" fill="#7C3AED" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">1</text>
            <line x1="28" y1="31" x2="28" y2="44" stroke="#005b32" strokeWidth="2" />
            <circle cx="28" cy="44" r="2.5" fill="#005b32" />
          </svg>
        );
      case 'l2_cause_effect':
        return (
          <svg width="44" height="44" viewBox="0 0 56 56" className="shrink-0">
            <rect x="8" y="21" width="14" height="14" rx="3" fill="#2563EB" />
            <text x="15" y="31" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">P</text>
            <line x1="22" y1="28" x2="32" y2="28" stroke="#7C3AED" strokeWidth="2" />
            <polygon points="34,28 30,25 30,31" fill="#7C3AED" />
            <rect x="34" y="21" width="14" height="14" rx="3" fill="#005b32" />
            <text x="41" y="31" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q</text>
          </svg>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-12">
      {/* 1. Welcoming & Clear Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-[#D8E6D7]">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#005b32]">
            <Compass className="w-4 h-4 text-[#248b46]" />
            <span>FoundU · The Basics</span>
          </div>

          <h1 className="display-type text-3xl sm:text-4xl text-[#0F2417]">
            Learn the Basics (Made Actually Easy)
          </h1>
          <p className="text-sm sm:text-base text-[#4A6B53] max-w-xl leading-relaxed">
            Hands-on visual guides for things school made confusing: how sentences fit together, how fractions and algebra work, and how true logic works.
          </p>
        </div>

        {/* Minimalist Progress Meter */}
        <div className="flex items-center gap-3 bg-white border border-[#D8E6D7] px-4 py-2.5 rounded-2xl shadow-2xs shrink-0 self-start sm:self-auto">
          <div className="w-2.5 h-2.5 rounded-full bg-[#248b46] animate-pulse" />
          <span className="text-xs font-medium text-[#3D5947]">
            {completedCount} of {CURRICULUM_ACTS.length} completed{' '}
            <strong className="text-[#005b32]">({progressPercent}%)</strong>
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="text-[#A2BBA6] hover:text-[#E76F51] transition-colors cursor-pointer ml-1"
              title="Reset progress"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Signature Focal Artifact: The Thought Synthesizer */}
      <ThoughtSynthesizer
        activeTrack={activeTrack}
        onTrackChange={setActiveTrack}
      />

      {/* 3. The Clear List of Lessons */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-semibold text-[#6B8B74] px-1 uppercase tracking-wider">
          <span>{filteredActs.length} Interactive Lessons</span>
          <span>Click Any Lesson to Start</span>
        </div>

        <div className="divide-y divide-[#E2EDE2] rounded-3xl bg-white border border-[#D8E6D7] shadow-xs overflow-hidden">
          {filteredActs.map((act, index) => {
            const isCompleted = completedActs.includes(act.id);
            const isExpanded = expandedActId === act.id;
            const indexNumber = String(index + 1).padStart(2, '0');

            return (
              <div key={act.id} className="transition-colors duration-200">
                {/* Main Act Row */}
                <div
                  onClick={() => {
                    sound.playClick();
                    onLaunchAct(act.id);
                  }}
                  className="group p-6 sm:p-7 hover:bg-[#F9FAF9] cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                >
                  {/* Left: Tactical Numeral + Glyph + Core Principle */}
                  <div className="flex items-start sm:items-center gap-5 sm:gap-6 min-w-0">
                    {/* Ledger Number */}
                    <span className="font-sans font-extrabold text-2xl sm:text-3xl text-[#C8DBC8] group-hover:text-[#248b46] transition-colors select-none shrink-0 w-8 pt-1 sm:pt-0">
                      {indexNumber}
                    </span>

                    {/* Glyph Badge */}
                    <div className="w-13 h-13 rounded-2xl bg-[#F4F7F4] border border-[#E2EDE2] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-2xs">
                      {renderActGlyph(act.id)}
                    </div>

                    {/* Information Hierarchy */}
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs flex-wrap">
                        <span className="font-bold text-[#005b32] uppercase tracking-wider text-[11px]">
                          {act.actNumber.replace('Act ', 'Lesson ')}
                        </span>
                        <span className="text-[#C8DBC8]">·</span>
                        <span className="text-[#6B8B74] text-xs">
                          {act.estimatedMinutes} min
                        </span>
                        {isCompleted && (
                          <>
                            <span className="text-[#C8DBC8]">·</span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#005b32] bg-[#E8F5E9] px-2 py-0.5 rounded-full">
                              <Check className="w-2.5 h-2.5 text-[#248b46]" />
                              <span>Finished</span>
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-[#0F2417] group-hover:text-[#005b32] transition-colors leading-snug">
                        {act.title}
                      </h3>

                      <p className={`text-xs sm:text-sm text-[#4A6B53] leading-relaxed max-w-xl ${isExpanded ? '' : 'line-clamp-2'}`}>
                        {act.corePrinciple}
                      </p>

                      {/* Pill Tags */}
                      <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                        {act.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-[#F4F7F4] text-[#4A6B53] text-[10px] font-mono border border-[#E2EDE2]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Action Cluster */}
                  <div className="shrink-0 flex items-center gap-2 self-end sm:self-auto pt-2 sm:pt-0">
                    {/* Inline Quick Guide Toggle Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.playClick();
                        setExpandedActId(isExpanded ? null : act.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                        isExpanded
                          ? 'bg-[#005b32] text-white border-[#005b32] shadow-2xs'
                          : 'bg-white text-[#3D5947] border-[#D8E6D7] hover:bg-[#EDF3ED] hover:text-[#005b32]'
                      }`}
                      title="See the quick visual trick"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{isExpanded ? 'Hide' : 'Quick Guide'}</span>
                      {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>

                    {/* Launch Lab Action */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.playClick();
                        onLaunchAct(act.id);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#005b32] bg-[#EDF3ED] hover:bg-[#005b32] hover:text-white transition-all shadow-2xs cursor-pointer"
                    >
                      <span>{isCompleted ? 'Review' : 'Start Lesson'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Inline Expandable Visual Blueprint (ZERO TEXTBOOK PARAGRAPHS) */}
                {isExpanded && (
                  <div className="px-6 sm:px-10 pb-7 pt-2 border-t border-[#E2EDE2] bg-[#FAFBF9] space-y-4 animate-fadeIn">
                    {/* A. Schematic Flow Header */}
                    <div className="p-4 rounded-xl bg-white border border-[#D8E6D7] shadow-2xs space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-[#6B8B74] uppercase tracking-wider text-[10px] font-bold">
                          Visual Schematic:
                        </span>
                        <span className="text-[#005b32] font-semibold text-[11px] bg-[#E8F5E9] px-2.5 py-0.5 rounded-md border border-[#C8E6C9]">
                          {act.blueprint.formula}
                        </span>
                      </div>

                      {/* Visual Node Diagram */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                        {act.blueprint.nodes.map((node, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-xl border border-[#D8E6D7] bg-[#F4F7F4] flex items-center gap-3 shadow-2xs relative overflow-hidden"
                          >
                            <div
                              className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 shadow-xs"
                              style={{ backgroundColor: `${node.color}15`, color: node.color }}
                            >
                              {node.symbol}
                            </div>
                            <div className="min-w-0">
                              <span className="text-[10px] font-mono uppercase font-bold tracking-wider block" style={{ color: node.color }}>
                                {node.badge}
                              </span>
                              <div className="font-sans text-sm font-bold text-[#0F2417] leading-tight">
                                {node.label}
                              </div>
                              <div className="text-[11px] text-[#4A6B53] font-sans leading-tight pt-0.5">
                                {node.role}
                              </div>
                            </div>
                            {i < act.blueprint.nodes.length - 1 && (
                              <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10">
                                <div className="w-4 h-4 rounded-full bg-white border border-[#D8E6D7] flex items-center justify-center text-[#6B8B74] shadow-2xs">
                                  <ArrowRight className="w-2.5 h-2.5" />
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* B. Side-by-Side Visual Contrast (What Fails vs What Works) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* The Trap */}
                      <div className="p-3.5 rounded-xl bg-[#FFFDF7] border border-[#FED7AA] space-y-1.5 shadow-2xs">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#C2410C]">
                          <XCircle className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
                          <span>{act.blueprint.contrast.badTag}</span>
                        </div>
                        <div className="font-sans font-medium text-xs sm:text-sm text-[#7C2D12] italic bg-white p-2 rounded-lg border border-[#FED7AA]">
                          {act.blueprint.contrast.badExample}
                        </div>
                        <div className="text-[11px] text-[#9A3412] leading-relaxed">
                          <strong>Why it fails:</strong> {act.blueprint.contrast.badReason}
                        </div>
                      </div>

                      {/* The Solution */}
                      <div className="p-3.5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-1.5 shadow-2xs">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                          <span>{act.blueprint.contrast.goodTag}</span>
                        </div>
                        <div className="font-sans font-medium text-xs sm:text-sm text-[#14532D] italic bg-white p-2 rounded-lg border border-[#BBF7D0]">
                          {act.blueprint.contrast.goodExample}
                        </div>
                        <div className="text-[11px] text-[#166534] leading-relaxed">
                          <strong>Why it works:</strong> {act.blueprint.contrast.goodReason}
                        </div>
                      </div>
                    </div>

                    {/* C. Punchy Rule + Launch CTA */}
                    <div className="p-3 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#005b32] font-semibold">
                        <Zap className="w-4 h-4 text-[#005b32] shrink-0" />
                        <span><strong>Rule:</strong> {act.blueprint.rulePunch}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          sound.playClick();
                          onLaunchAct(act.id);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold text-white bg-[#005b32] hover:bg-[#248b46] transition-all cursor-pointer shadow-2xs shrink-0 self-end sm:self-auto"
                      >
                        <span>Launch Lab</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
