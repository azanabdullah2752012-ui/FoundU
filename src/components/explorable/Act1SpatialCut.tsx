import React, { useState, useRef } from 'react';
import { Sparkles, Scissors } from 'lucide-react';
import { sound } from '../../utils/sound';

type Phase = 'bipartition' | 'tripartition' | 'triangle';

export const Act1SpatialCut: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('bipartition');

  // Phase 1: 2-way cut
  const [cutPosition, setCutPosition] = useState<number>(30);
  const [isPhase1Solved, setIsPhase1Solved] = useState<boolean>(false);

  // Phase 2: 3-way cut (two knife blades at blade1 and blade2 percent)
  const [blade1, setBlade1] = useState<number>(20);
  const [blade2, setBlade2] = useState<number>(75);
  const [isPhase2Solved, setIsPhase2Solved] = useState<boolean>(false);

  // Phase 3: Triangle shape cut
  const [triangleCut, setTriangleCut] = useState<number>(35);
  const [isPhase3Solved, setIsPhase3Solved] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Phase 1 Calculations
  const leftArea = Math.round(cutPosition);
  const rightArea = 100 - leftArea;
  const isFairBipartition = Math.abs(cutPosition - 50) <= 2;

  // Phase 2 Calculations (3 sectors)
  const part1 = Math.round(blade1);
  const part2 = Math.round(blade2 - blade1);
  const part3 = Math.round(100 - blade2);
  const isFairTripartition = Math.abs(part1 - 33) <= 2 && Math.abs(part2 - 33) <= 2 && Math.abs(part3 - 33) <= 2;

  // Phase 3 Calculations (Triangle median cut)
  const isFairTriangle = Math.abs(triangleCut - 50) <= 2;

  // Handler for Phase 1
  const handlePhase1Move = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(12, Math.min(88, rawPercent));
    setCutPosition(clamped);
    sound.playClick(280 + clamped * 3);

    if (Math.abs(clamped - 50) <= 2 && !isPhase1Solved) {
      setIsPhase1Solved(true);
      sound.playChime();
    }
  };

  // Handler for Phase 2
  const handleBladeDrag = (bladeIndex: 1 | 2, clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;

    if (bladeIndex === 1) {
      const clamped = Math.max(10, Math.min(blade2 - 12, rawPercent));
      setBlade1(clamped);
      sound.playClick(260 + clamped * 4);
    } else {
      const clamped = Math.max(blade1 + 12, Math.min(90, rawPercent));
      setBlade2(clamped);
      sound.playClick(260 + clamped * 4);
    }

    const p1 = Math.round(blade1);
    const p2 = Math.round(blade2 - blade1);
    const p3 = Math.round(100 - blade2);
    if (Math.abs(p1 - 33) <= 2 && Math.abs(p2 - 33) <= 2 && Math.abs(p3 - 33) <= 2 && !isPhase2Solved) {
      setIsPhase2Solved(true);
      sound.playChime();
    }
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Progressive Phase Stepper */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#005b32]">
          Cutting Challenges:
        </div>

        {/* 3-Stage Phase Selector */}
        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('bipartition');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'bipartition'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: Halves (½)
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('tripartition');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'tripartition'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: Thirds (⅓)
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('triangle');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'triangle'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 3: Geometry Paradox
          </button>
        </div>
      </div>

      {/* PHASE 1: BIPARTITION (50 / 50) */}
      {activePhase === 'bipartition' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Objective: Divide the area into two congruent halves</span>
            <span className={`px-2.5 py-0.5 rounded-full font-bold ${
              isFairBipartition ? 'bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9]' : 'bg-[#FFF3E0] text-[#E65100] border border-[#FFE082]'
            }`}>
              {isFairBipartition ? '✓ 50% / 50% (Congruent ½)' : 'Unequal Pieces'}
            </span>
          </div>

          <div
            ref={containerRef}
            onMouseDown={(e) => {
              handlePhase1Move(e.clientX);
              const onMove = (m: MouseEvent) => handlePhase1Move(m.clientX);
              const onUp = () => {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
              };
              window.addEventListener('mousemove', onMove);
              window.addEventListener('mouseup', onUp);
            }}
            className="relative h-32 w-full rounded-2xl overflow-hidden cursor-ew-resize border border-[#D8E6D7] bg-[#F4F7F4] select-none shadow-inner"
          >
            {/* Left Part: Vibrant Deep Jade */}
            <div
              className="absolute top-0 bottom-0 left-0 bg-[#248b46] text-white flex flex-col items-center justify-center border-r border-[#005b32]"
              style={{ width: `${cutPosition}%` }}
            >
              <div className="font-mono text-2xl font-black">{leftArea}%</div>
              <div className="text-[10px] meta-stamp opacity-90">{leftArea === 50 ? '½ (Valid)' : 'Part A (Jade)'}</div>
            </div>

            {/* Right Part: Warm Sunset Coral */}
            <div
              className="absolute top-0 bottom-0 right-0 bg-[#FEE2E2] text-[#B91C1C] flex flex-col items-center justify-center"
              style={{ width: `${rightArea}%` }}
            >
              <div className="font-mono text-2xl font-black text-[#E76F51]">{rightArea}%</div>
              <div className="text-[10px] meta-stamp text-[#B91C1C]">{rightArea === 50 ? '½ (Valid)' : 'Part B (Coral)'}</div>
            </div>

            {/* Knife Blade in Golden Amber */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#E9A03F] z-10 shadow-[0_0_12px_rgba(233,160,63,0.8)] -translate-x-1/2 flex items-center justify-center"
              style={{ left: `${cutPosition}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-white border-2 border-[#E9A03F] text-[#E9A03F] flex items-center justify-center shadow-md">
                <Scissors className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="text-xs text-[#6B8B74] font-mono text-center">
            Drag the golden knife blade left and right to partition the area.
          </div>
        </div>
      )}

      {/* PHASE 2: TRIPARTITION (33 / 33 / 33) */}
      {activePhase === 'tripartition' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Objective: Adjust 2 blades until all 3 friends receive an equal ⅓</span>
            <span className={`px-2.5 py-0.5 rounded-full font-bold ${
              isFairTripartition ? 'bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9]' : 'bg-[#FFF3E0] text-[#E65100] border border-[#FFE082]'
            }`}>
              {isFairTripartition ? '✓ True Thirds (33.3% each)' : 'Unequal Shares'}
            </span>
          </div>

          <div
            ref={containerRef}
            className="relative h-32 w-full rounded-2xl overflow-hidden border border-[#D8E6D7] bg-[#F4F7F4] select-none shadow-inner"
          >
            {/* Part 1: Deep Jade */}
            <div
              className="absolute top-0 bottom-0 left-0 bg-[#248b46] text-white flex flex-col items-center justify-center border-r border-[#D8E6D7]"
              style={{ width: `${blade1}%` }}
            >
              <div className="font-mono text-xl sm:text-2xl font-black">{part1}%</div>
              <div className="text-[10px] meta-stamp opacity-85">Jade Share</div>
            </div>

            {/* Part 2: Royal Azure Blue */}
            <div
              className="absolute top-0 bottom-0 bg-[#2563EB] text-white flex flex-col items-center justify-center border-r border-[#D8E6D7]"
              style={{ left: `${blade1}%`, width: `${blade2 - blade1}%` }}
            >
              <div className="font-mono text-xl sm:text-2xl font-black">{part2}%</div>
              <div className="text-[10px] meta-stamp opacity-85">Azure Share</div>
            </div>

            {/* Part 3: Warm Sunset Coral */}
            <div
              className="absolute top-0 bottom-0 right-0 bg-[#E76F51] text-white flex flex-col items-center justify-center"
              style={{ width: `${100 - blade2}%` }}
            >
              <div className="font-mono text-xl sm:text-2xl font-black">{part3}%</div>
              <div className="text-[10px] meta-stamp opacity-85">Coral Share</div>
            </div>

            {/* Blade 1 in Golden Amber */}
            <div
              onMouseDown={() => {
                const onMove = (m: MouseEvent) => handleBladeDrag(1, m.clientX);
                const onUp = () => {
                  window.removeEventListener('mousemove', onMove);
                  window.removeEventListener('mouseup', onUp);
                };
                window.addEventListener('mousemove', onMove);
                window.addEventListener('mouseup', onUp);
              }}
              className="absolute top-0 bottom-0 w-1 bg-[#E9A03F] z-10 cursor-ew-resize -translate-x-1/2 flex items-center justify-center shadow-md"
              style={{ left: `${blade1}%` }}
            >
              <div className="w-7 h-7 rounded-full bg-white border-2 border-[#E9A03F] text-[#E9A03F] flex items-center justify-center text-[10px] font-mono font-bold shadow-xs">
                1
              </div>
            </div>

            {/* Blade 2 in Golden Amber */}
            <div
              onMouseDown={() => {
                const onMove = (m: MouseEvent) => handleBladeDrag(2, m.clientX);
                const onUp = () => {
                  window.removeEventListener('mousemove', onMove);
                  window.removeEventListener('mouseup', onUp);
                };
                window.addEventListener('mousemove', onMove);
                window.addEventListener('mouseup', onUp);
              }}
              className="absolute top-0 bottom-0 w-1 bg-[#E9A03F] z-10 cursor-ew-resize -translate-x-1/2 flex items-center justify-center shadow-md"
              style={{ left: `${blade2}%` }}
            >
              <div className="w-7 h-7 rounded-full bg-white border-2 border-[#E9A03F] text-[#E9A03F] flex items-center justify-center text-[10px] font-mono font-bold shadow-xs">
                2
              </div>
            </div>
          </div>

          <div className="text-xs text-[#6B8B74] font-mono text-center">
            Drag Blade 1 and Blade 2 to calibrate three identical sectors (approx 33% each).
          </div>
        </div>
      )}

      {/* PHASE 3: GEOMETRY PARADOX (TRIANGLE MEDIAN) */}
      {activePhase === 'triangle' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Question: Does cutting through the apex to the midpoint of the base yield equal area?</span>
            <span className={`px-2.5 py-0.5 rounded-full font-bold ${
              isFairTriangle ? 'bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9]' : 'bg-[#FFF3E0] text-[#E65100] border border-[#FFE082]'
            }`}>
              {isFairTriangle ? '✓ Base Midpoint = Equal Areas!' : 'Off-Center Cut'}
            </span>
          </div>

          {/* SVG Triangle with reactive cut line from top apex to base */}
          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-4 flex flex-col items-center justify-center shadow-inner">
            <svg viewBox="0 0 360 160" className="w-full max-w-sm h-auto select-none">
              {(() => {
                const baseX = 40 + (triangleCut / 100) * (320 - 40);
                const leftAreaEst = Math.round(triangleCut);
                const rightAreaEst = 100 - leftAreaEst;

                return (
                  <g>
                    {/* Left Sub-Triangle in Deep Jade */}
                    <polygon
                      points={`180,20 40,140 ${baseX},140`}
                      fill="#248b46"
                      stroke="#005b32"
                      strokeWidth="1.5"
                    />
                    {/* Right Sub-Triangle in Warm Sunset Coral */}
                    <polygon
                      points={`180,20 ${baseX},140 320,140`}
                      fill="#E76F51"
                      stroke="#C53030"
                      strokeWidth="1.5"
                    />

                    {/* Median Cut Line in Golden Amber */}
                    <line x1="180" y1="20" x2={baseX} y2="140" stroke="#E9A03F" strokeWidth="3" />
                    <circle cx={baseX} cy="140" r="5" fill="#E9A03F" />

                    {/* Labels */}
                    <text x="110" y="110" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="monospace">
                      {leftAreaEst}%
                    </text>
                    <text x="250" y="110" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="monospace">
                      {rightAreaEst}%
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* Slider controlling the base cut */}
            <div className="w-full max-w-xs mt-3 space-y-1">
              <input
                type="range"
                min="15"
                max="85"
                value={triangleCut}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setTriangleCut(val);
                  sound.playClick(270 + val * 3);
                  if (Math.abs(val - 50) <= 2 && !isPhase3Solved) {
                    setIsPhase3Solved(true);
                    sound.playChime();
                  }
                }}
                className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                aria-label="Adjust base cut on triangle"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#6B8B74]">
                <span>Left Tilt</span>
                <span className="text-[#005b32] font-semibold">Exact Midpoint (50%)</span>
                <span>Right Tilt</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <div>
          {activePhase === 'bipartition' && (
            <p>
              <strong className="text-[#0F2417]">The Fair Share Rule:</strong> A half (½) doesn't just mean &ldquo;cut into 2 pieces&rdquo;—it means two <strong>EXACTLY EQUAL</strong> pieces! If one piece of cake is huge and one is tiny, that is not a half.
            </p>
          )}
          {activePhase === 'tripartition' && (
            <p>
              <strong className="text-[#0F2417]">Sharing with 3 People:</strong> For three friends to get a fair share (⅓), every piece has to be the exact same size (33.3%). If any piece is bigger, someone gets cheated!
            </p>
          )}
          {activePhase === 'triangle' && (
            <p>
              <strong className="text-[#0F2417]">Equal Cake, Different Shape:</strong> Even though the left slice looks tilted differently from the right slice, because both have the same bottom width and same height, they contain the <strong>exact same amount of cake</strong>!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
