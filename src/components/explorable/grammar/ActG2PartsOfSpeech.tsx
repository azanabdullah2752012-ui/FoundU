import React, { useState } from 'react';
import { Box, Sparkles, Wind, MapPin } from 'lucide-react';
import { sound } from '../../../utils/sound';

type Phase = 'sandbox' | 'sorter';

export const ActG2PartsOfSpeech: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('sandbox');

  // Layer Toggles
  const [hasNoun, setHasNoun] = useState<boolean>(true);
  const [hasVerb, setHasVerb] = useState<boolean>(true);
  const [hasAdjective, setHasAdjective] = useState<boolean>(true);
  const [hasAdverb, setHasAdverb] = useState<boolean>(true);
  const [hasPreposition, setHasPreposition] = useState<boolean>(true);

  // Selected Lexemes
  const [noun, setNoun] = useState<'falcon' | 'comet' | 'sailboat'>('falcon');
  const [verb, setVerb] = useState<'soars' | 'ignites' | 'glides'>('soars');
  const [adjective, setAdjective] = useState<'golden' | 'frosted' | 'obsidian'>('golden');
  const [adverb, setAdverb] = useState<'swiftly' | 'silently' | 'fiercely'>('swiftly');
  const [preposition, setPreposition] = useState<'above the pines' | 'through the aurora' | 'across the bay'>('above the pines');

  // Phase 2: Sorter State
  const [sorterScore, setSorterScore] = useState<number>(0);
  const [currentWordIdx, setCurrentWordIdx] = useState<number>(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const SORT_ITEMS = [
    { word: 'Mountain', category: 'Noun', role: 'Solid physical matter / atomic entity', hint: 'Can you touch it or weigh it? It is a noun.' },
    { word: 'Ignite', category: 'Verb', role: 'Kinetic engine / energetic transformation', hint: 'Is it something you can DO? It is a verb.' },
    { word: 'Luminous', category: 'Adjective', role: 'Optical filter / sensory modifier', hint: 'Does it describe what matter looks, feels, or tastes like? It is an adjective.' },
    { word: 'Beneath', category: 'Preposition', role: '3D spatial coordinate anchor', hint: 'Does it tell you WHERE something is in 3D space relative to something else? It is a preposition.' },
    { word: 'Rapidly', category: 'Adverb', role: 'Velocity & intensity throttle', hint: 'Does it modulate HOW fast or hard an action happens? It is an adverb.' },
    { word: 'Curiosity', category: 'Noun', role: 'Abstract mental matter / concept', hint: 'An idea or state of being that acts as a subject or object is still a noun.' },
  ];

  const currentItem = SORT_ITEMS[currentWordIdx];

  const handleSort = (category: string) => {
    if (category === currentItem.category) {
      sound.playChime();
      setSorterScore((prev) => prev + 1);
      setFeedback(`✓ Correct! "${currentItem.word}" is a ${currentItem.category}: ${currentItem.role}`);
      setTimeout(() => {
        setFeedback(null);
        setCurrentWordIdx((prev) => (prev + 1) % SORT_ITEMS.length);
      }, 1200);
    } else {
      sound.playThud();
      setFeedback(`✗ Not quite. "${currentItem.word}" functions as a ${currentItem.category}. ${currentItem.hint}`);
    }
  };

  // Color mapping based on adjective
  const getSubjectColor = () => {
    if (!hasAdjective) return '#64748B'; // Raw wireframe slate
    switch (adjective) {
      case 'golden': return '#D97706'; // Warm gold
      case 'frosted': return '#0284C7'; // Ice cyan
      case 'obsidian': return '#1E293B'; // Deep dark obsidian
    }
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Phase Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#005b32]">
          Interactive Modes:
        </div>

        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('sandbox');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'sandbox'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 1: The Visual World Sandbox
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('sorter');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'sorter'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            Phase 2: Word Sorter Bench
          </button>
        </div>
      </div>

      {/* =========================================================================
          PHASE 1: THE VISUAL WORLD SANDBOX
      ========================================================================= */}
      {activePhase === 'sandbox' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs meta-stamp text-[#3D5947]">
              Words are reality construction tools. Toggle each grammatical layer to observe dimensions appearing and dissolving.
            </span>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-[#005b32] font-bold">Matter (Noun) + Engine (Verb)</span>
              <span className="text-[#6B8B74]">+ Modifiers</span>
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
            {/* Live Visual Canvas / SVG Viewport */}
            <div className="relative w-full h-64 bg-white rounded-2xl border border-[#D8E6D7] overflow-hidden shadow-xs flex items-center justify-center">
              <svg viewBox="0 0 500 240" className="w-full h-full">
                <defs>
                  <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={hasPreposition ? '#E8F5E9' : '#FFFFFF'} />
                    <stop offset="100%" stopColor={hasPreposition ? '#C8E6C9' : '#F1F5F9'} />
                  </linearGradient>
                </defs>

                {/* Sky Background */}
                <rect x="0" y="0" width="500" height="240" fill="url(#skyGrad)" />

                {/* Preposition: 3D Spatial Ground Layer */}
                {hasPreposition && (
                  <g className="transition-opacity duration-500 ease-in-out">
                    {preposition === 'above the pines' && (
                      <g fill="#005b32" fillOpacity="0.8">
                        {/* Pine forest silhouettes */}
                        <polygon points="40,240 60,160 80,240" />
                        <polygon points="70,240 95,140 120,240" />
                        <polygon points="110,240 135,170 160,240" />
                        <polygon points="280,240 310,150 340,240" />
                        <polygon points="330,240 355,165 380,240" />
                        <polygon points="370,240 400,140 430,240" />
                        <polygon points="420,240 450,175 480,240" />
                        <line x1="0" y1="230" x2="500" y2="230" stroke="#005b32" strokeWidth="4" />
                      </g>
                    )}
                    {preposition === 'through the aurora' && (
                      <g fill="none" stroke="#10B981" strokeWidth="18" strokeOpacity="0.3" strokeLinecap="round">
                        <path d="M 0,90 Q 150,30 250,90 T 500,60" />
                        <path d="M 0,130 Q 180,70 300,120 T 500,100" stroke="#8B5CF6" strokeWidth="14" />
                      </g>
                    )}
                    {preposition === 'across the bay' && (
                      <g fill="#0284C7" fillOpacity="0.5">
                        <path d="M 0,180 Q 120,160 250,180 T 500,180 L 500,240 L 0,240 Z" />
                        <path d="M 0,200 Q 150,190 300,200 T 500,200 L 500,240 L 0,240 Z" fill="#0369A1" fillOpacity="0.7" />
                      </g>
                    )}
                  </g>
                )}

                {/* Adverb: Speed Streaks & Kinetic Vectors */}
                {hasVerb && hasAdverb && (
                  <g stroke="#94A3B8" strokeWidth="2" strokeDasharray="8 6" opacity="0.6">
                    <line x1="60" y1="90" x2="190" y2="90" />
                    <line x1="40" y1="110" x2="170" y2="110" />
                    <line x1="80" y1="130" x2="200" y2="130" />
                    {adverb === 'swiftly' && (
                      <g stroke="#248b46" strokeWidth="2.5">
                        <line x1="100" y1="80" x2="160" y2="80" />
                        <line x1="70" y1="120" x2="150" y2="120" />
                      </g>
                    )}
                  </g>
                )}

                {/* Noun: The Physical Matter */}
                {hasNoun ? (
                  <g transform="translate(250, 110)">
                    {noun === 'falcon' && (
                      <g fill={getSubjectColor()} stroke={hasAdjective ? '#78350F' : '#334155'} strokeWidth="2">
                        {/* Falcon Body & Dynamic Wings */}
                        <path d={hasVerb ? "M -35,-15 C -20,-45 20,-45 35,-15 C 20,-5 10,15 0,35 C -10,15 -20,-5 -35,-15 Z" : "M -20,-10 C -15,-20 15,-20 20,-10 C 15,10 10,25 0,30 C -10,25 -15,10 -20,-10 Z"} />
                        {/* Eye */}
                        <circle cx="0" cy="-22" r="2.5" fill="#FFFFFF" />
                        {/* Aura glow when adjective enabled */}
                        {hasAdjective && adjective === 'golden' && (
                          <circle cx="0" cy="0" r="42" fill="#FDE68A" fillOpacity="0.25" className="animate-pulse" />
                        )}
                      </g>
                    )}

                    {noun === 'comet' && (
                      <g>
                        {/* Comet Tail */}
                        {hasVerb && (
                          <polygon points="-80,0 -15,-12 -15,12" fill={hasAdjective ? '#FDE68A' : '#CBD5E1'} fillOpacity="0.7" />
                        )}
                        {/* Comet Core */}
                        <circle cx="0" cy="0" r="18" fill={getSubjectColor()} stroke="#1E293B" strokeWidth="2" />
                      </g>
                    )}

                    {noun === 'sailboat' && (
                      <g fill={getSubjectColor()} stroke="#334155" strokeWidth="2">
                        <path d="M -30,15 L 30,15 L 20,28 L -20,28 Z" />
                        <polygon points="0,12 0,-30 25,12" fill={hasAdjective ? (adjective === 'golden' ? '#FBBF24' : '#E0F2FE') : '#E2E8F0'} />
                      </g>
                    )}
                  </g>
                ) : (
                  <text x="250" y="125" textAnchor="middle" fill="#DC2626" fontStyle="italic" fontSize="14" fontFamily="sans-serif">
                    [ No Entity Exists in Matter ]
                  </text>
                )}

                {/* Preposition Absence Warning */}
                {!hasPreposition && hasNoun && (
                  <text x="250" y="225" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace">
                    Void State: Entity is floating with no 3D spatial coordinate anchor.
                  </text>
                )}
              </svg>

              {/* Layer Badges Overlay */}
              <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${hasNoun ? 'bg-[#005b32] text-white' : 'bg-[#E2E8F0] text-[#64748B]'}`}>
                  Noun: {hasNoun ? noun : 'OFF'}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${hasVerb ? 'bg-[#248b46] text-white' : 'bg-[#E2E8F0] text-[#64748B]'}`}>
                  Verb: {hasVerb ? verb : 'OFF'}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${hasAdjective ? 'bg-[#E76F51] text-white' : 'bg-[#E2E8F0] text-[#64748B]'}`}>
                  Adjective: {hasAdjective ? adjective : 'OFF'}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${hasAdverb ? 'bg-[#0284C7] text-white' : 'bg-[#E2E8F0] text-[#64748B]'}`}>
                  Adverb: {hasAdverb ? adverb : 'OFF'}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${hasPreposition ? 'bg-[#D97706] text-white' : 'bg-[#E2E8F0] text-[#64748B]'}`}>
                  Preposition: {hasPreposition ? preposition : 'OFF'}
                </span>
              </div>
            </div>

            {/* Assembled Sentence Display */}
            <div className="bg-white p-5 rounded-2xl border border-[#D8E6D7] text-center shadow-xs">
              <span className="text-[11px] meta-stamp text-[#6B8B74] block mb-2">Your Built Sentence</span>
              <p className="font-sans font-extrabold text-2xl sm:text-3xl text-[#0F2417] leading-relaxed">
                The{' '}
                {hasAdjective && (
                  <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEE2E2] text-[#E76F51] border border-[#FCA5A5] font-sans font-bold text-lg align-middle mx-1">
                    {adjective}
                  </span>
                )}{' '}
                {hasNoun ? (
                  <strong className="text-[#005b32]">{noun}</strong>
                ) : (
                  <span className="text-[#DC2626] italic">[---]</span>
                )}{' '}
                {hasVerb ? (
                  <strong className="text-[#248b46]">{verb}</strong>
                ) : (
                  <span className="text-[#DC2626] italic">[is frozen]</span>
                )}{' '}
                {hasAdverb && (
                  <span className="inline-block px-2 py-0.5 rounded-md bg-[#E0F2FE] text-[#0284C7] border border-[#BAE6FD] font-sans font-bold text-lg align-middle mx-1">
                    {adverb}
                  </span>
                )}{' '}
                {hasPreposition && (
                  <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] font-sans font-bold text-lg align-middle mx-1">
                    {preposition}
                  </span>
                )}.
              </p>
            </div>

            {/* Core Noun & Verb Matter Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 border-b border-[#D8E6D7]">
              {/* Noun Control */}
              <div className="p-3.5 rounded-xl bg-white border border-[#D8E6D7] space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs meta-stamp text-[#005b32] font-bold">Base Noun (Physical Matter)</span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setHasNoun(!hasNoun);
                    }}
                    className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                      hasNoun ? 'bg-[#005b32]' : 'bg-[#D8E6D7]'
                    }`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      hasNoun ? 'left-5' : 'left-1'
                    }`} />
                  </button>
                </div>
                <div className="flex gap-1.5 pt-1">
                  {(['falcon', 'comet', 'sailboat'] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      disabled={!hasNoun}
                      onClick={() => {
                        sound.playSnap();
                        setNoun(n);
                      }}
                      className={`px-3 py-1 rounded text-xs font-mono cursor-pointer transition-all ${
                        noun === n && hasNoun
                          ? 'bg-[#005b32] text-white font-bold shadow-2xs'
                          : 'bg-[#EDF3ED] text-[#3D5947] hover:border-[#005b32]'
                      } ${!hasNoun ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verb Control */}
              <div className="p-3.5 rounded-xl bg-white border border-[#D8E6D7] space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs meta-stamp text-[#248b46] font-bold">Base Verb (Kinetic Engine)</span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setHasVerb(!hasVerb);
                    }}
                    className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                      hasVerb ? 'bg-[#248b46]' : 'bg-[#D8E6D7]'
                    }`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      hasVerb ? 'left-5' : 'left-1'
                    }`} />
                  </button>
                </div>
                <div className="flex gap-1.5 pt-1">
                  {(['soars', 'ignites', 'glides'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      disabled={!hasVerb}
                      onClick={() => {
                        sound.playSnap();
                        setVerb(v);
                      }}
                      className={`px-3 py-1 rounded text-xs font-mono cursor-pointer transition-all ${
                        verb === v && hasVerb
                          ? 'bg-[#248b46] text-white font-bold shadow-2xs'
                          : 'bg-[#EDF3ED] text-[#3D5947] hover:border-[#248b46]'
                      } ${!hasVerb ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Layer Switches */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Adjective Toggle & Controls */}
              <div className="p-4 rounded-xl bg-white border border-[#D8E6D7] space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs meta-stamp text-[#E76F51] font-bold">1. Adjective Filter</span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setHasAdjective(!hasAdjective);
                    }}
                    className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                      hasAdjective ? 'bg-[#E76F51]' : 'bg-[#D8E6D7]'
                    }`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      hasAdjective ? 'left-5' : 'left-1'
                    }`} />
                  </button>
                </div>
                <p className="text-[11px] text-[#6B8B74]">
                  Describes the color, size, or look of the thing.
                </p>
                <div className="flex gap-1 pt-1">
                  {(['golden', 'frosted', 'obsidian'] as const).map((adj) => (
                    <button
                      key={adj}
                      type="button"
                      disabled={!hasAdjective}
                      onClick={() => {
                        sound.playSnap();
                        setAdjective(adj);
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer ${
                        adjective === adj && hasAdjective
                          ? 'bg-[#E76F51] text-white font-bold'
                          : 'bg-[#EDF3ED] text-[#3D5947] hover:border-[#E76F51]'
                      } ${!hasAdjective ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      {adj}
                    </button>
                  ))}
                </div>
              </div>

              {/* Adverb Toggle & Controls */}
              <div className="p-4 rounded-xl bg-white border border-[#D8E6D7] space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs meta-stamp text-[#0284C7] font-bold">2. Adverb Throttle</span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setHasAdverb(!hasAdverb);
                    }}
                    className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                      hasAdverb ? 'bg-[#0284C7]' : 'bg-[#D8E6D7]'
                    }`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      hasAdverb ? 'left-5' : 'left-1'
                    }`} />
                  </button>
                </div>
                <p className="text-[11px] text-[#6B8B74]">
                  Modulates velocity, speed lines, and dynamic tempo of the verb.
                </p>
                <div className="flex gap-1 pt-1">
                  {(['swiftly', 'silently', 'fiercely'] as const).map((adv) => (
                    <button
                      key={adv}
                      type="button"
                      disabled={!hasAdverb}
                      onClick={() => {
                        sound.playSnap();
                        setAdverb(adv);
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer ${
                        adverb === adv && hasAdverb
                          ? 'bg-[#0284C7] text-white font-bold'
                          : 'bg-[#EDF3ED] text-[#3D5947] hover:border-[#0284C7]'
                      } ${!hasAdverb ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      {adv}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preposition Toggle & Controls */}
              <div className="p-4 rounded-xl bg-white border border-[#D8E6D7] space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs meta-stamp text-[#D97706] font-bold">3. Preposition Anchor</span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setHasPreposition(!hasPreposition);
                    }}
                    className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                      hasPreposition ? 'bg-[#D97706]' : 'bg-[#D8E6D7]'
                    }`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      hasPreposition ? 'left-5' : 'left-1'
                    }`} />
                  </button>
                </div>
                <p className="text-[11px] text-[#6B8B74]">
                  Grounds the mental scene onto a 3D coordinate axis in space.
                </p>
                <div className="flex gap-1 pt-1">
                  {(['above the pines', 'through the aurora', 'across the bay'] as const).map((prep) => (
                    <button
                      key={prep}
                      type="button"
                      disabled={!hasPreposition}
                      onClick={() => {
                        sound.playSnap();
                        setPreposition(prep);
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer ${
                        preposition === prep && hasPreposition
                          ? 'bg-[#D97706] text-white font-bold'
                          : 'bg-[#EDF3ED] text-[#3D5947] hover:border-[#D97706]'
                      } ${!hasPreposition ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      {prep.split(' ')[1]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          PHASE 2: WORD SORTER BENCH
      ========================================================================= */}
      {activePhase === 'sorter' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#3D5947]">Sort words into their structural construction roles</span>
            <span className="font-mono text-xs font-bold text-[#005b32]">Score: {sorterScore} Correct</span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner flex flex-col items-center justify-center space-y-6">
            <div className="w-72 p-6 bg-white border-2 border-[#005b32] rounded-2xl text-center shadow-md">
              <span className="text-[10px] meta-stamp text-[#6B8B74] block mb-1">Target Word to Classify</span>
              <div className="font-mono text-3xl font-black text-[#0F2417]">{currentItem.word}</div>
            </div>

            {feedback && (
              <div className="text-xs font-mono font-bold px-4 py-2 rounded-xl bg-white border border-[#D8E6D7] text-[#005b32] shadow-xs max-w-md text-center leading-relaxed">
                {feedback}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl">
              {[
                { cat: 'Noun', role: 'Solid Matter', color: '#005b32', icon: Box },
                { cat: 'Verb', role: 'Kinetic Engine', color: '#248b46', icon: Wind },
                { cat: 'Adjective', role: 'Visual Texture', color: '#E76F51', icon: Sparkles },
                { cat: 'Preposition', role: 'Spatial Anchor', color: '#D97706', icon: MapPin },
              ].map((b) => {
                const IconComponent = b.icon;
                return (
                  <button
                    key={b.cat}
                    type="button"
                    onClick={() => handleSort(b.cat)}
                    className="p-3.5 bg-white border border-[#D8E6D7] hover:border-[#005b32] rounded-xl text-center transition-all cursor-pointer shadow-2xs hover:shadow-sm"
                  >
                    <IconComponent className="w-5 h-5 mx-auto mb-1" style={{ color: b.color }} />
                    <span className="text-xs meta-stamp font-bold block" style={{ color: b.color }}>
                      {b.cat}
                    </span>
                    <span className="text-[10px] text-[#6B8B74] block mt-0.5">{b.role}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Box className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">The 4 Types of Words:</strong> You never need to memorize boring textbook names. Just remember: <strong>Nouns</strong> are things (🦅 eagle), <strong>Verbs</strong> are actions (💨 flies), <strong>Adjectives</strong> are what they look like (🎨 golden), and <strong>Prepositions</strong> tell you where they are (🧭 across the sky)!
        </p>
      </div>
    </div>
  );
};
