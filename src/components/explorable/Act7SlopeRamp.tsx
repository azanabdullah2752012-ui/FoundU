import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { sound } from '../../utils/sound';

type Phase = 'ramp' | 'extremes' | 'system';

export const Act7SlopeRamp: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('ramp');

  // Phase 1: Interactive Skateboard Ramp
  const [slopeM, setSlopeM] = useState<number>(0.75); // -2.0 to 2.0
  const [interceptB, setInterceptB] = useState<number>(2.0); // -1.0 to 4.0
  const [cartX, setCartX] = useState<number>(3.0); // 0 to 6

  const cartY = slopeM * cartX + interceptB;

  // Phase 3: Systems of Equations (Intersection of 2 lines)
  // Line 1: y = 0.5x + 3
  // Line 2: y = -1x + 6
  // 0.5x + 3 = -x + 6 => 1.5x = 3 => x = 2, y = 4
  const [sliderX, setSliderX] = useState<number>(2);
  const line1Y = 0.5 * sliderX + 3;
  const line2Y = -1.0 * sliderX + 6;
  const isIntersected = Math.abs(line1Y - line2Y) < 0.05;

  return (
    <div className="studio-plate p-6 sm:p-8 space-y-6">
      {/* Header & Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#D8E6D7]">
        <div>
          <span className="text-xs meta-stamp text-[#248b46]">
            Act VII · Rate of Change &amp; Linear Dynamics
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2417] mt-0.5">
            The Slope Ramp: y = mx + b
          </h2>
        </div>

        <div className="flex items-center gap-1 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs meta-stamp self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('ramp');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'ramp'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: The Physics Ramp
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('extremes');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'extremes'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: Zero &amp; Negative Slopes
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('system');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'system'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 3: The Collision Solver
          </button>
        </div>
      </div>

      {/* PHASE 1: THE SKATEBOARD RAMP */}
      {activePhase === 'ramp' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs meta-stamp text-[#3D5947]">
              Slope m = Steepness (Rise/Run) · Intercept b = Starting Elevation at x=0
            </span>
            <div className="font-mono text-xs font-bold px-3.5 py-1.5 bg-white border border-[#D8E6D7] rounded-xl shadow-2xs">
              <span>Equation: </span>
              <span className="text-[#005b32]">y = ({slopeM.toFixed(2)})x + ({interceptB.toFixed(1)})</span>
              <span className="text-[#6B8B74] ml-2">At x={cartX.toFixed(1)}, y={cartY.toFixed(2)}</span>
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 overflow-hidden select-none shadow-inner">
            <svg viewBox="0 0 500 220" className="w-full h-auto">
              {/* Coordinate Grid: x from 0 to 8, y from 0 to 8 */}
              {Array.from({ length: 9 }, (_, i) => {
                const gx = 60 + i * 50;
                const gy = 180 - i * 18;
                return (
                  <g key={i}>
                    {/* Vertical grid line */}
                    <line x1={gx} y1="30" x2={gx} y2="180" stroke="#E2ECE0" strokeWidth="1" />
                    {i % 2 === 0 && (
                      <text x={gx} y="196" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#6B8B74">
                        {i}
                      </text>
                    )}
                    {/* Horizontal grid line */}
                    <line x1="60" y1={gy} x2="460" y2={gy} stroke="#E2ECE0" strokeWidth="1" />
                    {i % 2 === 0 && (
                      <text x="46" y={gy + 3} textAnchor="end" fontSize="10" fontFamily="monospace" fill="#6B8B74">
                        {i}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Major Axes */}
              <line x1="60" y1="30" x2="60" y2="180" stroke="#0F2417" strokeWidth="2.5" />
              <line x1="60" y1="180" x2="460" y2="180" stroke="#0F2417" strokeWidth="2.5" />

              {/* The Linear Ramp Line: y = mx + b */}
              {(() => {
                const x0 = 0;
                const y0 = interceptB;
                const xEnd = 7.5;
                const yEnd = slopeM * xEnd + interceptB;

                const sx0 = 60 + x0 * 50;
                const sy0 = 180 - y0 * 18;
                const sxEnd = 60 + xEnd * 50;
                const syEnd = 180 - yEnd * 18;

                // Cart position
                const scartX = 60 + cartX * 50;
                const scartY = 180 - cartY * 18;

                return (
                  <g>
                    {/* Y-Intercept marker dot (0, b) */}
                    <circle cx={sx0} cy={sy0} r="5" fill="#E9A03F" />
                    <text x={sx0 + 8} y={sy0 - 6} fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#E9A03F">
                      b = {interceptB.toFixed(1)}
                    </text>

                    {/* Ramp Line in Deep Jade */}
                    <line x1={sx0} y1={sy0} x2={sxEnd} y2={syEnd} stroke="#005b32" strokeWidth="4" strokeLinecap="round" />

                    {/* Rise over Run Triangle at x=2 */}
                    {slopeM !== 0 && (
                      <g opacity="0.6">
                        <line x1={60 + 2 * 50} y1={180 - (slopeM * 2 + interceptB) * 18} x2={60 + 4 * 50} y2={180 - (slopeM * 2 + interceptB) * 18} stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
                        <line x1={60 + 4 * 50} y1={180 - (slopeM * 2 + interceptB) * 18} x2={60 + 4 * 50} y2={180 - (slopeM * 4 + interceptB) * 18} stroke="#E76F51" strokeWidth="1.5" strokeDasharray="3 3" />
                        <text x={60 + 3 * 50} y={180 - (slopeM * 2 + interceptB) * 18 + 14} fontSize="9" textAnchor="middle" fill="#2563EB" fontFamily="monospace">Run (Δx=2)</text>
                        <text x={60 + 4 * 50 + 6} y={180 - (slopeM * 3 + interceptB) * 18} fontSize="9" fill="#E76F51" fontFamily="monospace">Rise (Δy={(slopeM * 2).toFixed(1)})</text>
                      </g>
                    )}

                    {/* Skateboard / Physics Cart */}
                    <g transform={`translate(${scartX}, ${scartY})`} className="transition-all duration-75">
                      <rect x="-14" y="-12" width="28" height="10" rx="3" fill="#248b46" stroke="#005b32" strokeWidth="1.5" />
                      <circle cx="-8" cy="-2" r="3" fill="#0F2417" />
                      <circle cx="8" cy="-2" r="3" fill="#0F2417" />
                      <text x="0" y="-16" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#005b32">
                        ({cartX.toFixed(1)}, {cartY.toFixed(1)})
                      </text>
                    </g>
                  </g>
                );
              })()}
            </svg>

            {/* Sliders for m, b, and cart position */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#D8E6D7]">
              <div className="space-y-1">
                <div className="flex justify-between text-xs meta-stamp text-[#005b32]">
                  <span>Slope m (Steepness):</span>
                  <span className="font-bold font-mono">{slopeM.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="-1.5"
                  max="1.5"
                  step="0.25"
                  value={slopeM}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setSlopeM(v);
                    sound.playClick(300 + (v + 2) * 40);
                  }}
                  className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                  aria-label="Slope m"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs meta-stamp text-[#E9A03F]">
                  <span>Intercept b (Start Height):</span>
                  <span className="font-bold font-mono">{interceptB.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="4"
                  step="0.5"
                  value={interceptB}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setInterceptB(v);
                    sound.playClick(260 + v * 30);
                  }}
                  className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#E9A03F]"
                  aria-label="Intercept b"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs meta-stamp text-[#2563EB]">
                  <span>Cart Position x:</span>
                  <span className="font-bold font-mono">{cartX.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="7.0"
                  step="0.1"
                  value={cartX}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setCartX(v);
                    sound.playClick(240 + v * 30);
                  }}
                  className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#2563EB]"
                  aria-label="Cart position x"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: EXTREMES & NEGATIVE SLOPES */}
      {activePhase === 'extremes' && (
        <div className="space-y-4">
          <div className="text-xs meta-stamp text-[#3D5947]">
            Understanding the Four Faces of Slope: Uphill, Downhill, Flat Highway &amp; Vertical Cliff
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {[
              { title: 'Positive Slope (m > 0)', desc: 'Climbing uphill as you move right. Rise is positive.', color: '#248b46', ex: 'y = 2x + 1' },
              { title: 'Zero Slope (m = 0)', desc: 'Perfect flat horizontal highway. Zero rise across run.', color: '#2563EB', ex: 'y = 3' },
              { title: 'Negative Slope (m < 0)', desc: 'Dropping downhill as you move right. Rise is negative.', color: '#E76F51', ex: 'y = -2x + 5' },
              { title: 'Undefined (Cliff)', desc: 'Infinite vertical drop. Run is 0, division by zero!', color: '#B45309', ex: 'x = 4' },
            ].map((card) => (
              <div key={card.title} className="p-4 rounded-xl bg-white border border-[#D8E6D7] space-y-2 shadow-xs">
                <div className="text-xs meta-stamp font-bold" style={{ color: card.color }}>{card.title}</div>
                <div className="text-xs text-[#3D5947]">{card.desc}</div>
                <div className="font-mono text-xs font-bold text-[#0F2417] pt-1">{card.ex}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHASE 3: SYSTEMS OF EQUATIONS COLLISION SOLVER */}
      {activePhase === 'system' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Solve System of 2 Equations: Where do Line 1 and Line 2 intersect?</span>
            <div className={`px-3 py-1 rounded-full font-mono font-bold text-xs ${
              isIntersected ? 'bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9]' : 'bg-[#FFF3E0] text-[#E65100]'
            }`}>
              {isIntersected ? '✓ Collision Point: (2.0, 4.0)' : `Gap: ${Math.abs(line1Y - line2Y).toFixed(2)} units`}
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 flex flex-col items-center justify-center select-none shadow-inner space-y-4">
            <div className="font-mono text-xs flex flex-wrap gap-4 text-[#0F2417] bg-white p-3 rounded-xl border border-[#D8E6D7] shadow-2xs">
              <span className="text-[#248b46] font-bold">Line 1: y = 0.5x + 3</span>
              <span className="text-[#E76F51] font-bold">Line 2: y = -1.0x + 6</span>
              <span className="text-[#3D5947]">Set equal: 0.5x + 3 = -x + 6 &rarr; 1.5x = 3 &rarr; <strong>x = 2</strong></span>
            </div>

            {/* Slider to scan through x */}
            <div className="w-full max-w-md space-y-1">
              <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                <span>Scan Position x:</span>
                <span className="font-mono font-bold text-[#0F2417]">{sliderX.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="5"
                step="0.1"
                value={sliderX}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setSliderX(v);
                  if (Math.abs(v - 2) < 0.1) sound.playChime();
                  else sound.playClick(280 + v * 30);
                }}
                className="w-full h-2.5 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                aria-label="Scan X intersection"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#6B8B74]">
                <span>x = 0</span>
                <span className="text-[#005b32] font-bold">Exact Solution: x = 2.0</span>
                <span>x = 5</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <TrendingUp className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">Slope as Derivative / Speed:</strong> In calculus and physics, slope is velocity (&Delta;distance / &Delta;time). In economics, it is marginal cost. Whenever anything changes at a steady rate, you are riding on y = mx + b.
        </p>
      </div>
    </div>
  );
};
