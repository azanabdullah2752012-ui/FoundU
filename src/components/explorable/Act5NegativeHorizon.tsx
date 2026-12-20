import React, { useState } from 'react';
import { ArrowLeftRight, Film, HelpCircle } from 'lucide-react';
import { sound } from '../../utils/sound';

type Phase = 'mirror' | 'velocity' | 'balloon';

export const Act5NegativeHorizon: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('mirror');

  // Phase 1: Mirror Reflection
  const [val1, setVal1] = useState<number>(4);
  const [multiplier1, setMultiplier1] = useState<1 | -1>(1);

  // Phase 2: Velocity × Time (Submarine Movie Camera)
  const [velocity, setVelocity] = useState<number>(-3); // -5 to +5 m/s
  const [time, setTime] = useState<number>(-4);         // -5 to +5 seconds (positive = future, negative = past)
  const displacement = velocity * time;

  // Phase 3: Hot Air Balloon (Helium +1, Sandbags -1)
  const [gasBalloons, setGasBalloons] = useState<number>(5);
  const [sandbags, setSandbags] = useState<number>(3);
  const altitude = gasBalloons - sandbags;

  return (
    <div className="studio-plate p-6 sm:p-8 space-y-6">
      {/* Header & Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#D8E6D7]">
        <div>
          <span className="text-xs meta-stamp text-[#248b46]">
            Act V · Vector Horizons &amp; Reversal
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2417] mt-0.5">
            The Mystery of Negative Numbers
          </h2>
        </div>

        <div className="flex items-center gap-1 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs meta-stamp self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('mirror');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'mirror'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: The 180° Flip
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('velocity');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'velocity'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: Negative × Negative
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('balloon');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'balloon'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 3: The Helium Balloon
          </button>
        </div>
      </div>

      {/* PHASE 1: THE 180-DEGREE FLIP */}
      {activePhase === 'mirror' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Multiplying by -1 is a physical 180° rotation around origin 0</span>
            <div className="font-mono text-xs font-bold px-3 py-1 bg-white border border-[#D8E6D7] rounded-xl shadow-2xs">
              <span className="text-[#005b32]">{val1}</span>
              <span className="text-[#6B8B74]"> × </span>
              <span className="text-[#E76F51]">({multiplier1})</span>
              <span className="text-[#6B8B74]"> = </span>
              <span className={`text-sm ${val1 * multiplier1 >= 0 ? 'text-[#005b32]' : 'text-[#E76F51]'}`}>
                {val1 * multiplier1}
              </span>
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 overflow-hidden select-none shadow-inner">
            <svg viewBox="0 0 500 140" className="w-full h-auto">
              {/* Coordinate axis centered at x=250 */}
              <line x1="30" y1="80" x2="470" y2="80" stroke="#D8E6D7" strokeWidth="2.5" />
              <line x1="250" y1="65" x2="250" y2="95" stroke="#0F2417" strokeWidth="3" />
              <text x="250" y="112" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold" fill="#0F2417">0</text>

              {/* Ticks from -6 to +6 */}
              {[-6, -4, -2, 2, 4, 6].map((n) => {
                const tx = 250 + (n / 7) * 200;
                return (
                  <g key={n}>
                    <line x1={tx} y1="74" x2={tx} y2="86" stroke="#6B8B74" strokeWidth="1.5" />
                    <text x={tx} y="106" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#3D5947">
                      {n > 0 ? `+${n}` : n}
                    </text>
                  </g>
                );
              })}

              {/* Vector Arrow */}
              {(() => {
                const effectiveVal = val1 * multiplier1;
                const targetX = 250 + (effectiveVal / 7) * 200;
                const color = effectiveVal >= 0 ? '#248b46' : '#E76F51';
                return (
                  <g className="transition-all duration-300">
                    <line x1="250" y1="50" x2={targetX} y2="50" stroke={color} strokeWidth="4" strokeLinecap="round" />
                    <circle cx={targetX} cy="50" r="7" fill={color} />
                    <text x={targetX} y="34" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="bold" fill={color}>
                      {effectiveVal > 0 ? `+${effectiveVal}` : effectiveVal}
                    </text>
                  </g>
                );
              })()}
            </svg>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4 pt-4 border-t border-[#D8E6D7]">
              <div className="flex items-center gap-2">
                <span className="text-xs meta-stamp text-[#3D5947]">Base Magnitude:</span>
                {[1, 2, 3, 4, 5, 6].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      sound.playClick(280 + m * 30);
                      setVal1(m);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      val1 === m
                        ? 'bg-[#005b32] text-white shadow-xs'
                        : 'bg-white border border-[#D8E6D7] text-[#3D5947] hover:border-[#248b46]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  sound.playChime();
                  setMultiplier1((prev) => (prev === 1 ? -1 : 1));
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#E9A03F] hover:bg-[#D98E2E] text-white font-mono text-xs font-bold transition-all cursor-pointer shadow-xs"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>Flip Sign (× -1)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: VELOCITY × TIME (WHY - × - = +) */}
      {activePhase === 'velocity' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Submarine Movie Camera: Velocity (m/s) × Time (seconds) = Displacement</span>
            <div className="font-mono text-xs font-bold px-3 py-1.5 bg-white border border-[#D8E6D7] rounded-xl shadow-2xs">
              <span className={velocity >= 0 ? 'text-[#248b46]' : 'text-[#E76F51]'}>
                ({velocity > 0 ? `+${velocity}` : velocity} m/s)
              </span>
              <span className="text-[#6B8B74]"> × </span>
              <span className={time >= 0 ? 'text-[#2563EB]' : 'text-[#E9A03F]'}>
                ({time > 0 ? `+${time}` : time} s)
              </span>
              <span className="text-[#6B8B74]"> = </span>
              <span className={`text-sm ${displacement >= 0 ? 'text-[#005b32]' : 'text-[#E76F51]'}`}>
                {displacement > 0 ? `+${displacement}` : displacement} meters
              </span>
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-5 overflow-hidden select-none shadow-inner space-y-4">
            {/* Visual Narrative Box */}
            <div className="p-3.5 bg-white rounded-xl border border-[#D8E6D7] text-xs font-mono text-[#0F2417] flex items-center gap-2">
              <Film className="w-4 h-4 text-[#E9A03F] shrink-0" />
              <span>
                {velocity < 0 && time < 0 && (
                  <strong>
                    A submarine travels WEST at {Math.abs(velocity)} m/s. Rewinding film {Math.abs(time)} seconds into the PAST reveals it was {displacement} meters to the EAST (+{displacement} m)! Thus, (-{Math.abs(velocity)}) × (-{Math.abs(time)}) = +{displacement}!
                  </strong>
                )}
                {velocity < 0 && time >= 0 && (
                  <span>
                    A submarine travels WEST at {Math.abs(velocity)} m/s. After {time} seconds in the future, it is {Math.abs(displacement)} meters to the WEST ({displacement} m).
                  </span>
                )}
                {velocity >= 0 && time < 0 && (
                  <span>
                    A submarine travels EAST at {velocity} m/s. In the PAST {Math.abs(time)} seconds ago, it was {Math.abs(displacement)} meters to the WEST ({displacement} m).
                  </span>
                )}
                {velocity >= 0 && time >= 0 && (
                  <span>
                    A submarine travels EAST at {velocity} m/s for {time} seconds forward &rarr; arrives at +{displacement} m.
                  </span>
                )}
              </span>
            </div>

            {/* Ocean Coordinate Display */}
            <svg viewBox="0 0 500 120" className="w-full h-auto">
              {/* Sea Water Level */}
              <rect x="20" y="30" width="460" height="70" rx="8" fill="#DBEAFE" fillOpacity="0.4" stroke="#93C5FD" strokeWidth="1" />
              <line x1="250" y1="30" x2="250" y2="100" stroke="#005b32" strokeDasharray="3 3" strokeWidth="1.5" />
              <text x="250" y="22" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#005b32">DOCK (0m)</text>

              {/* Submarine Marker */}
              {(() => {
                const clamped = Math.max(-25, Math.min(25, displacement));
                const subX = 250 + (clamped / 25) * 200;
                return (
                  <g transform={`translate(${subX}, 65)`} className="transition-all duration-300">
                    <rect x="-20" y="-12" width="40" height="24" rx="10" fill={displacement >= 0 ? '#005b32' : '#E76F51'} />
                    <circle cx="10" cy="-2" r="3" fill="#FFFFFF" />
                    <line x1="0" y1="-12" x2="0" y2="-18" stroke="#0F2417" strokeWidth="2" />
                    <text x="0" y="24" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#0F2417">
                      {displacement > 0 ? `+${displacement}m` : `${displacement}m`}
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* Controls for Velocity and Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#D8E6D7]">
              <div className="space-y-1">
                <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                  <span>Velocity (Heading):</span>
                  <span className="font-bold text-[#0F2417] font-mono">{velocity > 0 ? `+${velocity} m/s (East)` : `${velocity} m/s (West)`}</span>
                </div>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  value={velocity}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setVelocity(v);
                    sound.playClick(300 + (v + 5) * 20);
                  }}
                  className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#005b32]"
                  aria-label="Velocity slider"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs meta-stamp text-[#3D5947]">
                  <span>Time Direction (Movie Tape):</span>
                  <span className="font-bold text-[#0F2417] font-mono">{time > 0 ? `+${time}s (Future)` : `${time}s (Past / Rewind)`}</span>
                </div>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  value={time}
                  onChange={(e) => {
                    const t = Number(e.target.value);
                    setTime(t);
                    sound.playClick(300 + (t + 5) * 20);
                  }}
                  className="w-full h-2 bg-[#D8E6D7] rounded-lg cursor-pointer accent-[#2563EB]"
                  aria-label="Time slider"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: THE HELIUM BALLOON (SUBTRACTING A NEGATIVE) */}
      {activePhase === 'balloon' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Why Subtracting a Negative is Positive: Removing sandbags causes you to RISE!</span>
            <div className="font-mono text-xs font-bold px-3 py-1.5 bg-white border border-[#D8E6D7] rounded-xl shadow-2xs">
              <span className="text-[#005b32]">+{gasBalloons} Balloons</span>
              <span className="text-[#6B8B74]"> - </span>
              <span className="text-[#E76F51]">{sandbags} Sandbags</span>
              <span className="text-[#6B8B74]"> = Altitude </span>
              <span className="text-sm font-bold text-[#005b32]">+{altitude} m</span>
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden select-none shadow-inner">
            {/* Balloon Visualizer */}
            <div className="h-56 w-48 relative flex flex-col items-center justify-end bg-white border border-[#D8E6D7] rounded-2xl p-4 shadow-xs">
              {/* Cloud level */}
              <div className="absolute top-4 left-3 right-3 text-center text-[10px] meta-stamp text-[#6B8B74] border-b border-dashed border-[#D8E6D7] pb-1">
                Altitude: {altitude}m
              </div>

              {/* Hot Air Balloon Basket position controlled by altitude */}
              <div
                className="absolute transition-all duration-300 flex flex-col items-center"
                style={{ bottom: `${Math.max(10, Math.min(130, 20 + altitude * 12))}px` }}
              >
                {/* Helium Balloon Envelope in Vibrant Jade */}
                <div className="w-16 h-18 rounded-full bg-gradient-to-t from-[#248b46] to-[#40ab5d] flex items-center justify-center text-white text-[10px] font-mono font-bold shadow-md">
                  +{gasBalloons}
                </div>
                {/* Ropes */}
                <div className="w-8 h-4 border-l border-r border-[#6B8B74]" />
                {/* Basket with sandbags */}
                <div className="w-10 h-7 bg-[#E9A03F] rounded-xs border border-[#B45309] flex items-center justify-center text-white text-[10px] font-mono font-bold shadow-xs">
                  -{sandbags}
                </div>
              </div>
            </div>

            {/* Interactive Addition / Subtraction Controls */}
            <div className="flex-1 space-y-4">
              <div className="p-4 bg-white rounded-xl border border-[#D8E6D7] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs meta-stamp text-[#005b32] font-bold">Helium Balloons (+1 each)</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (gasBalloons > 1) {
                          sound.playClick(240);
                          setGasBalloons(gasBalloons - 1);
                        }
                      }}
                      className="w-7 h-7 rounded-lg bg-[#EDF3ED] border border-[#D8E6D7] text-[#0F2417] font-bold cursor-pointer hover:bg-[#D8E6D7]"
                    >
                      -
                    </button>
                    <span className="font-mono font-bold w-6 text-center text-sm">{gasBalloons}</span>
                    <button
                      type="button"
                      onClick={() => {
                        if (gasBalloons < 10) {
                          sound.playClick(340);
                          setGasBalloons(gasBalloons + 1);
                        }
                      }}
                      className="w-7 h-7 rounded-lg bg-[#005b32] text-white font-bold cursor-pointer hover:bg-[#248b46]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#D8E6D7]">
                  <span className="text-xs meta-stamp text-[#E76F51] font-bold">Sandbag Weights (-1 each)</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (sandbags > 0) {
                          sound.playChime();
                          setSandbags(sandbags - 1);
                        }
                      }}
                      className="w-7 h-7 rounded-lg bg-[#FEE2E2] border border-[#FCA5A5] text-[#B91C1C] font-bold cursor-pointer hover:bg-[#FECACA]"
                      title="Removing a sandbag: -(-1) = +1"
                    >
                      -
                    </button>
                    <span className="font-mono font-bold w-6 text-center text-sm">{sandbags}</span>
                    <button
                      type="button"
                      onClick={() => {
                        if (sandbags < 8) {
                          sound.playClick(200);
                          setSandbags(sandbags + 1);
                        }
                      }}
                      className="w-7 h-7 rounded-lg bg-[#E76F51] text-white font-bold cursor-pointer hover:bg-[#DC2626]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#3D5947] bg-[#EDF3ED] p-3 rounded-xl border border-[#D8E6D7] flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
                <p>
                  Click the <strong>minus (-) button on Sandbags</strong>. Notice that subtracting a negative weight <em>increases</em> your altitude: <code className="font-mono font-bold text-[#005b32]">-(-1) = +1</code>!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed">
        <p>
          <strong className="text-[#0F2417]">The Vector Direction Axiom:</strong> In the ancient world, negative numbers were rejected because nobody could own &ldquo;negative 3 apples&rdquo;. But mathematics unlocked their power when recognized as <strong>directional vectors</strong>. Subtraction is simply adding the reversed vector.
        </p>
      </div>
    </div>
  );
};
