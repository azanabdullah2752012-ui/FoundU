import React, { useState } from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { sound } from '../../../utils/sound';

type MarkType = '.' | ',' | ';' | '?' | '!';

interface PunctuationSlot {
  id: number;
  expected: MarkType;
  selected: MarkType | null;
  leftWord: string;
  rightWord: string;
}

export const ActG4PunctuationTraffic: React.FC = () => {
  const [slots, setSlots] = useState<PunctuationSlot[]>([
    { id: 1, expected: '.', selected: null, leftWord: 'The heavy iron engine roared', rightWord: 'smoke billowed into the midnight sky' },
    { id: 2, expected: ',', selected: null, leftWord: 'As the train curved around the mountain', rightWord: 'the rails began to sing' },
    { id: 3, expected: '?', selected: null, leftWord: 'Would they reach the border before dawn', rightWord: 'no one could say for certain' },
    { id: 4, expected: '!', selected: null, leftWord: 'Suddenly the signal light flashed green', rightWord: 'they were clear' },
  ]);

  const [activeSlotId, setActiveSlotId] = useState<number>(1);
  const [isPlayingRhythm, setIsPlayingRhythm] = useState<boolean>(false);

  const PUNCTUATION_MEANINGS: Record<MarkType, { name: string; metaphor: string; cadence: string; color: string }> = {
    '.': {
      name: 'Period (Full Stop)',
      metaphor: 'Red Traffic Light',
      cadence: 'Complete thought concluded. Voice drops to baseline. Full breath stop.',
      color: '#DC2626',
    },
    ',': {
      name: 'Comma',
      metaphor: 'Yellow Yield Sign',
      cadence: 'Half-second pause. Voice remains buoyant without dropping pitch.',
      color: '#E9A03F',
    },
    ';': {
      name: 'Semicolon',
      metaphor: 'Suspension Bridge',
      cadence: 'Bridges two complete sentences that are too closely related for a period.',
      color: '#2563EB',
    },
    '?': {
      name: 'Question Mark',
      metaphor: 'The Rising Hook',
      cadence: 'Voice pitch rises upward at the end, leaving an open loop for an answer.',
      color: '#7C3AED',
    },
    '!': {
      name: 'Exclamation Point',
      metaphor: 'The Spark Plug',
      cadence: 'Sudden spike in volume and emotional intensity.',
      color: '#005b32',
    },
  };

  const handleSelectMark = (slotId: number, mark: MarkType) => {
    const slot = slots.find((s) => s.id === slotId);
    if (slot && mark === slot.expected) {
      sound.playSnap();
    } else {
      sound.playClick(350);
    }
    setSlots((prev) => {
      const next = prev.map((s) => (s.id === slotId ? { ...s, selected: mark } : s));
      if (next.every((s) => s.selected === s.expected)) {
        setTimeout(() => sound.playChime(), 180);
      }
      return next;
    });
  };

  const playSentenceAudioCadence = () => {
    setIsPlayingRhythm(true);
    sound.playClick(240);
    setTimeout(() => sound.playClick(280), 300);
    setTimeout(() => sound.playClick(320), 600);
    setTimeout(() => {
      sound.playChime();
      setIsPlayingRhythm(false);
    }, 1200);
  };

  const allSolved = slots.every((s) => s.selected === s.expected);

  return (
    <div className="space-y-6 pt-2">
      {/* Header & Meta */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#005b32]">
          Drop the right punctuation mark into each slot:
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={playSentenceAudioCadence}
            disabled={isPlayingRhythm}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white text-xs meta-stamp font-bold transition-all cursor-pointer shadow-xs disabled:opacity-50"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isPlayingRhythm ? 'Playing Rhythm...' : 'Listen to Cadence'}</span>
          </button>
        </div>
      </div>

      {/* The 5 Traffic Lights Reference Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {(['.', ',', ';', '?', '!'] as MarkType[]).map((mark) => {
          const info = PUNCTUATION_MEANINGS[mark];
          return (
            <div key={mark} className="p-3 bg-white rounded-xl border border-[#D8E6D7] text-center shadow-2xs space-y-1">
              <span className="font-mono text-2xl font-black block" style={{ color: info.color }}>
                {mark}
              </span>
              <span className="text-[10px] meta-stamp font-bold text-[#0F2417] block leading-tight">
                {info.name}
              </span>
              <span className="text-[9px] text-[#6B8B74] block">{info.metaphor}</span>
            </div>
          );
        })}
      </div>

      {/* Interactive Punctuation Workbench */}
      <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
        <div className="flex items-center justify-between text-xs meta-stamp text-[#3D5947]">
          <span>Insert the proper traffic control mark at each checkpoint</span>
          <span className="font-mono font-bold text-[#005b32]">
            {slots.filter((s) => s.selected === s.expected).length} of {slots.length} Calibrated
          </span>
        </div>

        {/* Narrative Flow Passage with Checkpoints */}
        <div className="space-y-4">
          {slots.map((slot) => {
            const isCorrect = slot.selected === slot.expected;
            return (
              <div
                key={slot.id}
                onClick={() => setActiveSlotId(slot.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  activeSlotId === slot.id
                    ? 'bg-white border-[#005b32] ring-2 ring-[#005b32]/10 shadow-sm'
                    : 'bg-white/80 border-[#D8E6D7]'
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-2 text-base sm:text-lg font-sans font-bold text-[#0F2417]">
                  <span>{slot.leftWord}</span>
                  {/* Slot Button */}
                  <span
                    className={`inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-lg font-mono font-black text-sm border transition-all ${
                      slot.selected
                        ? isCorrect
                          ? 'bg-[#E8F5E9] text-[#005b32] border-[#248b46]'
                          : 'bg-[#FEE2E2] text-[#DC2626] border-[#FCA5A5]'
                        : 'bg-[#EDF3ED] text-[#6B8B74] border-dashed border-[#D8E6D7]'
                    }`}
                  >
                    {slot.selected || '?'}
                  </span>
                  <span className="text-[#3D5947]">{slot.rightWord}.</span>
                </div>

                {/* Mark Selection Row for Active Slot */}
                {activeSlotId === slot.id && (
                  <div className="mt-3 pt-3 border-t border-[#D8E6D7] flex flex-wrap items-center gap-2">
                    <span className="text-[10px] meta-stamp text-[#6B8B74] mr-2">Assign Traffic Mark:</span>
                    {(['.', ',', ';', '?', '!'] as MarkType[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectMark(slot.id, m);
                        }}
                        className={`w-8 h-8 rounded-lg font-mono font-black text-sm border transition-all cursor-pointer ${
                          slot.selected === m
                            ? 'bg-[#005b32] text-white border-[#005b32] shadow-xs'
                            : 'bg-[#EDF3ED] border-[#D8E6D7] text-[#0F2417] hover:border-[#005b32]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                    {slot.selected && (
                      <span className="ml-auto text-xs font-mono font-bold" style={{ color: isCorrect ? '#005b32' : '#DC2626' }}>
                        {isCorrect ? '✓ Correct Cadence' : '✗ Try another signal'}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {allSolved && (
          <div className="p-4 bg-[#E8F5E9] border border-[#C8E6C9] rounded-xl flex items-center justify-between text-xs meta-stamp text-[#005b32] font-bold shadow-xs animate-fadeIn">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#248b46]" />
              <span>Awesome! You nailed all 4 punctuation marks! The sentences read smoothly and clearly.</span>
            </div>
          </div>
        )}
      </div>

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed">
        <p>
          <strong className="text-[#0F2417]">Traffic Lights for Reading:</strong> Punctuation tells people when to pause and when to stop. Periods are red lights (stop!), commas are yellow lights (take a quick breath), and exclamation marks are sirens (exciting!). Without them, words crash into each other!
        </p>
      </div>
    </div>
  );
};
