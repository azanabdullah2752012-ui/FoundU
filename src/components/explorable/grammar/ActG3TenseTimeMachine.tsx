import React, { useState } from 'react';
import { Clock, Calendar } from 'lucide-react';
import { sound } from '../../../utils/sound';

type Phase = 'simple' | 'aspect';

export const ActG3TenseTimeMachine: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('simple');

  // Phase 1: Timeline Slider (-1 = Past, 0 = Present, 1 = Future)
  const [timePos, setTimePos] = useState<number>(0);

  // Phase 2: Aspect Matrix
  // Time: 'past' | 'present' | 'future'
  // Aspect: 'simple' | 'continuous' | 'perfect'
  const [aspectTime, setAspectTime] = useState<'past' | 'present' | 'future'>('present');
  const [aspectType, setAspectType] = useState<'simple' | 'continuous' | 'perfect'>('simple');

  const getSimpleTenseData = (pos: number) => {
    if (pos < 0) {
      return {
        tense: 'Past Tense',
        sentence: 'The astronaut landed on Mars.',
        subtext: 'Happened yesterday! It is completely finished and done.',
        verbForm: 'landed',
        color: '#2563EB',
      };
    }
    if (pos === 0) {
      return {
        tense: 'Present Tense',
        sentence: 'The astronaut lands on Mars.',
        subtext: 'Happening right now, this very second!',
        verbForm: 'lands',
        color: '#005b32',
      };
    }
    return {
      tense: 'Future Tense',
      sentence: 'The astronaut will land on Mars.',
      subtext: 'Has not happened yet. It is coming tomorrow!',
      verbForm: 'will land',
      color: '#E76F51',
    };
  };

  const simpleData = getSimpleTenseData(timePos);

  const ASPECT_SENTENCES: Record<string, Record<string, { sentence: string; explanation: string; visual: string }>> = {
    past: {
      simple: {
        sentence: 'I coded the program.',
        explanation: 'Simple Past: A single completed point in past time.',
        visual: 'Single Point (•)',
      },
      continuous: {
        sentence: 'I was coding the program.',
        explanation: 'Past Continuous: An ongoing, continuous stream of action in the past.',
        visual: 'Stretched Wave (~~~~)',
      },
      perfect: {
        sentence: 'I had coded the program (before the power failed).',
        explanation: 'Past Perfect: Action completed BEFORE another past event occurred.',
        visual: 'Double Step (• &rarr; •)',
      },
    },
    present: {
      simple: {
        sentence: 'I code the program.',
        explanation: 'Simple Present: A timeless habit or current regular fact.',
        visual: 'Current Anchor (•)',
      },
      continuous: {
        sentence: 'I am coding the program.',
        explanation: 'Present Continuous: Actively unfolding right at this exact microsecond.',
        visual: 'Live Pulse (⚡)',
      },
      perfect: {
        sentence: 'I have coded the program.',
        explanation: 'Present Perfect: Finished in the past, but its result directly touches the present.',
        visual: 'Bridge from Past to Now (====&gt;)',
      },
    },
    future: {
      simple: {
        sentence: 'I will code the program.',
        explanation: 'Simple Future: A point ahead on the horizon.',
        visual: 'Future Target (◎)',
      },
      continuous: {
        sentence: 'I will be coding the program.',
        explanation: 'Future Continuous: An ongoing stream that will take place tomorrow.',
        visual: 'Future Stream (~~~~&gt;)',
      },
      perfect: {
        sentence: 'I will have coded the program (by next Monday).',
        explanation: 'Future Perfect: Looking back from a future deadline to see the task complete.',
        visual: 'Future Deadline (◎ &larr; •)',
      },
    },
  };

  const activeAspect = ASPECT_SENTENCES[aspectTime][aspectType];

  return (
    <div className="space-y-6 pt-2">
      {/* Header & Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#005b32]">
          Time Modes:
        </div>

        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('simple');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'simple'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: Simple Time Slider
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('aspect');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'aspect'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: The Aspect Gear
          </button>
        </div>
      </div>

      {/* PHASE 1: SIMPLE TIME SLIDER */}
      {activePhase === 'simple' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Scrub the physical time slider to witness verb conjugation morph in real time</span>
            <div className="font-mono text-xs font-bold px-3 py-1 bg-white border border-[#D8E6D7] rounded-xl shadow-2xs" style={{ color: simpleData.color }}>
              {simpleData.tense}
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
            {/* Visual Timeline Axis */}
            <svg viewBox="0 0 500 120" className="w-full h-auto">
              {/* Main Timeline Line */}
              <line x1="40" y1="60" x2="460" y2="60" stroke="#D8E6D7" strokeWidth="3" />

              {/* Three Milestones: Past, Present (Now), Future */}
              {[
                { x: 90, label: 'PAST', desc: 'Already Happened', color: '#2563EB', active: timePos === -1 },
                { x: 250, label: 'PRESENT (NOW)', desc: 'Happening Now', color: '#005b32', active: timePos === 0 },
                { x: 410, label: 'FUTURE', desc: 'Yet to Come', color: '#E76F51', active: timePos === 1 },
              ].map((m) => (
                <g key={m.label} transform={`translate(${m.x}, 60)`}>
                  <circle cx="0" cy="0" r={m.active ? 9 : 5} fill={m.active ? m.color : '#FFFFFF'} stroke={m.color} strokeWidth="3" />
                  <text x="0" y={m.active ? -18 : -14} textAnchor="middle" fontSize={m.active ? 11 : 9} fontFamily="monospace" fontWeight="bold" fill={m.color}>
                    {m.label}
                  </text>
                  <text x="0" y="22" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#6B8B74">
                    {m.desc}
                  </text>
                </g>
              ))}
            </svg>

            {/* Generated Thought Display */}
            <div className="bg-white p-5 rounded-2xl border border-[#D8E6D7] text-center shadow-xs space-y-2">
              <span className="text-[11px] meta-stamp text-[#6B8B74] block">Your Sentence in Time</span>
              <p className="font-sans font-extrabold text-2xl sm:text-3xl text-[#0F2417]">
                The astronaut{' '}
                <span className="inline-block px-2.5 py-0.5 rounded-lg text-white font-mono font-bold mx-1 shadow-xs transition-all" style={{ backgroundColor: simpleData.color }}>
                  {simpleData.verbForm}
                </span>{' '}
                on Mars.
              </p>
              <p className="text-xs text-[#3D5947] max-w-md mx-auto pt-1">{simpleData.subtext}</p>
            </div>

            {/* Tactile Slider Control */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                <span className="text-[#2563EB] font-bold">Past (-1)</span>
                <span className="text-[#005b32] font-bold">Present (0)</span>
                <span className="text-[#E76F51] font-bold">Future (+1)</span>
              </div>
              <input
                type="range"
                min="-1"
                max="1"
                step="1"
                value={timePos}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setTimePos(val);
                  sound.playClick(320 + (val + 1) * 80);
                }}
                className="w-full h-3 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                aria-label="Tense slider"
              />
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: THE ASPECT GEAR (SIMPLE VS CONTINUOUS VS PERFECT) */}
      {activePhase === 'aspect' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Tense tells you WHEN; Aspect tells you HOW the action flows through time</span>
            <span className="font-mono text-xs font-bold text-[#005b32]">Aspect Engine</span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-5">
            {/* Gear Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Coordinate Time Selector */}
              <div className="p-3.5 bg-white rounded-xl border border-[#D8E6D7] space-y-2 shadow-2xs">
                <span className="text-xs meta-stamp text-[#005b32] font-bold block">1. Time Location (When?):</span>
                <div className="flex gap-2">
                  {(['past', 'present', 'future'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        sound.playClick(300);
                        setAspectTime(t);
                      }}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold capitalize transition-all cursor-pointer ${
                        aspectTime === t
                          ? 'bg-[#005b32] text-white shadow-xs'
                          : 'bg-[#EDF3ED] text-[#3D5947] hover:border-[#248b46]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Aspect Type Selector */}
              <div className="p-3.5 bg-white rounded-xl border border-[#D8E6D7] space-y-2 shadow-2xs">
                <span className="text-xs meta-stamp text-[#E9A03F] font-bold block">2. Aspect Flow (How?):</span>
                <div className="flex gap-2">
                  {(['simple', 'continuous', 'perfect'] as const).map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => {
                        sound.playClick(380);
                        setAspectType(a);
                      }}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold capitalize transition-all cursor-pointer ${
                        aspectType === a
                          ? 'bg-[#E9A03F] text-white shadow-xs'
                          : 'bg-[#EDF3ED] text-[#3D5947] hover:border-[#E9A03F]'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Resulting Sentence Display */}
            <div className="bg-white p-5 rounded-2xl border border-[#D8E6D7] text-center shadow-xs space-y-2">
              <div className="flex items-center justify-center gap-2 text-xs meta-stamp text-[#6B8B74]">
                <Calendar className="w-3.5 h-3.5 text-[#005b32]" />
                <span className="capitalize font-bold text-[#0F2417]">{aspectTime} {aspectType}</span>
                <span>·</span>
                <span className="font-mono text-[#005b32]">{activeAspect.visual}</span>
              </div>

              <p className="font-sans font-extrabold text-2xl sm:text-3xl text-[#0F2417] pt-1">
                &ldquo;{activeAspect.sentence}&rdquo;
              </p>

              <div className="text-xs text-[#3D5947] max-w-md mx-auto pt-1 font-sans">
                {activeAspect.explanation}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Clock className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">When Did It Happen?</strong> Tense is just time traveling in words: <strong>Past</strong> was yesterday, <strong>Present</strong> is right now, and <strong>Future</strong> is tomorrow. Helper words like &ldquo;was&rdquo; or &ldquo;have&rdquo; tell the listener if you are still busy doing it or already finished!
        </p>
      </div>
    </div>
  );
};
