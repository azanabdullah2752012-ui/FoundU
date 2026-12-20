import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { sound } from '../../utils/sound';

type Phase = 'proper' | 'improper' | 'race';

export const Act2UnrollingDisc: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('proper');

  // Phase 1: Proper fraction roll (0 to 1)
  const [denom1, setDenom1] = useState<number>(4);
  const [steps1, setSteps1] = useState<number>(3);

  // Phase 2: Mixed / Improper fraction roll (up to 3 wholes)
  const [denom2, setDenom2] = useState<number>(4);
  const [steps2, setSteps2] = useState<number>(5); // e.g. 5/4 = 1 1/4

  // Phase 3: Dual Race (Compare Fraction A vs Fraction B)
  const [raceStep, setRaceStep] = useState<number>(75);
  const raceNumA = 2;
  const raceDenA = 3; // 2/3 = 0.667
  const raceNumB = 3;
  const raceDenB = 4; // 3/4 = 0.750

  const radius = 34;

  return (
    <div className="space-y-6 pt-2">
      {/* Header & Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#005b32]">
          Rolling Challenges:
        </div>

        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('proper');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'proper'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: Proper (0 to 1)
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('improper');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'improper'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: Mixed Numbers (1 ¼)
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('race');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'race'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 3: Wheel Race
          </button>
        </div>
      </div>

      {/* PHASE 1: PROPER FRACTION UNROLLING (0 to 1) */}
      {activePhase === 'proper' && (() => {
        const currentRatio = steps1 / denom1;
        const startX = 60;
        const endX = 420;
        const wheelX = startX + currentRatio * (endX - startX);
        const wheelRotDeg = currentRatio * 360;

        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs meta-stamp">
              <span className="text-[#3D5947]">Rolling a wheel along a measurement line</span>
              <span className="font-bold text-[#005b32]">
                Position: {steps1}/{denom1} ({currentRatio.toFixed(2)})
              </span>
            </div>

            <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-4 overflow-hidden select-none shadow-inner">
              <svg viewBox="0 0 480 150" className="w-full h-auto">
                {/* Horizontal Coordinate Line (0 to 1) */}
                <line x1="60" y1="110" x2="420" y2="110" stroke="#D8E6D7" strokeWidth="2.5" />

                {/* Major Ticks 0 and 1 */}
                <line x1="60" y1="98" x2="60" y2="122" stroke="#0F2417" strokeWidth="2.5" />
                <text x="60" y="136" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="bold" fill="#0F2417">
                  0
                </text>

                <line x1="420" y1="98" x2="420" y2="122" stroke="#0F2417" strokeWidth="2.5" />
                <text x="420" y="136" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="bold" fill="#0F2417">
                  1.0
                </text>

                {/* Subdivisions according to Denominator */}
                {Array.from({ length: denom1 - 1 }, (_, i) => {
                  const subFraction = (i + 1) / denom1;
                  const tx = startX + subFraction * (endX - startX);
                  return (
                    <g key={i}>
                      <line x1={tx} y1="104" x2={tx} y2="116" stroke="#6B8B74" strokeWidth="1.5" />
                      <text x={tx} y="130" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#3D5947">
                        {i + 1}/{denom1}
                      </text>
                    </g>
                  );
                })}

                {/* Ground Trail in Vibrant Deep Jade */}
                {currentRatio > 0 && (
                  <line x1={startX} y1="110" x2={wheelX} y2="110" stroke="#248b46" strokeWidth="4" strokeLinecap="round" />
                )}

                {/* Rolling Disc */}
                <g transform={`translate(${wheelX}, ${110 - radius})`}>
                  <g transform={`rotate(${wheelRotDeg})`}>
                    <circle cx="0" cy="0" r={radius} fill="#FFFFFF" stroke="#005b32" strokeWidth="2" />
                    {Array.from({ length: denom1 }, (_, idx) => {
                      const angleStep = 360 / denom1;
                      const a1 = (idx * angleStep - 90) * (Math.PI / 180);
                      const a2 = ((idx + 1) * angleStep - 90) * (Math.PI / 180);
                      const x1 = radius * Math.cos(a1);
                      const y1 = radius * Math.sin(a1);
                      const x2 = radius * Math.cos(a2);
                      const y2 = radius * Math.sin(a2);
                      const largeArc = angleStep > 180 ? 1 : 0;
                      const isShaded = idx < steps1;

                      return (
                        <path
                          key={idx}
                          d={`M 0 0 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                          fill={isShaded ? '#40ab5d' : '#EDF3ED'}
                          stroke="#D8E6D7"
                          strokeWidth="1"
                        />
                      );
                    })}
                    {/* Spoke line in Golden Amber */}
                    <line x1="0" y1="0" x2="0" y2={-radius} stroke="#E9A03F" strokeWidth="2.5" />
                    <circle cx="0" cy="0" r="3.5" fill="#E9A03F" />
                  </g>
                  {/* Pin dot on ground in Coral */}
                  <circle cx="0" cy={radius} r="3.5" fill="#E76F51" />
                </g>
              </svg>

              {/* Slider & Denominator Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-3 pt-3 border-t border-[#D8E6D7]">
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                    <span>Roll Wheel:</span>
                    <span className="font-bold text-[#0F2417]">{steps1} of {denom1} steps</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={denom1}
                    value={steps1}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setSteps1(v);
                      sound.playClick(320 + v * 40);
                    }}
                    className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                    aria-label="Roll wheel"
                  />
                </div>

                <div className="flex items-center gap-1 meta-stamp text-xs">
                  <span className="text-[#3D5947] mr-1">Partition:</span>
                  {[2, 3, 4, 6, 8].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setDenom1(d);
                        if (steps1 > d) setSteps1(d);
                      }}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        denom1 === d
                          ? 'bg-[#005b32] text-white shadow-xs'
                          : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                      }`}
                    >
                      /{d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* PHASE 2: MIXED NUMBERS & IMPROPER FRACTIONS */}
      {activePhase === 'improper' && (() => {
        const totalSteps = steps2;
        const wholeUnits = Math.floor(totalSteps / denom2); // e.g. 1
        const remainder = totalSteps % denom2;             // e.g. 1
        const totalValue = totalSteps / denom2;             // e.g. 1.25

        const startX = 40;
        const endX = 460; // represents 0 to 2.0
        const midX = startX + 0.5 * (endX - startX); // represents 1.0
        const wheelX = startX + (totalValue / 2) * (endX - startX);
        const wheelRotDeg = totalValue * 360;

        return (
          <div className="space-y-5">
            {/* 1. Header Telemetry & Formal Decomposition */}
            <div className="p-5 bg-[#EDF3ED] rounded-2xl border border-[#D8E6D7] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <span className="text-xs meta-stamp text-[#3D5947] block">
                    Mixed Number & Improper Fraction
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    {/* Mixed Number Representation */}
                    <div className="flex items-baseline">
                      {wholeUnits > 0 ? (
                        <>
                          <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#005b32]">
                            {wholeUnits}
                          </span>
                          {remainder > 0 && (
                            <span className="ml-1.5 font-mono text-2xl sm:text-3xl font-extrabold text-[#E9A03F]">
                              {remainder}/{denom2}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#005b32]">
                          {remainder}/{denom2}
                        </span>
                      )}
                    </div>

                    <span className="text-base font-mono text-[#6B8B74]">
                      = <strong className="text-[#0F2417]">{totalSteps}/{denom2}</strong>
                      <span className="ml-1 text-xs text-[#3D5947]">({totalValue.toFixed(2)})</span>
                    </span>
                  </div>
                </div>

                {/* Mathematical Identity Breakdown */}
                <div className="bg-white p-3.5 rounded-xl border border-[#D8E6D7] font-mono text-xs space-y-1 shadow-2xs">
                  <div className="text-[#3D5947]">Decomposition:</div>
                  <div className="font-bold text-[#0F2417]">
                    {totalSteps}/{denom2} = {wholeUnits > 0 ? `${wholeUnits} × (${denom2}/${denom2})` : '0 wholes'}
                    {remainder > 0 ? ` + ${remainder}/${denom2}` : ''}
                  </div>
                  <div className="text-[11px] text-[#6B8B74]">
                    {wholeUnits >= 1
                      ? `${wholeUnits} full circle${wholeUnits > 1 ? 's' : ''}${remainder > 0 ? ` + ${remainder} of ${denom2} slices` : ' (exact whole)'}`
                      : `${remainder} of ${denom2} slices (under 1 whole)`}
                  </div>
                </div>
              </div>

              {/* Quick Jump Presets */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#D8E6D7]">
                <span className="text-[11px] meta-stamp text-[#3D5947] mr-1">Quick Presets:</span>
                {[
                  { label: '0', val: 0 },
                  { label: `${Math.max(1, denom2 - 1)}/${denom2} (Proper)`, val: Math.max(1, denom2 - 1) },
                  { label: `${denom2}/${denom2} = 1 Whole`, val: denom2 },
                  { label: `${denom2 + 1}/${denom2} = 1 1/${denom2}`, val: denom2 + 1 },
                  { label: `${denom2 * 2}/${denom2} = 2 Wholes`, val: denom2 * 2 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setSteps2(preset.val);
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-mono transition-all cursor-pointer ${
                      totalSteps === preset.val
                        ? 'bg-[#005b32] text-white font-bold shadow-xs'
                        : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Dual Intuition Canvas: Discrete Wholes Above + Continuous Road Below */}
            <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-4 sm:p-5 overflow-hidden select-none shadow-inner space-y-4">
              {/* Discrete Wholes Inventory Diagram */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 py-2 border-b border-[#D8E6D7]">
                {/* Whole Disc 1 (0 to 1) in Deep Jade */}
                <div className="flex items-center gap-3">
                  <svg width="60" height="60" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="26" fill="#FFFFFF" stroke="#005b32" strokeWidth="1.5" />
                    {Array.from({ length: denom2 }, (_, idx) => {
                      const angleStep = 360 / denom2;
                      const a1 = (idx * angleStep - 90) * (Math.PI / 180);
                      const a2 = ((idx + 1) * angleStep - 90) * (Math.PI / 180);
                      const x1 = 30 + 26 * Math.cos(a1);
                      const y1 = 30 + 26 * Math.sin(a1);
                      const x2 = 30 + 26 * Math.cos(a2);
                      const y2 = 30 + 26 * Math.sin(a2);
                      const largeArc = angleStep > 180 ? 1 : 0;
                      const isFilled = totalSteps > idx;

                      return (
                        <path
                          key={idx}
                          d={`M 30 30 L ${x1} ${y1} A 26 26 0 ${largeArc} 1 ${x2} ${y2} Z`}
                          fill={isFilled ? (totalSteps >= denom2 ? '#248b46' : '#40ab5d') : '#EDF3ED'}
                          stroke="#D8E6D7"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </svg>
                  <div className="font-mono text-xs space-y-0.5">
                    <span className="font-bold text-[#0F2417] block">Unit 1 (0 to 1)</span>
                    <span className={`text-[11px] ${totalSteps >= denom2 ? 'text-[#005b32] font-bold' : 'text-[#3D5947]'}`}>
                      {Math.min(totalSteps, denom2)} of {denom2} slices {totalSteps >= denom2 ? '✓ Complete' : ''}
                    </span>
                  </div>
                </div>

                <div className="text-lg font-mono text-[#6B8B74]">+</div>

                {/* Whole Disc 2 (1 to 2) in Golden Amber */}
                <div className="flex items-center gap-3">
                  <svg width="60" height="60" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="26" fill="#FFFFFF" stroke="#D8E6D7" strokeWidth="1.5" strokeDasharray={totalSteps <= denom2 ? '3 3' : 'none'} />
                    {Array.from({ length: denom2 }, (_, idx) => {
                      const angleStep = 360 / denom2;
                      const a1 = (idx * angleStep - 90) * (Math.PI / 180);
                      const a2 = ((idx + 1) * angleStep - 90) * (Math.PI / 180);
                      const x1 = 30 + 26 * Math.cos(a1);
                      const y1 = 30 + 26 * Math.sin(a1);
                      const x2 = 30 + 26 * Math.cos(a2);
                      const y2 = 30 + 26 * Math.sin(a2);
                      const largeArc = angleStep > 180 ? 1 : 0;
                      const isFilled = totalSteps > denom2 + idx;

                      return (
                        <path
                          key={idx}
                          d={`M 30 30 L ${x1} ${y1} A 26 26 0 ${largeArc} 1 ${x2} ${y2} Z`}
                          fill={isFilled ? '#E9A03F' : '#EDF3ED'}
                          stroke="#D8E6D7"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </svg>
                  <div className="font-mono text-xs space-y-0.5">
                    <span className="font-bold text-[#0F2417] block">Unit 2 (1 to 2)</span>
                    <span className={`text-[11px] ${totalSteps > denom2 ? 'text-[#E9A03F] font-bold' : 'text-[#6B8B74]'}`}>
                      {Math.max(0, totalSteps - denom2)} of {denom2} slices {totalSteps >= denom2 * 2 ? '✓ Complete' : ''}
                    </span>
                  </div>
                </div>
              </div>

              {/* Continuous Unrolling SVG Track */}
              <svg viewBox="0 0 500 160" className="w-full h-auto">
                {/* Milestone 1.0 vertical guide line */}
                <line x1={midX} y1="30" x2={midX} y2="120" stroke="#248b46" strokeDasharray="3 3" strokeWidth="1.5" />
                <rect x={midX - 34} y="16" width="68" height="18" rx="4" fill={totalValue >= 1 ? '#E8F5E9' : '#FFFFFF'} stroke={totalValue >= 1 ? '#248b46' : '#D8E6D7'} />
                <text x={midX} y="28" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="bold" fill={totalValue >= 1 ? '#005b32' : '#6B8B74'}>
                  1.0 Whole
                </text>

                {/* Horizontal Coordinate Line (0 to 2) */}
                <line x1={startX} y1="110" x2={endX} y2="110" stroke="#D8E6D7" strokeWidth="2.5" />

                {/* Major Ticks: 0, 1, 2 */}
                {[
                  { pos: 0, label: '0' },
                  { pos: 1, label: '1.0' },
                  { pos: 2, label: '2.0' },
                ].map((item) => {
                  const tx = startX + (item.pos / 2) * (endX - startX);
                  return (
                    <g key={item.pos}>
                      <line x1={tx} y1="100" x2={tx} y2="120" stroke="#0F2417" strokeWidth="2.5" />
                      <text x={tx} y="134" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="bold" fill="#0F2417">
                        {item.label}
                      </text>
                    </g>
                  );
                })}

                {/* Minor Subdivision Ticks across 0 to 2 */}
                {Array.from({ length: denom2 * 2 + 1 }, (_, i) => {
                  if (i % denom2 === 0) return null;
                  const tx = startX + (i / (denom2 * 2)) * (endX - startX);
                  return (
                    <g key={i}>
                      <line x1={tx} y1="105" x2={tx} y2="115" stroke="#6B8B74" strokeWidth="1" />
                      <text x={tx} y="128" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#3D5947">
                        {i}/{denom2}
                      </text>
                    </g>
                  );
                })}

                {/* Ground Distance Trail for Unit 1 (0 to 1) in Deep Jade */}
                {totalValue > 0 && (
                  <line
                    x1={startX}
                    y1="110"
                    x2={Math.min(wheelX, midX)}
                    y2="110"
                    stroke="#248b46"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                )}

                {/* Ground Distance Trail for Unit 2 (1 to 2) in Golden Amber */}
                {totalValue > 1 && (
                  <line
                    x1={midX}
                    y1="110"
                    x2={wheelX}
                    y2="110"
                    stroke="#E9A03F"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                )}

                {/* Stamped Milestone Marker at 1.0 */}
                {totalSteps >= denom2 && (
                  <g transform={`translate(${midX}, 110)`}>
                    <circle cx="0" cy="0" r="4.5" fill="#248b46" />
                  </g>
                )}

                {/* Active Rolling Wheel */}
                <g transform={`translate(${wheelX}, ${110 - radius})`}>
                  <g transform={`rotate(${wheelRotDeg})`}>
                    <circle cx="0" cy="0" r={radius} fill="#FFFFFF" stroke="#005b32" strokeWidth="2" />
                    {Array.from({ length: denom2 }, (_, idx) => {
                      const angleStep = 360 / denom2;
                      const a1 = (idx * angleStep - 90) * (Math.PI / 180);
                      const a2 = ((idx + 1) * angleStep - 90) * (Math.PI / 180);
                      const x1 = radius * Math.cos(a1);
                      const y1 = radius * Math.sin(a1);
                      const x2 = radius * Math.cos(a2);
                      const y2 = radius * Math.sin(a2);
                      const largeArc = angleStep > 180 ? 1 : 0;

                      let sliceColor = '#EDF3ED';
                      if (totalSteps <= denom2) {
                        sliceColor = idx < totalSteps ? '#248b46' : '#EDF3ED';
                      } else if (totalSteps === denom2 * 2) {
                        sliceColor = '#E9A03F';
                      } else {
                        sliceColor = idx < remainder ? '#E9A03F' : '#EDF3ED';
                      }

                      return (
                        <path
                          key={idx}
                          d={`M 0 0 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                          fill={sliceColor}
                          stroke="#D8E6D7"
                          strokeWidth="1"
                        />
                      );
                    })}
                    {/* Spoke line in Golden Amber */}
                    <line x1="0" y1="0" x2="0" y2={-radius} stroke="#E9A03F" strokeWidth="2.5" />
                    <circle cx="0" cy="0" r="3.5" fill="#E9A03F" />
                  </g>

                  {/* Marker Pin in Coral */}
                  <circle cx="0" cy={radius} r="3.5" fill="#E76F51" />
                </g>
              </svg>

              {/* Slider & Denominator Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#D8E6D7]">
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                    <span>Roll distance (0 to 2 wholes):</span>
                    <span className="font-bold text-[#0F2417]">
                      {totalSteps} slices ({wholeUnits > 0 ? `${wholeUnits} Whole${remainder > 0 ? ` + ${remainder}/${denom2}` : ''}` : `${totalSteps}/${denom2}`})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={denom2 * 2}
                    value={totalSteps}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setSteps2(v);
                      sound.playClick(280 + v * 25);
                    }}
                    className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                    aria-label="Roll beyond 1 whole"
                  />
                </div>

                <div className="flex items-center gap-1 meta-stamp text-xs">
                  <span className="text-[#3D5947] mr-1">Partition:</span>
                  {[2, 3, 4, 5, 6].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setDenom2(d);
                        if (steps2 > d * 2) setSteps2(d * 2);
                      }}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        denom2 === d
                          ? 'bg-[#005b32] text-white shadow-xs'
                          : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                      }`}
                    >
                      /{d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* PHASE 3: DUAL WHEEL RACE (FRACTION COMPARISON) */}
      {activePhase === 'race' && (() => {
        const factor = raceStep / 100;
        const valA = (raceNumA / raceDenA) * factor; // 0.667 * factor
        const valB = (raceNumB / raceDenB) * factor; // 0.750 * factor
        const startX = 60;
        const endX = 420;

        const posA = startX + valA * (endX - startX);
        const posB = startX + valB * (endX - startX);

        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs meta-stamp">
              <span className="text-[#3D5947]">Compare ⅔ vs ¾: Which reaches further?</span>
              <span className="font-bold text-[#0F2417]">
                <span className="text-[#E76F51]">¾ (0.75)</span> &gt; <span className="text-[#2563EB]">⅔ (0.67)</span>
              </span>
            </div>

            <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-4 overflow-hidden select-none shadow-inner space-y-4">
              <svg viewBox="0 0 480 180" className="w-full h-auto">
                {/* Track A in Royal Azure Blue */}
                <line x1="60" y1="60" x2="420" y2="60" stroke="#D8E6D7" strokeWidth="2" />
                <line x1="60" y1="60" x2={posA} y2="60" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
                <text x="30" y="64" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#2563EB">⅔</text>
                <circle cx={posA} cy="60" r="14" fill="#2563EB" />
                <text x={posA} y="64" fontSize="9" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontWeight="bold">A</text>

                {/* Track B in Warm Sunset Coral */}
                <line x1="60" y1="130" x2="420" y2="130" stroke="#D8E6D7" strokeWidth="2" />
                <line x1="60" y1="130" x2={posB} y2="130" stroke="#E76F51" strokeWidth="3.5" strokeLinecap="round" />
                <text x="30" y="134" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#E76F51">¾</text>
                <circle cx={posB} cy="130" r="14" fill="#E76F51" />
                <text x={posB} y="134" fontSize="9" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontWeight="bold">B</text>

                {/* Common Finish Line at 1.0 */}
                <line x1="420" y1="40" x2="420" y2="150" stroke="#E9A03F" strokeDasharray="3 3" />
                <text x="420" y="32" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#E9A03F" fontWeight="bold">1.0 Whole</text>
              </svg>

              <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#D8E6D7]">
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                    <span>Simulate Wheel Roll:</span>
                    <span className="font-bold text-[#005b32]">{raceStep}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={raceStep}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setRaceStep(v);
                      sound.playClick(280 + v * 3);
                    }}
                    className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                    aria-label="Fraction comparison roll"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Compass className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <div>
          {activePhase === 'proper' && (
            <p>
              <strong className="text-[#0F2417]">Fractions are Real Distances:</strong> A fraction isn't just a slice of pizza. It is an exact spot on a ruler! Rolling a wheel shows you exactly where ¾ lives between 0 and 1.
            </p>
          )}
          {activePhase === 'improper' && (
            <p>
              <strong className="text-[#0F2417]">Rolling Past 1:</strong> When the top number is bigger than the bottom number (like <span className="font-mono font-bold text-[#005b32]">{steps2}/{denom2}</span>), it simply means the wheel rolled past 1.0! It equals <strong>{Math.floor(steps2 / denom2)} full turn(s) + {steps2 % denom2}/{denom2} partial step</strong>!
            </p>
          )}
          {activePhase === 'race' && (
            <p>
              <strong className="text-[#0F2417]">Who Wins the Race?</strong> Wheel B (¾ in Coral) covers more ground than Wheel A (⅔ in Blue). You can see with your own eyes that ¾ is bigger than ⅔ without doing any confusing math!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
