import React, { useState } from 'react';
import { Lightbulb, Binary, Cpu } from 'lucide-react';
import { sound } from '../../../utils/sound';

type Phase = 'bit' | 'gates';
type GateType = 'AND' | 'OR' | 'NOT';

export const ActL1BinaryTruth: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('bit');

  // Phase 1: Single Bit
  const [bitState, setBitState] = useState<boolean>(false);

  // Phase 2: Logic Gates
  const [activeGate, setActiveGate] = useState<GateType>('AND');
  const [inputA, setInputA] = useState<boolean>(false);
  const [inputB, setInputB] = useState<boolean>(false);

  // Compute Gate Output
  const computeOutput = () => {
    switch (activeGate) {
      case 'AND':
        return inputA && inputB;
      case 'OR':
        return inputA || inputB;
      case 'NOT':
        return !inputA;
    }
  };

  const gateOutput = computeOutput();

  const toggleA = () => {
    const next = !inputA;
    if (next) sound.playSpark();
    else sound.playThud();
    setInputA(next);
  };

  const toggleB = () => {
    const next = !inputB;
    if (next) sound.playSpark();
    else sound.playThud();
    setInputB(next);
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Header & Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#7C3AED]">
          Logic Modes:
        </div>

        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('bit');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'bit'
                ? 'bg-[#7C3AED] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: The Single Bit (0 / 1)
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('gates');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'gates'
                ? 'bg-[#7C3AED] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: AND, OR, NOT Gates
          </button>
        </div>
      </div>

      {/* PHASE 1: THE SINGLE BIT (0 / 1, FALSE / TRUE) */}
      {activePhase === 'bit' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Every truth claim in mathematics and computing reduces to a binary switch</span>
            <div className={`px-3 py-1 rounded-full font-mono text-xs font-bold ${
              bitState ? 'bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9]' : 'bg-[#EDF3ED] text-[#6B8B74]'
            }`}>
              State: {bitState ? 'TRUE (1)' : 'FALSE (0)'}
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-8 flex flex-col items-center justify-center select-none shadow-inner space-y-6">
            {/* The Tactile Switch and Lightbulb */}
            <div className="flex flex-col sm:flex-row items-center gap-12">
              {/* Tactile Toggle Switch */}
              <div className="flex flex-col items-center space-y-3">
                <span className="text-xs meta-stamp text-[#6B8B74]">Tactile Switch</span>
                <button
                  type="button"
                  onClick={() => {
                    const next = !bitState;
                    if (next) {
                      sound.playSpark();
                      setTimeout(() => sound.playChime(), 100);
                    } else {
                      sound.playThud();
                    }
                    setBitState(next);
                  }}
                  className={`w-24 h-12 rounded-full p-1 transition-all cursor-pointer flex items-center shadow-md ${
                    bitState ? 'bg-[#005b32]' : 'bg-[#D8E6D7]'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center font-mono font-black text-sm transition-transform ${
                    bitState ? 'translate-x-12 text-[#005b32]' : 'translate-x-0 text-[#6B8B74]'
                  }`}>
                    {bitState ? '1' : '0'}
                  </div>
                </button>
                <span className="font-mono text-xs font-bold text-[#0F2417]">
                  {bitState ? 'CLOSED (Conducting)' : 'OPEN (Broken)'}
                </span>
              </div>

              {/* Wire */}
              <div className={`hidden sm:block h-1 w-20 rounded-full transition-all duration-300 ${
                bitState ? 'bg-[#248b46] shadow-[0_0_12px_#248b46]' : 'bg-[#D8E6D7]'
              }`} />

              {/* Glowing Output Lightbulb */}
              <div className="flex flex-col items-center space-y-3">
                <span className="text-xs meta-stamp text-[#6B8B74]">Truth Output</span>
                <div className={`w-24 h-24 rounded-2xl border flex items-center justify-center transition-all duration-300 ${
                  bitState
                    ? 'bg-amber-100 border-[#E9A03F] shadow-[0_0_30px_rgba(233,160,63,0.6)] text-[#B45309]'
                    : 'bg-white border-[#D8E6D7] text-[#D8E6D7]'
                }`}>
                  <Lightbulb className="w-12 h-12" />
                </div>
                <span className="font-mono text-xs font-bold text-[#0F2417]">
                  {bitState ? 'LIGHT EMITTED' : 'DARKNESS'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: AND, OR, NOT LOGIC GATES */}
      {activePhase === 'gates' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs meta-stamp text-[#3D5947]">
              Combine single bits using fundamental logic gates to produce complex reasoning
            </span>
            {/* Gate Mode Selector */}
            <div className="flex gap-1 bg-[#EDF3ED] p-1 rounded-xl border border-[#D8E6D7] text-xs font-mono font-bold">
              {(['AND', 'OR', 'NOT'] as GateType[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setActiveGate(g);
                  }}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    activeGate === g
                      ? 'bg-[#7C3AED] text-white shadow-xs'
                      : 'text-[#3D5947] hover:text-[#0F2417]'
                  }`}
                >
                  {g} Gate
                </button>
              ))}
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Inputs A & B */}
              <div className="space-y-4">
                <div className="p-3 bg-white rounded-xl border border-[#D8E6D7] flex items-center justify-between gap-4 shadow-2xs">
                  <span className="text-xs meta-stamp text-[#0F2417]">Input A:</span>
                  <button
                    type="button"
                    onClick={toggleA}
                    className={`px-3 py-1 rounded-lg font-mono text-xs font-bold cursor-pointer transition-all ${
                      inputA ? 'bg-[#005b32] text-white' : 'bg-[#EDF3ED] text-[#6B8B74]'
                    }`}
                  >
                    {inputA ? '1 (TRUE)' : '0 (FALSE)'}
                  </button>
                </div>

                {activeGate !== 'NOT' && (
                  <div className="p-3 bg-white rounded-xl border border-[#D8E6D7] flex items-center justify-between gap-4 shadow-2xs">
                    <span className="text-xs meta-stamp text-[#0F2417]">Input B:</span>
                    <button
                      type="button"
                      onClick={toggleB}
                      className={`px-3 py-1 rounded-lg font-mono text-xs font-bold cursor-pointer transition-all ${
                        inputB ? 'bg-[#005b32] text-white' : 'bg-[#EDF3ED] text-[#6B8B74]'
                      }`}
                    >
                      {inputB ? '1 (TRUE)' : '0 (FALSE)'}
                    </button>
                  </div>
                )}
              </div>

              {/* Gate Visual Engine */}
              <div className="p-5 bg-white rounded-2xl border-2 border-[#7C3AED] text-center shadow-md space-y-1">
                <Cpu className="w-8 h-8 text-[#7C3AED] mx-auto mb-1" />
                <span className="font-mono text-lg font-black text-[#0F2417]">{activeGate} Logic Gate</span>
                <span className="text-[11px] text-[#6B8B74] block">
                  {activeGate === 'AND' && 'Both inputs must be 1 to output 1'}
                  {activeGate === 'OR' && 'At least one input must be 1 to output 1'}
                  {activeGate === 'NOT' && 'Inverts input: 1 becomes 0, 0 becomes 1'}
                </span>
              </div>

              {/* Output Bulb */}
              <div className="flex flex-col items-center space-y-2">
                <div className={`w-20 h-20 rounded-2xl border flex items-center justify-center transition-all ${
                  gateOutput
                    ? 'bg-amber-100 border-[#E9A03F] shadow-[0_0_25px_rgba(233,160,63,0.6)] text-[#B45309]'
                    : 'bg-white border-[#D8E6D7] text-[#D8E6D7]'
                }`}>
                  <Lightbulb className="w-10 h-10" />
                </div>
                <span className="font-mono text-xs font-bold" style={{ color: gateOutput ? '#005b32' : '#6B8B74' }}>
                  Output: {gateOutput ? '1 (TRUE)' : '0 (FALSE)'}
                </span>
              </div>
            </div>

            {/* Live Truth Table */}
            <div className="bg-white rounded-xl border border-[#D8E6D7] overflow-hidden shadow-xs">
              <div className="px-4 py-2 bg-[#EDF3ED] border-b border-[#D8E6D7] text-xs meta-stamp text-[#3D5947]">
                Live Truth Table ({activeGate})
              </div>
              <table className="w-full font-mono text-xs text-center">
                <thead>
                  <tr className="border-b border-[#D8E6D7] text-[#6B8B74]">
                    <th className="py-2">Input A</th>
                    {activeGate !== 'NOT' && <th className="py-2">Input B</th>}
                    <th className="py-2 text-[#7C3AED]">Output</th>
                  </tr>
                </thead>
                <tbody>
                  {activeGate === 'AND' && [
                    { a: 0, b: 0, out: 0, active: !inputA && !inputB },
                    { a: 0, b: 1, out: 0, active: !inputA && inputB },
                    { a: 1, b: 0, out: 0, active: inputA && !inputB },
                    { a: 1, b: 1, out: 1, active: inputA && inputB },
                  ].map((row, i) => (
                    <tr key={i} className={row.active ? 'bg-[#E8F5E9] font-bold text-[#005b32]' : 'text-[#3D5947]'}>
                      <td className="py-1.5">{row.a}</td>
                      <td className="py-1.5">{row.b}</td>
                      <td className="py-1.5">{row.out}</td>
                    </tr>
                  ))}

                  {activeGate === 'OR' && [
                    { a: 0, b: 0, out: 0, active: !inputA && !inputB },
                    { a: 0, b: 1, out: 1, active: !inputA && inputB },
                    { a: 1, b: 0, out: 1, active: inputA && !inputB },
                    { a: 1, b: 1, out: 1, active: inputA && inputB },
                  ].map((row, i) => (
                    <tr key={i} className={row.active ? 'bg-[#E8F5E9] font-bold text-[#005b32]' : 'text-[#3D5947]'}>
                      <td className="py-1.5">{row.a}</td>
                      <td className="py-1.5">{row.b}</td>
                      <td className="py-1.5">{row.out}</td>
                    </tr>
                  ))}

                  {activeGate === 'NOT' && [
                    { a: 0, out: 1, active: !inputA },
                    { a: 1, out: 0, active: inputA },
                  ].map((row, i) => (
                    <tr key={i} className={row.active ? 'bg-[#E8F5E9] font-bold text-[#005b32]' : 'text-[#3D5947]'}>
                      <td className="py-1.5">{row.a}</td>
                      <td className="py-1.5">{row.out}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Binary className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">How Computers Think:</strong> Every computer, phone, and video game in the world is built from billions of tiny on/off switches (0 and 1) connected by simple AND, OR, and NOT rules!
        </p>
      </div>
    </div>
  );
};
