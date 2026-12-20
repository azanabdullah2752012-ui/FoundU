import React, { useState } from 'react';
import { Sparkles, Check, X } from 'lucide-react';
import { sound } from '../../utils/sound';

type Phase = 'synchronous' | 'impostor' | 'repeating';

interface ImpostorQuestion {
  prompt: string;
  options: { label: string; isCorrectImpostor: boolean; explanation: string }[];
}

const IMPOSTOR_PUZZLES: ImpostorQuestion[] = [
  {
    prompt: 'Two of these represent the exact same physical amount. One is an impostor:',
    options: [
      { label: 'Fraction: ⅖', isCorrectImpostor: false, explanation: '⅖ equals 0.40 (40%)' },
      { label: 'Decimal: 0.40', isCorrectImpostor: false, explanation: '0.40 equals ⅖ (40%)' },
      { label: 'Percentage: 45%', isCorrectImpostor: true, explanation: '45% is greater than 40%! The true match is 40%.' },
    ],
  },
  {
    prompt: 'Find the representation that does NOT equal the other two:',
    options: [
      { label: 'Fraction: ¾', isCorrectImpostor: false, explanation: '¾ equals 0.75 (75%)' },
      { label: 'Decimal: 0.70', isCorrectImpostor: true, explanation: '0.70 is only 70%! ¾ equals 0.75.' },
      { label: 'Percentage: 75%', isCorrectImpostor: false, explanation: '75% equals ¾ (0.75)' },
    ],
  },
  {
    prompt: 'Spot the mismatched value:',
    options: [
      { label: 'Decimal: 0.20', isCorrectImpostor: false, explanation: '0.20 equals ⅕ (20%)' },
      { label: 'Percentage: 20%', isCorrectImpostor: false, explanation: '20% equals ⅕ (0.20)' },
      { label: 'Fraction: ½', isCorrectImpostor: true, explanation: '½ is 50%! The true fraction for 20% is ⅕.' },
    ],
  },
];

export const Act3TripleLens: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('synchronous');

  // Phase 1: Synchronous Slider Value
  const [percent, setPercent] = useState<number>(75);

  // Phase 2: Impostor Puzzle State
  const [puzzleIndex, setPuzzleIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const currentPuzzle = IMPOSTOR_PUZZLES[puzzleIndex];

  // Phase 3: Infinite Subdivision Depth
  const [infiniteDepth, setInfiniteDepth] = useState<number>(1);

  const decimalVal = (percent / 100).toFixed(2);
  const tenths = Math.floor(percent / 10);
  const hundredthsRem = percent % 10;

  const getSimplestFraction = (p: number): { num: number; den: number } => {
    if (p === 0) return { num: 0, den: 1 };
    if (p === 100) return { num: 1, den: 1 };
    if (p === 50) return { num: 1, den: 2 };
    if (p === 25) return { num: 1, den: 4 };
    if (p === 75) return { num: 3, den: 4 };
    if (p === 20) return { num: 1, den: 5 };
    if (p === 40) return { num: 2, den: 5 };
    if (p === 60) return { num: 3, den: 5 };
    if (p === 80) return { num: 4, den: 5 };
    if (p % 10 === 0) return { num: p / 10, den: 10 };
    return { num: p, den: 100 };
  };

  const fraction = getSimplestFraction(percent);

  return (
    <div className="space-y-6 pt-2">
      {/* Header & Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#005b32]">
          Equivalence Modes:
        </div>

        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('synchronous');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'synchronous'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: 3-Lens Morph
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('impostor');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'impostor'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: Spot Impostor
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('repeating');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'repeating'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 3: Infinite Decimals
          </button>
        </div>
      </div>

      {/* PHASE 1: SYNCHRONOUS 3-LENS MORPH */}
      {activePhase === 'synchronous' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs meta-stamp text-[#3D5947]">
              Scrub the value to witness all 3 notations deform in unison
            </span>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#D8E6D7] font-mono text-xs font-bold shadow-2xs">
              <span className="text-[#248b46]">{fraction.num}/{fraction.den}</span>
              <span className="text-[#6B8B74]">=</span>
              <span className="text-[#2563EB]">{decimalVal}</span>
              <span className="text-[#6B8B74]">=</span>
              <span className="text-[#E76F51]">{percent}%</span>
            </div>
          </div>

          {/* 3 Lenses Grid with 3 Distinct Harmonious Colors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Lens 1: Fraction in Deep Jade */}
            <div className="p-5 rounded-2xl bg-white border border-[#D8E6D7] flex flex-col justify-between space-y-4 shadow-xs hover:border-[#248b46] transition-colors">
              <div>
                <div className="text-[11px] meta-stamp text-[#248b46] font-bold">Lens 1 · Fraction</div>
                <div className="font-mono text-3xl font-black text-[#005b32] mt-1">{fraction.num}/{fraction.den}</div>
                <div className="text-xs text-[#3D5947] mt-0.5">{fraction.num} parts out of {fraction.den}</div>
              </div>
              <div className="h-10 w-full flex rounded-lg border border-[#D8E6D7] bg-[#EDF3ED] p-1 gap-1 overflow-hidden">
                {Array.from({ length: fraction.den }, (_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-full rounded-2xs transition-colors duration-150 ${
                      i < fraction.num ? 'bg-[#248b46]' : 'bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Lens 2: Decimal in Royal Azure Blue */}
            <div className="p-5 rounded-2xl bg-white border border-[#D8E6D7] flex flex-col justify-between space-y-4 shadow-xs hover:border-[#2563EB] transition-colors">
              <div>
                <div className="text-[11px] meta-stamp text-[#2563EB] font-bold">Lens 2 · Decimal</div>
                <div className="font-mono text-3xl font-black text-[#1D4ED8] mt-1">{decimalVal}</div>
                <div className="text-xs text-[#3D5947] mt-0.5">{tenths} tenths + {hundredthsRem} singles</div>
              </div>
              <div className="h-10 w-full grid grid-cols-10 gap-0.5 p-1 bg-[#DBEAFE]/40 border border-[#93C5FD] rounded-lg">
                {Array.from({ length: 10 }, (_, col) => (
                  <div
                    key={col}
                    className={`h-full rounded-2xs transition-colors ${
                      col < tenths
                        ? 'bg-[#2563EB]'
                        : col === tenths && hundredthsRem > 0
                        ? 'bg-[#60A5FA]'
                        : 'bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Lens 3: Percentage in Sunset Coral */}
            <div className="p-5 rounded-2xl bg-white border border-[#D8E6D7] flex flex-col justify-between space-y-4 shadow-xs hover:border-[#E76F51] transition-colors">
              <div>
                <div className="text-[11px] meta-stamp text-[#E76F51] font-bold">Lens 3 · Percentage</div>
                <div className="font-mono text-3xl font-black text-[#E76F51] mt-1">{percent}%</div>
                <div className="text-xs text-[#3D5947] mt-0.5">{percent} units per 100</div>
              </div>
              <div className="h-10 w-full bg-[#FEE2E2]/50 border border-[#FCA5A5] rounded-lg p-1 flex">
                <div
                  className="h-full bg-[#E76F51] rounded-xs transition-all duration-75"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Slider */}
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="100"
              value={percent}
              onChange={(e) => {
                const val = Number(e.target.value);
                setPercent(val);
                sound.playClick(240 + val * 4);
              }}
              className="w-full h-2.5 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
              aria-label="Universal slider"
            />
          </div>
        </div>
      )}

      {/* PHASE 2: SPOT THE IMPOSTOR CHALLENGE */}
      {activePhase === 'impostor' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">{currentPuzzle.prompt}</span>
            <span className="text-[#0F2417] font-bold">Challenge {puzzleIndex + 1} of {IMPOSTOR_PUZZLES.length}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {currentPuzzle.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedOption(idx);
                    if (opt.isCorrectImpostor) {
                      sound.playChime();
                    } else {
                      sound.playClick(200);
                    }
                  }}
                  className={`p-5 rounded-2xl border text-left transition-all cursor-pointer font-mono ${
                    isSelected
                      ? opt.isCorrectImpostor
                        ? 'bg-[#E8F5E9] border-[#248b46] text-[#005b32] shadow-xs ring-2 ring-[#40ab5d]/30'
                        : 'bg-[#FEE2E2] border-[#EF4444] text-[#B91C1C] shadow-xs'
                      : 'bg-white border-[#D8E6D7] hover:border-[#248b46]'
                  }`}
                >
                  <div className="text-base font-black text-[#0F2417]">{opt.label}</div>
                  {isSelected && (
                    <div className="text-xs mt-2 font-sans font-medium flex items-center gap-1.5">
                      {opt.isCorrectImpostor ? (
                        <>
                          <Check className="w-4 h-4 text-[#005b32] shrink-0" />
                          <span className="text-[#005b32] font-bold">Impostor Found!</span>
                        </>
                      ) : (
                        <>
                          <X className="w-4 h-4 text-[#DC2626] shrink-0" />
                          <span className="text-[#DC2626]">These match! Keep looking.</span>
                        </>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <span className="text-xs font-mono text-[#3D5947]">
                {currentPuzzle.options[selectedOption].explanation}
              </span>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setPuzzleIndex((prev) => (prev + 1) % IMPOSTOR_PUZZLES.length);
                  setSelectedOption(null);
                }}
                className="px-4 py-2 bg-[#005b32] hover:bg-[#248b46] text-white text-xs font-mono font-bold rounded-xl cursor-pointer self-start sm:self-auto"
              >
                Next Challenge →
              </button>
            </div>
          )}
        </div>
      )}

      {/* PHASE 3: REPEATING DECIMALS INFINITE CASCADE */}
      {activePhase === 'repeating' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Why does ⅓ equal 0.3333... in base-10?</span>
            <span className="px-3 py-1 rounded-full bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] font-bold">
              ⅓ ≈ {infiniteDepth === 1 ? '0.3' : infiniteDepth === 2 ? '0.33' : '0.333'}...
            </span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-5 space-y-4 shadow-inner">
            <div className="space-y-2 text-xs text-[#3D5947]">
              <p>
                In a base-10 system, 1 whole is divided into 10 columns. When you share 10 columns among 3 people, each person receives <strong>3 columns (0.3)</strong>, leaving <strong>1 remainder column</strong>.
              </p>
              <p>
                That remaining column gets chopped into 10 smaller hundredth squares: each gets <strong>3 squares (0.03)</strong>, leaving 1 tiny square. It repeats forever:
              </p>
            </div>

            {/* Mathematical Cascade Animation with multi-color decomposition */}
            <div className="flex items-center justify-center gap-2 font-mono text-sm sm:text-base font-extrabold text-[#0F2417] bg-white p-4 rounded-xl border border-[#D8E6D7] shadow-xs">
              <span className="text-[#248b46]">⅓ = 0.3</span>
              {infiniteDepth >= 2 && <span className="text-[#2563EB]">+ 0.03</span>}
              {infiniteDepth >= 3 && <span className="text-[#E76F51]">+ 0.003</span>}
              <span className="text-[#6B8B74]">+ ...</span>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#D8E6D7]">
              <span className="text-xs meta-stamp text-[#3D5947]">Subdivision Depth:</span>
              <div className="flex items-center gap-1 font-mono text-xs">
                {[
                  { depth: 1, label: 'Tenths (0.3)' },
                  { depth: 2, label: 'Hundredths (0.33)' },
                  { depth: 3, label: 'Thousandths (0.333)' },
                ].map((d) => (
                  <button
                    key={d.depth}
                    type="button"
                    onClick={() => {
                      sound.playClick(300 + d.depth * 60);
                      setInfiniteDepth(d.depth);
                    }}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                      infiniteDepth === d.depth
                        ? 'bg-[#005b32] text-white shadow-xs'
                        : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <div>
          {activePhase === 'synchronous' && (
            <p>
              <strong className="text-[#0F2417]">Three Ways to Say the Same Thing:</strong> Think of money: ¾ of a dollar is 75 cents (0.75), which is 75%. Fractions, decimals, and percentages are just 3 different languages describing the exact same amount!
            </p>
          )}
          {activePhase === 'impostor' && (
            <p>
              <strong className="text-[#0F2417]">Spot the Fake:</strong> You don't need complicated formulas—just use the money trick! ½ is always 50 cents (0.50 or 50%). If someone claims ½ is 20%, you immediately know that's wrong!
            </p>
          )}
          {activePhase === 'repeating' && (
            <p>
              <strong className="text-[#0F2417]">Why 0.333... Goes on Forever:</strong> When you split 10 dimes between 3 friends, each friend gets 3 dimes (0.30), and 1 dime is left over. When you split that leftover penny, it keeps dividing by 3 forever!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
