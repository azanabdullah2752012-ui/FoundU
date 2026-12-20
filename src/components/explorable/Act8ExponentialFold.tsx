import React, { useState } from 'react';
import { Layers, Rocket } from 'lucide-react';
import { sound } from '../../utils/sound';

type Phase = 'paper' | 'chessboard' | 'halflife';

export const Act8ExponentialFold: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('paper');

  // Phase 1: Paper Folds (0 to 42)
  const [folds, setFolds] = useState<number>(10);
  const layers = Math.pow(2, folds);
  // Each sheet = 0.1 mm = 0.0001 meters
  const thicknessMeters = layers * 0.0001;

  const getFoldMilestone = (f: number): { label: string; comparison: string } => {
    if (f === 0) return { label: 'Single Sheet', comparison: '0.1 mm (Standard paper)' };
    if (f < 7) return { label: 'Pocket Size', comparison: `${(Math.pow(2, f) * 0.1).toFixed(1)} mm` };
    if (f < 14) return { label: 'Book Height', comparison: `${(Math.pow(2, f) * 0.01).toFixed(1)} cm (Thick encyclopaedia)` };
    if (f < 20) return { label: 'Human Height', comparison: `${(Math.pow(2, f) * 0.0001).toFixed(1)} meters (A 2-story building)` };
    if (f < 24) return { label: 'Skyscraper', comparison: '838 meters (Taller than the Burj Khalifa)' };
    if (f < 30) return { label: 'Troposphere / Jets', comparison: '10,700 meters (Higher than Mt. Everest & airliner cruising)' };
    if (f < 35) return { label: 'Outer Space / Satellite', comparison: '107 km (Crossing the Kármán line into space)' };
    return { label: 'The Moon!', comparison: '384,400+ km (Reaches the surface of the Moon!)' };
  };

  const milestone = getFoldMilestone(folds);

  // Phase 2: Chessboard Square (1 to 64)
  const [squareIdx, setSquareIdx] = useState<number>(16);

  // Phase 3: Half-Life Decay Steps (0 to 6)
  const [halfLifeSteps, setHalfLifeSteps] = useState<number>(2);
  const remainingPercent = (100 * Math.pow(0.5, halfLifeSteps)).toFixed(1);

  return (
    <div className="studio-plate p-6 sm:p-8 space-y-6">
      {/* Header & Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#D8E6D7]">
        <div>
          <span className="text-xs meta-stamp text-[#248b46]">
            Act VIII · Compounding Scale &amp; Powers of Two
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2417] mt-0.5">
            The Exponential Fold &amp; Chessboard Scale
          </h2>
        </div>

        <div className="flex items-center gap-1 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs meta-stamp self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('paper');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'paper'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: 42 Folds to the Moon
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('chessboard');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'chessboard'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: The Chessboard Grain
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('halflife');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'halflife'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 3: Half-Life Decay
          </button>
        </div>
      </div>

      {/* PHASE 1: PAPER FOLDS TO THE MOON */}
      {activePhase === 'paper' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs meta-stamp text-[#3D5947]">
              Every fold doubles the thickness: 2^{folds} = {layers.toLocaleString()} layers
            </span>
            <div className="font-mono text-xs font-bold px-3.5 py-1.5 bg-white border border-[#D8E6D7] rounded-xl shadow-2xs">
              <span className="text-[#005b32]">{folds} Folds: </span>
              <span className="text-[#E76F51]">
                {thicknessMeters < 1
                  ? `${(thicknessMeters * 100).toFixed(1)} cm`
                  : thicknessMeters < 1000
                  ? `${thicknessMeters.toFixed(1)} m`
                  : `${(thicknessMeters / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })} km`}
              </span>
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 overflow-hidden select-none shadow-inner space-y-4">
            {/* Visual Milestone Card */}
            <div className="p-4 bg-white rounded-xl border border-[#D8E6D7] flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E8F5E9] text-[#005b32] flex items-center justify-center font-mono font-bold text-sm">
                  {folds}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F2417] flex items-center gap-1.5">
                    {milestone.label}
                    {folds >= 42 && <Rocket className="w-4 h-4 text-[#E76F51]" />}
                  </div>
                  <div className="text-xs text-[#3D5947]">{milestone.comparison}</div>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-[#005b32]">2^{folds} sheets</span>
            </div>

            {/* Slider 0 to 42 folds */}
            <div className="space-y-1 pt-2">
              <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                <span>0 Folds (Sheet)</span>
                <span>23 Folds (Burj Khalifa)</span>
                <span>30 Folds (Space)</span>
                <span className="text-[#005b32] font-bold">42 Folds (Moon)</span>
              </div>
              <input
                type="range"
                min="0"
                max="42"
                value={folds}
                onChange={(e) => {
                  const f = Number(e.target.value);
                  setFolds(f);
                  if (f >= 42) sound.playChime();
                  else sound.playClick(240 + f * 10);
                }}
                className="w-full h-2.5 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                aria-label="Folds slider"
              />
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: THE CHESSBOARD GRAIN */}
      {activePhase === 'chessboard' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">The Emperor's Reward: Double the grains on each of the 64 squares</span>
            <span className="font-mono text-xs font-bold text-[#005b32]">
              Square {squareIdx} of 64: 2^{squareIdx - 1} grains
            </span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 overflow-hidden select-none shadow-inner space-y-4">
            {/* Visual Scale Display */}
            <div className="bg-white p-4 rounded-xl border border-[#D8E6D7] font-mono text-xs space-y-2 shadow-2xs">
              <div className="text-[#3D5947]">Grains on Square {squareIdx}:</div>
              <div className="text-xl sm:text-2xl font-black text-[#005b32]">
                {squareIdx <= 53
                  ? Math.pow(2, squareIdx - 1).toLocaleString()
                  : BigInt(2 ** 10 * 2 ** 10 * 2 ** (squareIdx - 21)).toString()}
              </div>
              <div className="text-[11px] text-[#6B8B74]">
                {squareIdx <= 4 && 'A pinch of rice (easily fits in fingers)'}
                {squareIdx > 4 && squareIdx <= 10 && 'A handful of rice (~512 grains)'}
                {squareIdx > 10 && squareIdx <= 18 && 'Multiple kilograms / sacks of grain'}
                {squareIdx > 18 && squareIdx <= 30 && 'Freight shipping containers & trainloads of grain'}
                {squareIdx > 30 && squareIdx <= 45 && 'Surpasses the entire annual harvest of the Roman Empire'}
                {squareIdx > 45 && '18.4 Quintillion Grains: covers the entire planet Earth in a meter-deep mountain of rice!'}
              </div>
            </div>

            {/* Square selector slider */}
            <div className="space-y-1 pt-2">
              <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                <span>Square 1 (1 grain)</span>
                <span>Square 32 (Cargo Ships)</span>
                <span className="text-[#005b32] font-bold">Square 64 (Whole Earth)</span>
              </div>
              <input
                type="range"
                min="1"
                max="64"
                value={squareIdx}
                onChange={(e) => {
                  const s = Number(e.target.value);
                  setSquareIdx(s);
                  sound.playClick(240 + s * 5);
                  if (s === 64) sound.playChime();
                }}
                className="w-full h-2.5 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                aria-label="Chessboard square"
              />
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: EXPONENTIAL DECAY (HALF-LIFE) */}
      {activePhase === 'halflife' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Inverse Exponential: Multiplying by ½ repeatedly (Radioactive decay &amp; Pharmacology)</span>
            <span className="font-mono text-xs font-bold text-[#E76F51]">
              Remaining: {remainingPercent}% after {halfLifeSteps} Half-Lives
            </span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 overflow-hidden select-none shadow-inner space-y-4">
            {/* Visual Decay Bar */}
            <div className="h-10 w-full bg-white border border-[#D8E6D7] rounded-xl overflow-hidden flex shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-[#248b46] to-[#40ab5d] transition-all duration-300 flex items-center justify-center font-mono text-xs font-bold text-white"
                style={{ width: `${remainingPercent}%` }}
              >
                {remainingPercent}%
              </div>
            </div>

            {/* Half-Life Step Buttons */}
            <div className="flex items-center justify-between pt-2 border-t border-[#D8E6D7]">
              <span className="text-xs meta-stamp text-[#3D5947]">Half-Life Generations:</span>
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3, 4, 5, 6].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => {
                      sound.playClick(300 + h * 30);
                      setHalfLifeSteps(h);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      halfLifeSteps === h
                        ? 'bg-[#005b32] text-white shadow-xs'
                        : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                    }`}
                  >
                    t={h}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Layers className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">The Limits of Linear Thinking:</strong> The human brain evolved to track linear speeds (walking, running, throwing a spear). When faced with geometric multiplication ($2^x$), our intuition underestimates scale by millions of orders of magnitude. Understanding exponential growth is the superpower of modern mathematics.
        </p>
      </div>
    </div>
  );
};
