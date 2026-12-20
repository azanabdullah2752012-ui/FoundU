import React, { useState } from 'react';
import { Triangle, Droplets } from 'lucide-react';
import { sound } from '../../utils/sound';

type Phase = 'dynamic' | 'water' | 'rope';

export const Act6PythagoreanDissection: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('dynamic');

  // Phase 1: Dynamic Triangle Legs
  const [legA, setLegA] = useState<number>(3); // 1 to 6
  const [legB, setLegB] = useState<number>(4); // 1 to 6
  const areaA = legA * legA;
  const areaB = legB * legB;
  const areaC = areaA + areaB;
  const hypC = Math.sqrt(areaC);

  // Phase 2: Water Pour Animation (0 to 100%)
  const [pourPercent, setPourPercent] = useState<number>(100);

  return (
    <div className="studio-plate p-6 sm:p-8 space-y-6">
      {/* Header & Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#D8E6D7]">
        <div>
          <span className="text-xs meta-stamp text-[#248b46]">
            Act VI · Geometry &amp; Conservation of Area
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2417] mt-0.5">
            The Pythagorean Area Dissection
          </h2>
        </div>

        <div className="flex items-center gap-1 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs meta-stamp self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('dynamic');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'dynamic'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: Dynamic a² + b² = c²
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('water');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'water'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: The Water Pour Proof
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('rope');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'rope'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 3: 3-4-5 Egyptian Rope
          </button>
        </div>
      </div>

      {/* PHASE 1: DYNAMIC LEGS & SQUARES */}
      {activePhase === 'dynamic' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs meta-stamp text-[#3D5947]">
              The area of the square on the hypotenuse equals the sum of the other two squares
            </span>
            <div className="font-mono text-xs font-bold px-3.5 py-1.5 bg-white border border-[#D8E6D7] rounded-xl shadow-2xs">
              <span className="text-[#248b46]">{legA}² ({areaA})</span>
              <span className="text-[#6B8B74]"> + </span>
              <span className="text-[#2563EB]">{legB}² ({areaB})</span>
              <span className="text-[#6B8B74]"> = </span>
              <span className="text-[#E9A03F] text-sm">{areaC} ({hypC.toFixed(2)}²)</span>
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 flex flex-col items-center justify-center select-none shadow-inner">
            <svg viewBox="0 0 460 220" className="w-full max-w-md h-auto">
              {/* Scaled coordinates */}
              {(() => {
                const scale = 22;
                const ox = 140;
                const oy = 180;
                const ax = ox;
                const ay = oy - legA * scale;
                const bx = ox + legB * scale;
                const by = oy;

                return (
                  <g>
                    {/* Square on Leg A (Deep Jade) */}
                    <rect
                      x={ox - legA * scale}
                      y={oy - legA * scale}
                      width={legA * scale}
                      height={legA * scale}
                      fill="#248b46"
                      fillOpacity="0.85"
                      stroke="#005b32"
                      strokeWidth="1.5"
                    />
                    <text
                      x={ox - (legA * scale) / 2}
                      y={oy - (legA * scale) / 2 + 5}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="monospace"
                      fontWeight="bold"
                      fontSize="12"
                    >
                      a² = {areaA}
                    </text>

                    {/* Square on Leg B (Royal Azure Blue) */}
                    <rect
                      x={ox}
                      y={oy}
                      width={legB * scale}
                      height={legB * scale}
                      fill="#2563EB"
                      fillOpacity="0.85"
                      stroke="#1D4ED8"
                      strokeWidth="1.5"
                    />
                    <text
                      x={ox + (legB * scale) / 2}
                      y={oy + (legB * scale) / 2 + 5}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="monospace"
                      fontWeight="bold"
                      fontSize="12"
                    >
                      b² = {areaB}
                    </text>

                    {/* Central Right Triangle */}
                    <polygon
                      points={`${ax},${ay} ${ox},${oy} ${bx},${by}`}
                      fill="#FFFFFF"
                      stroke="#0F2417"
                      strokeWidth="2.5"
                    />
                    {/* Right-angle square symbol */}
                    <rect x={ox} y={oy - 12} width="12" height="12" fill="none" stroke="#0F2417" strokeWidth="1.5" />

                    {/* Hypotenuse C Line in Golden Amber */}
                    <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#E9A03F" strokeWidth="3.5" />
                    <text
                      x={(ax + bx) / 2 + 12}
                      y={(ay + by) / 2 - 8}
                      textAnchor="middle"
                      fill="#E9A03F"
                      fontFamily="monospace"
                      fontWeight="bold"
                      fontSize="12"
                    >
                      c = {hypC.toFixed(2)}
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* Slider Controls for Leg A and Leg B */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-[#D8E6D7]">
              <div className="space-y-1">
                <div className="flex justify-between text-xs meta-stamp text-[#248b46]">
                  <span>Leg a:</span>
                  <span className="font-bold font-mono">{legA} units (Square = {areaA})</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={legA}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setLegA(v);
                    sound.playClick(280 + v * 30);
                  }}
                  className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#248b46]"
                  aria-label="Leg A length"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs meta-stamp text-[#2563EB]">
                  <span>Leg b:</span>
                  <span className="font-bold font-mono">{legB} units (Square = {areaB})</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={legB}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setLegB(v);
                    sound.playClick(280 + v * 30);
                  }}
                  className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#2563EB]"
                  aria-label="Leg B length"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: THE WATER POUR PROOF */}
      {activePhase === 'water' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Simulated Fluid Transfer: Both smaller square vessels drain into the large square vessel</span>
            <div className="font-mono text-xs font-bold px-3 py-1 bg-white border border-[#D8E6D7] rounded-xl shadow-2xs">
              Fluid Poured: <span className="text-[#005b32]">{pourPercent}%</span>
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 flex flex-col items-center justify-center select-none shadow-inner space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-lg items-end">
              {/* Vessel A (3x3 = 9) */}
              <div className="flex flex-col items-center space-y-2">
                <div className="text-xs meta-stamp text-[#248b46] font-bold">Square A (9 L)</div>
                <div className="w-20 h-20 bg-white border-2 border-[#248b46] rounded-lg relative overflow-hidden flex items-end">
                  <div
                    className="w-full bg-[#248b46] transition-all duration-150"
                    style={{ height: `${Math.max(0, 100 - pourPercent)}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-[#3D5947]">
                  {Math.round(9 * (1 - pourPercent / 100))} L remaining
                </span>
              </div>

              {/* Plus Sign / Arrow */}
              <div className="flex flex-col items-center justify-center py-4">
                <Droplets className="w-6 h-6 text-[#2563EB] animate-bounce" />
                <span className="text-xs meta-stamp text-[#6B8B74] mt-1">Conservation</span>
              </div>

              {/* Vessel C (5x5 = 25) */}
              <div className="flex flex-col items-center space-y-2">
                <div className="text-xs meta-stamp text-[#E9A03F] font-bold">Hypotenuse Square C (25 L)</div>
                <div className="w-28 h-28 bg-white border-2 border-[#E9A03F] rounded-lg relative overflow-hidden flex items-end shadow-xs">
                  <div
                    className="w-full bg-gradient-to-t from-[#E9A03F] to-[#FBBF24] transition-all duration-150"
                    style={{ height: `${pourPercent}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-[#E9A03F] font-bold">
                  {Math.round(25 * (pourPercent / 100))} / 25 L filled
                </span>
              </div>
            </div>

            {/* Slider to Pour Water */}
            <div className="w-full max-w-md space-y-1 pt-3 border-t border-[#D8E6D7]">
              <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                <span>Drain Small Squares (0%)</span>
                <span>Fully Fill Hypotenuse Square (100%)</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={pourPercent}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setPourPercent(v);
                  sound.playClick(200 + v * 2);
                  if (v === 100) sound.playChime();
                }}
                className="w-full h-2.5 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#E9A03F]"
                aria-label="Pour fluid"
              />
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: THE 3-4-5 EGYPTIAN SURVEYOR ROPE */}
      {activePhase === 'rope' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Ancient Technology: 12 equal knot intervals construct a guaranteed 90° right angle</span>
            <span className="px-3 py-1 bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] font-bold rounded-full">
              3 + 4 + 5 = 12 Knots
            </span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 flex flex-col items-center justify-center select-none shadow-inner space-y-4">
            <svg viewBox="0 0 380 160" className="w-full max-w-sm h-auto">
              {/* Rope loop forming 3-4-5 right triangle */}
              <polygon points="60,130 60,30 260,130" fill="#FFFFFF" stroke="#005b32" strokeWidth="3" />
              {/* Right angle marker at (60, 130) */}
              <rect x="60" y="112" width="18" height="18" fill="none" stroke="#248b46" strokeWidth="2" />
              <text x="66" y="125" fontSize="9" fill="#248b46" fontFamily="monospace">90°</text>

              {/* Knots on Vertical Side (3 units) */}
              {[30, 63, 96, 130].map((y, idx) => (
                <circle key={idx} cx="60" cy={y} r="4.5" fill="#248b46" />
              ))}
              <text x="40" y="85" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#248b46">3 units</text>

              {/* Knots on Horizontal Side (4 units) */}
              {[60, 110, 160, 210, 260].map((x, idx) => (
                <circle key={idx} cx={x} cy="130" r="4.5" fill="#2563EB" />
              ))}
              <text x="150" y="150" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#2563EB">4 units</text>

              {/* Knots on Hypotenuse (5 units) */}
              <text x="175" y="70" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#E9A03F">5 units</text>
            </svg>

            <div className="text-xs text-[#3D5947] bg-white p-3.5 rounded-xl border border-[#D8E6D7] max-w-md leading-relaxed">
              <strong className="text-[#0F2417]">Pyramids Without Protractors:</strong> Egyptian rope-stretchers (*harpedonaptai*) knotted a single continuous rope into 12 equal links. Staking 3 knots along the vertical and 4 knots along the base mechanically forced the hypotenuse to span 5 knots—producing a mathematically flawless square corner.
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Triangle className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">Area Conservation Principle:</strong> The Pythagorean relationship is not an arbitrary formula to memorize for a test. It is the geometric reality that 2-dimensional space preserves exact area when two orthogonal square shapes are sliced or tilted along the diagonal.
        </p>
      </div>
    </div>
  );
};
