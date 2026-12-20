import React, { useState } from 'react';
import { Check, Scale, RotateCcw, Minus, Divide } from 'lucide-react';
import { sound } from '../../utils/sound';

type Phase = 'additive' | 'multiplicative' | 'twosided';

export const Act4BalanceScale: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('additive');

  // Mode: 'solve' (algebra balance operations) vs 'test' (weight exploration)
  const [interactMode, setInteractMode] = useState<'solve' | 'test'>('solve');

  // Phase 1: Additive (x + 3 = 7)
  const [phase1Step, setPhase1Step] = useState<number>(0); // 0: initial, 1: subtracted 3 (x = 4)
  const [guess1, setGuess1] = useState<number>(1);
  const target1 = 4;
  const isBalanced1 = guess1 === target1;
  const tilt1 = isBalanced1 ? 0 : guess1 > target1 ? -6 : 6;

  // Phase 2: Multiplicative (2x = 8)
  const [phase2Step, setPhase2Step] = useState<number>(0); // 0: 2x = 8, 1: divided by 2 (x = 4)
  const [guess2, setGuess2] = useState<number>(2);
  const target2 = 4;
  const isBalanced2 = guess2 === target2;
  const tilt2 = isBalanced2 ? 0 : guess2 > target2 ? -6 : 6;

  // Phase 3: Two-sided variables (2x + 1 = x + 4)
  const [phase3Step, setPhase3Step] = useState<number>(0); // 0: 2x+1 = x+4, 1: x+1 = 4 (-x), 2: x = 3 (-1)
  const [guess3, setGuess3] = useState<number>(1);
  const target3 = 3;
  const isBalanced3 = guess3 === target3;
  const tilt3 = isBalanced3 ? 0 : guess3 > target3 ? -6 : 6;

  const handleGuess = (phase: Phase, val: number) => {
    if (phase === 'additive') {
      setGuess1(val);
      if (val === target1) {
        sound.playChime();
      } else {
        sound.playThud();
      }
    } else if (phase === 'multiplicative') {
      setGuess2(val);
      if (val === target2) {
        sound.playChime();
      } else {
        sound.playThud();
      }
    } else {
      setGuess3(val);
      if (val === target3) {
        sound.playChime();
      } else {
        sound.playThud();
      }
    }
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Phase Switcher Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#005b32]">
          Interactive Equation Steps:
        </div>

        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('additive');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'additive'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: Addition (x + 3 = 7)
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('multiplicative');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'multiplicative'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: Multiplication (2x = 8)
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('twosided');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'twosided'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 3: Dual Variables (2x + 1 = x + 4)
          </button>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <span className="text-xs text-[#3D5947]">
          The Golden Rule: Whatever you do to one side, do the exact same thing to the other side to keep it balanced.
        </span>
        <div className="flex items-center gap-1 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-lg text-xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setInteractMode('solve');
            }}
            className={`px-3 py-1 rounded cursor-pointer font-bold transition-all ${
              interactMode === 'solve' ? 'bg-[#005b32] text-white shadow-2xs' : 'text-[#3D5947]'
            }`}
          >
            Step-by-Step Moves
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setInteractMode('test');
            }}
            className={`px-3 py-1 rounded cursor-pointer font-bold transition-all ${
              interactMode === 'test' ? 'bg-[#005b32] text-white shadow-2xs' : 'text-[#3D5947]'
            }`}
          >
            Manual Testing
          </button>
        </div>
      </div>

      {/* =========================================================================
          PHASE 1: ADDITIVE SCALE (x + 3 = 7)
      ========================================================================= */}
      {activePhase === 'additive' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">
              {phase1Step === 0 ? 'Left Pan holds Mystery Box [x] + 3 weights. Right Pan holds 7 weights.' : 'Equilibrium isolated: [x] = 4 weights.'}
            </span>
            <span className="font-bold text-[#0F2417] font-mono text-sm">
              {phase1Step === 0 ? 'x + 3 = 7' : 'x = 4'}
            </span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 flex flex-col items-center justify-center select-none shadow-inner">
            <svg viewBox="0 0 380 180" className="w-full max-w-md h-auto">
              {/* Stand */}
              <path d="M 190 35 L 190 150 M 140 150 L 240 150" stroke="#0F2417" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="190" cy="35" r="5.5" fill="#E9A03F" />

              {/* Tilting Crossbeam */}
              <g transform={`rotate(${interactMode === 'solve' ? 0 : tilt1} 190 35)`} className="transition-transform duration-300 ease-out">
                <line
                  x1="50"
                  y1="35"
                  x2="330"
                  y2="35"
                  stroke={interactMode === 'solve' || isBalanced1 ? '#248b46' : '#0F2417'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Left Pan */}
                <line x1="70" y1="35" x2="45" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <line x1="70" y1="35" x2="95" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <rect x="35" y="95" width="70" height="7" rx="3" fill="#EDF3ED" stroke="#D8E6D7" strokeWidth="1" />
                
                <g transform="translate(46, 68)">
                  {/* Mystery Box [x] */}
                  <rect width="24" height="24" rx="4" fill="#005b32" />
                  <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="monospace">x</text>
                  
                  {/* +3 Weight Block (dissolves if subtracted) */}
                  {phase1Step === 0 && (
                    <g className="transition-opacity duration-300">
                      <rect x="28" y="6" width="22" height="18" rx="3" fill="#FFF8E7" stroke="#E9A03F" strokeWidth="1.5" />
                      <text x="39" y="19" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="bold" fontFamily="monospace">+3</text>
                    </g>
                  )}
                </g>

                {/* Right Pan */}
                <line x1="310" y1="35" x2="285" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <line x1="310" y1="35" x2="335" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <rect x="275" y="95" width="70" height="7" rx="3" fill="#EDF3ED" stroke="#D8E6D7" strokeWidth="1" />
                
                <g transform="translate(295, 68)">
                  <rect width="30" height="24" rx="4" fill="#FFF8E7" stroke="#E9A03F" strokeWidth="2" />
                  <text x="15" y="17" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="bold" fontFamily="monospace">
                    {phase1Step === 0 ? '7' : '4'}
                  </text>
                </g>
              </g>
            </svg>

            {/* Status Feedback */}
            <div className="mt-4 text-center font-mono text-xs sm:text-sm">
              {interactMode === 'solve' ? (
                phase1Step === 1 ? (
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] font-bold shadow-xs">
                    <Check className="w-4 h-4 text-[#248b46]" />
                    <span>Balanced! Took 3 off both sides &rarr; x = 4</span>
                  </div>
                ) : (
                  <span className="text-[#3D5947]">The scale is balanced. Take 3 off both sides to find what x weighs!</span>
                )
              ) : (
                isBalanced1 ? (
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] font-bold shadow-xs">
                    <Check className="w-4 h-4 text-[#248b46]" />
                    <span>Balanced! Left side (4 + 3) = Right side (7)</span>
                  </div>
                ) : (
                  <div className="text-[#3D5947]">
                    Left Pan ({guess1 + 3}) {guess1 + 3 > 7 ? 'is heavier than' : 'is lighter than'} Right Pan (7)
                  </div>
                )
              )}
            </div>
          </div>

          {/* Controls depending on mode */}
          {interactMode === 'solve' ? (
            <div className="flex items-center justify-center gap-3 pt-2 border-t border-[#D8E6D7]">
              {phase1Step === 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    sound.playSnap();
                    setTimeout(() => sound.playChime(), 150);
                    setPhase1Step(1);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white font-mono text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-2"
                >
                  <Minus className="w-4 h-4" />
                  <span>Subtract 3 from Both Pans (-3)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setPhase1Step(0);
                  }}
                  className="px-4 py-2 rounded-xl bg-white border border-[#D8E6D7] hover:border-[#005b32] text-[#0F2417] font-mono text-xs font-bold transition-all cursor-pointer shadow-2xs flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to x + 3 = 7</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 pt-2 border-t border-[#D8E6D7] font-mono">
              <span className="text-xs text-[#3D5947]">Test weight for x:</span>
              {[1, 2, 3, 4, 5, 6].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => handleGuess('additive', w)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    guess1 === w
                      ? isBalanced1
                        ? 'bg-[#005b32] text-white shadow-xs'
                        : 'bg-[#DC2626] text-white shadow-xs'
                      : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                  }`}
                >
                  x = {w}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          PHASE 2: MULTIPLICATIVE SCALE (2x = 8)
      ========================================================================= */}
      {activePhase === 'multiplicative' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">
              {phase2Step === 0 ? 'Left Pan holds 2 mystery boxes [x][x]. Right Pan holds 8 weights.' : 'Equilibrium isolated: [x] = 4 weights.'}
            </span>
            <span className="font-bold text-[#0F2417] font-mono text-sm">
              {phase2Step === 0 ? '2x = 8' : 'x = 4'}
            </span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 flex flex-col items-center justify-center select-none shadow-inner">
            <svg viewBox="0 0 380 180" className="w-full max-w-md h-auto">
              <path d="M 190 35 L 190 150 M 140 150 L 240 150" stroke="#0F2417" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="190" cy="35" r="5.5" fill="#E9A03F" />

              <g transform={`rotate(${interactMode === 'solve' ? 0 : tilt2} 190 35)`} className="transition-transform duration-300 ease-out">
                <line
                  x1="50"
                  y1="35"
                  x2="330"
                  y2="35"
                  stroke={interactMode === 'solve' || isBalanced2 ? '#248b46' : '#0F2417'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Left Pan */}
                <line x1="70" y1="35" x2="45" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <line x1="70" y1="35" x2="95" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <rect x="35" y="95" width="70" height="7" rx="3" fill="#EDF3ED" stroke="#D8E6D7" strokeWidth="1" />
                
                <g transform="translate(44, 68)">
                  <rect width="22" height="24" rx="4" fill="#005b32" />
                  <text x="11" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">x</text>
                  {phase2Step === 0 && (
                    <g transform="translate(26, 0)">
                      <rect width="22" height="24" rx="4" fill="#005b32" />
                      <text x="11" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">x</text>
                    </g>
                  )}
                </g>

                {/* Right Pan */}
                <line x1="310" y1="35" x2="285" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <line x1="310" y1="35" x2="335" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <rect x="275" y="95" width="70" height="7" rx="3" fill="#EDF3ED" stroke="#D8E6D7" strokeWidth="1" />
                
                <g transform="translate(295, 68)">
                  <rect width="30" height="24" rx="4" fill="#FFF8E7" stroke="#E9A03F" strokeWidth="2" />
                  <text x="15" y="17" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="bold" fontFamily="monospace">
                    {phase2Step === 0 ? '8' : '4'}
                  </text>
                </g>
              </g>
            </svg>

            <div className="mt-4 text-center font-mono text-xs sm:text-sm">
              {interactMode === 'solve' ? (
                phase2Step === 1 ? (
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] font-bold shadow-xs">
                    <Check className="w-4 h-4 text-[#248b46]" />
                    <span>Balanced! Cut both sides in half: 2x &divide; 2 = 8 &divide; 2 &rarr; x = 4</span>
                  </div>
                ) : (
                  <span className="text-[#3D5947]">2 mystery boxes weigh 8. Cut both sides in half to find what 1 box weighs!</span>
                )
              ) : (
                isBalanced2 ? (
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] font-bold shadow-xs">
                    <Check className="w-4 h-4 text-[#248b46]" />
                    <span>Balanced! Two 4s equal 8: 2(4) = 8</span>
                  </div>
                ) : (
                  <div className="text-[#3D5947]">
                    Left Pan ({2 * guess2}) {2 * guess2 > 8 ? 'is heavier than' : 'is lighter than'} Right Pan (8)
                  </div>
                )
              )}
            </div>
          </div>

          {interactMode === 'solve' ? (
            <div className="flex items-center justify-center gap-3 pt-2 border-t border-[#D8E6D7]">
              {phase2Step === 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    sound.playSnap();
                    setTimeout(() => sound.playChime(), 150);
                    setPhase2Step(1);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white font-mono text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-2"
                >
                  <Divide className="w-4 h-4" />
                  <span>Divide Both Pans by 2 (&divide; 2)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setPhase2Step(0);
                  }}
                  className="px-4 py-2 rounded-xl bg-white border border-[#D8E6D7] hover:border-[#005b32] text-[#0F2417] font-mono text-xs font-bold transition-all cursor-pointer shadow-2xs flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to 2x = 8</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 pt-2 border-t border-[#D8E6D7] font-mono">
              <span className="text-xs text-[#3D5947]">Test weight for x:</span>
              {[1, 2, 3, 4, 5, 6].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => handleGuess('multiplicative', w)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    guess2 === w
                      ? isBalanced2
                        ? 'bg-[#005b32] text-white shadow-xs'
                        : 'bg-[#DC2626] text-white shadow-xs'
                      : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                  }`}
                >
                  x = {w}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          PHASE 3: DUAL VARIABLES (2x + 1 = x + 4)
      ========================================================================= */}
      {activePhase === 'twosided' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">
              {phase3Step === 0 && 'Both pans have mystery boxes! Remove one box from each side.'}
              {phase3Step === 1 && 'Removed [x] from both sides &rarr; Now take 1 off both sides!'}
              {phase3Step === 2 && 'Solved! One mystery box weighs 3.'}
            </span>
            <span className="font-bold text-[#0F2417] font-mono text-sm">
              {phase3Step === 0 && '2x + 1 = x + 4'}
              {phase3Step === 1 && 'x + 1 = 4'}
              {phase3Step === 2 && 'x = 3'}
            </span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 flex flex-col items-center justify-center select-none shadow-inner">
            <svg viewBox="0 0 380 180" className="w-full max-w-md h-auto">
              <path d="M 190 35 L 190 150 M 140 150 L 240 150" stroke="#0F2417" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="190" cy="35" r="5.5" fill="#E9A03F" />

              <g transform={`rotate(${interactMode === 'solve' ? 0 : tilt3} 190 35)`} className="transition-transform duration-300 ease-out">
                <line
                  x1="50"
                  y1="35"
                  x2="330"
                  y2="35"
                  stroke={interactMode === 'solve' || isBalanced3 ? '#248b46' : '#0F2417'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Left Pan */}
                <line x1="70" y1="35" x2="45" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <line x1="70" y1="35" x2="95" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <rect x="35" y="95" width="70" height="7" rx="3" fill="#EDF3ED" stroke="#D8E6D7" strokeWidth="1" />
                
                <g transform="translate(42, 68)">
                  <rect width="20" height="24" rx="4" fill="#005b32" />
                  <text x="10" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">x</text>
                  {phase3Step === 0 && (
                    <g transform="translate(22, 0)">
                      <rect width="20" height="24" rx="4" fill="#005b32" />
                      <text x="10" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">x</text>
                    </g>
                  )}
                  {phase3Step < 2 && (
                    <g transform={`translate(${phase3Step === 0 ? 44 : 24}, 4)`}>
                      <rect width="18" height="20" rx="3" fill="#FFF8E7" stroke="#E9A03F" strokeWidth="1.5" />
                      <text x="9" y="14" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="bold" fontFamily="monospace">+1</text>
                    </g>
                  )}
                </g>

                {/* Right Pan */}
                <line x1="310" y1="35" x2="285" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <line x1="310" y1="35" x2="335" y2="95" stroke="#6B8B74" strokeWidth="1.5" />
                <rect x="275" y="95" width="70" height="7" rx="3" fill="#EDF3ED" stroke="#D8E6D7" strokeWidth="1" />
                
                <g transform="translate(285, 68)">
                  {phase3Step === 0 && (
                    <g>
                      <rect width="20" height="24" rx="4" fill="#005b32" />
                      <text x="10" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">x</text>
                    </g>
                  )}
                  <g transform={`translate(${phase3Step === 0 ? 24 : 10}, 0)`}>
                    <rect width="28" height="24" rx="4" fill="#FFF8E7" stroke="#E9A03F" strokeWidth="2" />
                    <text x="14" y="17" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="bold" fontFamily="monospace">
                      {phase3Step === 0 ? '4' : phase3Step === 1 ? '4' : '3'}
                    </text>
                  </g>
                </g>
              </g>
            </svg>

            <div className="mt-4 text-center font-mono text-xs sm:text-sm">
              {interactMode === 'solve' ? (
                phase3Step === 2 ? (
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] font-bold shadow-xs">
                    <Check className="w-4 h-4 text-[#248b46]" />
                    <span>Solved! 2(3) + 1 = 3 + 4 = 7 &rarr; x = 3</span>
                  </div>
                ) : (
                  <span className="text-[#3D5947]">Keep the scale balanced by doing the same thing to both sides.</span>
                )
              ) : (
                isBalanced3 ? (
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] font-bold shadow-xs">
                    <Check className="w-4 h-4 text-[#248b46]" />
                    <span>Balanced! Left side (2*3 + 1 = 7) = Right side (3 + 4 = 7)</span>
                  </div>
                ) : (
                  <div className="text-[#3D5947]">
                    Left Pan ({2 * guess3 + 1}) {2 * guess3 + 1 > guess3 + 4 ? 'is heavier than' : 'is lighter than'} Right Pan ({guess3 + 4})
                  </div>
                )
              )}
            </div>
          </div>

          {interactMode === 'solve' ? (
            <div className="flex items-center justify-center gap-3 pt-2 border-t border-[#D8E6D7]">
              {phase3Step === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playSnap();
                    setPhase3Step(1);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white font-mono text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-2"
                >
                  <Minus className="w-4 h-4" />
                  <span>Step 1: Remove [x] from Both Pans (-x)</span>
                </button>
              )}
              {phase3Step === 1 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playSnap();
                    setTimeout(() => sound.playChime(), 150);
                    setPhase3Step(2);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white font-mono text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-2"
                >
                  <Minus className="w-4 h-4" />
                  <span>Step 2: Remove 1 Weight from Both Pans (-1)</span>
                </button>
              )}
              {phase3Step === 2 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setPhase3Step(0);
                  }}
                  className="px-4 py-2 rounded-xl bg-white border border-[#D8E6D7] hover:border-[#005b32] text-[#0F2417] font-mono text-xs font-bold transition-all cursor-pointer shadow-2xs flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to 2x + 1 = x + 4</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 pt-2 border-t border-[#D8E6D7] font-mono">
              <span className="text-xs text-[#3D5947]">Test weight for x:</span>
              {[1, 2, 3, 4, 5].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => handleGuess('twosided', w)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    guess3 === w
                      ? isBalanced3
                        ? 'bg-[#005b32] text-white shadow-xs'
                        : 'bg-[#DC2626] text-white shadow-xs'
                      : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                  }`}
                >
                  x = {w}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Scale className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">The Seesaw Rule:</strong> An equals sign ($=$) just means &ldquo;both sides are evenly balanced.&rdquo; Whatever you take away or divide on the left side, you MUST do on the right side to keep the seesaw level!
        </p>
      </div>
    </div>
  );
};
