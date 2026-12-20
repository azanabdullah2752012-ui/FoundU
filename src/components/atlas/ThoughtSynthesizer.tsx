import React, { useState } from 'react';
import type { DisciplineTrack } from '../../types';
import { sound } from '../../utils/sound';
import { PenTool, Hash, Lightbulb } from 'lucide-react';

interface ThoughtSynthesizerProps {
  activeTrack: DisciplineTrack;
  onTrackChange: (track: DisciplineTrack) => void;
}

export const ThoughtSynthesizer: React.FC<ThoughtSynthesizerProps> = ({
  activeTrack,
  onTrackChange,
}) => {
  // Kinetic states for the artifact
  const [grammarCurrent, setGrammarCurrent] = useState<boolean>(true);
  const [mathCutAngle, setMathCutAngle] = useState<number>(45);
  const [logicGateState, setLogicGateState] = useState<boolean>(true);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white border border-[#D8E6D7] shadow-sm">
      {/* Background Reticle Grid & Ambient Volumetric Rake */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#248b46 0.75px, transparent 0.75px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#a2d89a]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative p-6 sm:p-8 lg:p-10 space-y-8">
        {/* Top Control Bar: Instrument Header & Mode Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2EDE2]">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#248b46] animate-pulse" />
              <span className="text-xs uppercase tracking-wider text-[#005b32] font-bold">
                Live experiment
              </span>
            </div>
            <h2 className="display-type text-2xl sm:text-3xl text-[#0F2417]">
              Experiment with a concept
            </h2>
          </div>

          {/* 3-Track Mode Selector */}
          <div className="flex items-center gap-1.5 p-1 bg-[#F4F7F4] rounded-2xl border border-[#D8E6D7] shadow-2xs self-start sm:self-auto">
            <button
              type="button"
              onClick={() => {
                sound.playClick(320);
                onTrackChange('grammar');
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                activeTrack === 'grammar'
                  ? 'bg-[#005b32] text-white shadow-xs font-semibold'
                  : 'text-[#3D5947] hover:text-[#0F2417] hover:bg-white/60'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Words &amp; Grammar</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick(360);
                onTrackChange('math');
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                activeTrack === 'math'
                  ? 'bg-[#005b32] text-white shadow-xs font-semibold'
                  : 'text-[#3D5947] hover:text-[#0F2417] hover:bg-white/60'
              }`}
            >
              <Hash className="w-3.5 h-3.5" />
              <span>Numbers &amp; Math</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick(400);
                onTrackChange('logic');
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                activeTrack === 'logic'
                  ? 'bg-[#005b32] text-white shadow-xs font-semibold'
                  : 'text-[#3D5947] hover:text-[#0F2417] hover:bg-white/60'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Logic &amp; Thinking</span>
            </button>
          </div>
        </div>

        {/* Central Kinetic Stage: The Live Phenomenon Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Visual Canvas (7 cols) */}
          <div className="lg:col-span-7 bg-[#F4F7F4] rounded-2xl border border-[#D8E6D7] p-6 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden shadow-inner">
            {/* Visual Phenomenon 1: Grammar Kinetic Circuit */}
            {activeTrack === 'grammar' && (
              <div className="w-full flex flex-col items-center space-y-4">
                <svg width="100%" height="90" viewBox="0 0 360 90" className="max-w-[340px]">
                  {/* Subject Battery Terminal */}
                  <rect x="20" y="25" width="70" height="40" rx="8" fill="#005b32" />
                  <text x="55" y="49" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">SUBJECT</text>
                  
                  {/* Connecting Wire & Live Electron Pulse */}
                  <line x1="90" y1="45" x2="160" y2="45" stroke={grammarCurrent ? '#248b46' : '#C8DBC8'} strokeWidth="3" strokeDasharray={grammarCurrent ? '6 4' : 'none'} className={grammarCurrent ? 'animate-pulse' : ''} />
                  
                  {/* Verb Kinetic Engine */}
                  <rect x="160" y="20" width="80" height="50" rx="10" fill="#E76F51" />
                  <text x="200" y="45" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">VERB</text>
                  <text x="200" y="58" fill="#FFFFFF" fontSize="9" opacity="0.8" fontFamily="sans-serif" textAnchor="middle">Action</text>

                  {/* Ground Wire */}
                  <line x1="240" y1="45" x2="290" y2="45" stroke={grammarCurrent ? '#248b46' : '#C8DBC8'} strokeWidth="3" />
                  <circle cx="290" cy="45" r="5" fill={grammarCurrent ? '#005b32' : '#C8DBC8'} />

                  {/* Spark indicator */}
                  {grammarCurrent && (
                    <circle cx="125" cy="45" r="4" fill="#E9A03F" className="animate-ping" />
                  )}
                </svg>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !grammarCurrent;
                      setGrammarCurrent(next);
                      if (next) sound.playSpark();
                      else sound.playThud();
                    }}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                      grammarCurrent ? 'bg-[#005b32] text-white shadow-2xs' : 'bg-white border border-[#D8E6D7] text-[#6B8B74]'
                    }`}
                  >
                    <span>Circuit: {grammarCurrent ? 'CONDUCTING' : 'OPEN (BROKEN)'}</span>
                  </button>
                  <span className="text-xs text-[#4A6B53]">
                    {grammarCurrent ? 'Complete sentence: the idea is clear.' : 'Incomplete sentence: something is missing.'}
                  </span>
                </div>
              </div>
            )}

            {/* Visual Phenomenon 2: Mathematics Spatial Cut & Continuum */}
            {activeTrack === 'math' && (
              <div className="w-full flex flex-col items-center space-y-4">
                <svg width="100%" height="90" viewBox="0 0 360 90" className="max-w-[340px]">
                  {/* Base Continuum Ruler */}
                  <line x1="20" y1="70" x2="340" y2="70" stroke="#C8DBC8" strokeWidth="2" strokeLinecap="round" />
                  <line x1="20" y1="65" x2="20" y2="75" stroke="#005b32" strokeWidth="2" />
                  <text x="20" y="86" fill="#005b32" fontSize="10" fontFamily="monospace" textAnchor="middle">0</text>
                  <line x1="180" y1="65" x2="180" y2="75" stroke="#005b32" strokeWidth="2" />
                  <text x="180" y="86" fill="#005b32" fontSize="10" fontFamily="monospace" textAnchor="middle">½</text>
                  <line x1="340" y1="65" x2="340" y2="75" stroke="#005b32" strokeWidth="2" />
                  <text x="340" y="86" fill="#005b32" fontSize="10" fontFamily="monospace" textAnchor="middle">1.0</text>

                  {/* Dynamic Scaled Spatial Cut */}
                  <rect x="20" y="20" width={160 + (mathCutAngle - 45) * 2} height="36" rx="6" fill="#248b46" fillOpacity="0.85" />
                  <rect x={180 + (mathCutAngle - 45) * 2} y="20" width={160 - (mathCutAngle - 45) * 2} height="36" rx="6" fill="#E76F51" fillOpacity="0.25" stroke="#E76F51" strokeDasharray="3 3" />

                  {/* Cut Needle */}
                  <line x1={180 + (mathCutAngle - 45) * 2} y1="12" x2={180 + (mathCutAngle - 45) * 2} y2="64" stroke="#005b32" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx={180 + (mathCutAngle - 45) * 2} cy="38" r="4" fill="#FFFFFF" stroke="#005b32" strokeWidth="2" />
                </svg>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#005b32] font-semibold">
                    First piece: {Math.round((0.5 + (mathCutAngle - 45) / 160) * 100)}%
                  </span>
                  <input
                    type="range"
                    min="15"
                    max="75"
                    value={mathCutAngle}
                    aria-label="Choose the size of the first piece"
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setMathCutAngle(v);
                      sound.playSlide(200 + v * 4);
                    }}
                    className="w-32 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Visual Phenomenon 3: Logic Valve & Binary Conducting */}
            {activeTrack === 'logic' && (
              <div className="w-full flex flex-col items-center space-y-4">
                <svg width="100%" height="90" viewBox="0 0 360 90" className="max-w-[340px]">
                  {/* Left Rail */}
                  <line x1="30" y1="45" x2="110" y2="45" stroke="#005b32" strokeWidth="3" />
                  
                  {/* Mechanical Knife Switch */}
                  <line 
                    x1="110" 
                    y1="45" 
                    x2={logicGateState ? "190" : "175"} 
                    y2={logicGateState ? "45" : "20"} 
                    stroke={logicGateState ? "#248b46" : "#DC2626"} 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    className="transition-all duration-200"
                  />
                  <circle cx="110" cy="45" r="4" fill="#005b32" />

                  {/* Right Rail */}
                  <circle cx="190" cy="45" r="4" fill={logicGateState ? "#248b46" : "#D8E6D7"} />
                  <line x1="190" y1="45" x2="260" y2="45" stroke={logicGateState ? "#248b46" : "#D8E6D7"} strokeWidth="3" />

                  {/* Output Light Bulb */}
                  <circle cx="280" cy="45" r="16" fill={logicGateState ? "#FDF8E2" : "#EDF3ED"} stroke={logicGateState ? "#E9A03F" : "#D8E6D7"} strokeWidth="2" />
                  {logicGateState && (
                    <circle cx="280" cy="45" r="22" fill="#E9A03F" fillOpacity="0.2" className="animate-ping" />
                  )}
                  <text x="280" y="49" fill={logicGateState ? "#B45309" : "#6B8B74"} fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    {logicGateState ? "1" : "0"}
                  </text>
                </svg>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !logicGateState;
                      if (next) {
                        sound.playSpark();
                        setTimeout(() => sound.playChime(), 120);
                      } else {
                        sound.playThud();
                      }
                      setLogicGateState(next);
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      logicGateState ? 'bg-[#005b32] text-white shadow-2xs' : 'bg-white border border-[#D8E6D7] text-[#6B8B74]'
                    }`}
                  >
                    <span>Switch: {logicGateState ? 'ON (TRUE)' : 'OFF (FALSE)'}</span>
                  </button>
                  <span className="text-xs text-[#4A6B53]">
                    Result: <strong className={logicGateState ? 'text-[#005b32]' : 'text-[#DC2626]'}>{logicGateState ? 'TRUE' : 'FALSE'}</strong>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right Editorial Insight (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#248b46] font-bold">
              {activeTrack === 'grammar' && 'Track 1 · Words & Sentences'}
              {activeTrack === 'math' && 'Track 2 · Numbers & Math'}
              {activeTrack === 'logic' && 'Track 3 · Logic & Thinking'}
            </span>
            <h3 className="display-type text-xl sm:text-2xl text-[#0F2417] leading-snug">
              {activeTrack === 'grammar' && 'Sentences Are Like Electric Wires'}
              {activeTrack === 'math' && 'Fractions Are Just Fair Slices'}
              {activeTrack === 'logic' && 'True or False (How Computers Think)'}
            </h3>
            <p className="text-xs sm:text-sm text-[#4A6B53] leading-relaxed">
              {activeTrack === 'grammar' && 'Every complete sentence needs someone doing something. The Subject is who does it, and the Verb is what they did!'}
              {activeTrack === 'math' && 'Fractions are not scary math symbols. They are just slicing a pizza or a piece of land fairly. Drag the slider to cut the bar in half.'}
              {activeTrack === 'logic' && 'A switch is either ON (1 = True) or OFF (0 = False). When the switch closes, the light bulb turns on. That is the secret behind every computer chip.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
