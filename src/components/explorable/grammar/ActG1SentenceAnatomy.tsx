import React, { useState } from 'react';
import { Zap, AlertTriangle, ArrowRight, Activity } from 'lucide-react';
import { sound } from '../../../utils/sound';

type Phase = 'circuit' | 'transitivity' | 'repair';

interface SubjectOption {
  id: string;
  label: string;
  nounType: string;
  energySymbol: string;
}

interface VerbOption {
  id: string;
  label: string;
  isTransitive: boolean;
  transitiveEffect: string;
  intransitiveEffect: string;
  actionSymbol: string;
}

interface ObjectOption {
  id: string;
  label: string;
  targetResponse: string;
}

const SUBJECTS: SubjectOption[] = [
  { id: 's1', label: 'The Rocket', nounType: 'A space rocket', energySymbol: '🚀' },
  { id: 's2', label: 'The Wolf', nounType: 'A wild animal', energySymbol: '🐺' },
  { id: 's3', label: 'The Robot', nounType: 'A machine', energySymbol: '🤖' },
  { id: 's4', label: 'Lightning', nounType: 'Thunderbolt', energySymbol: '🌩️' },
];

const VERBS: VerbOption[] = [
  { id: 'v1', label: 'powers up', isTransitive: false, transitiveEffect: 'powers up', intransitiveEffect: 'roars to life with energy', actionSymbol: '🔥' },
  { id: 'v2', label: 'hits', isTransitive: true, transitiveEffect: 'slams directly into', intransitiveEffect: 'hits the ground', actionSymbol: '💥' },
  { id: 'v3', label: 'sleeps', isTransitive: false, transitiveEffect: '', intransitiveEffect: 'rests quietly without bothering anything', actionSymbol: '💤' },
  { id: 'v4', label: 'catches', isTransitive: true, transitiveEffect: 'grabs hold of', intransitiveEffect: 'catches something in midair', actionSymbol: '🎯' },
];

const OBJECTS: ObjectOption[] = [
  { id: 'o1', label: 'the space rock', targetResponse: 'bounces away' },
  { id: 'o2', label: 'the ball', targetResponse: 'rolls across the grass' },
  { id: 'o3', label: 'the tall tree', targetResponse: 'shakes its branches' },
  { id: 'o4', label: 'the blue ocean', targetResponse: 'makes a giant splash' },
];

export const ActG1SentenceAnatomy: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('circuit');

  // Phase 1: Core Circuit
  const [selectedSubject, setSelectedSubject] = useState<SubjectOption | null>(SUBJECTS[0]);
  const [selectedVerb, setSelectedVerb] = useState<VerbOption | null>(VERBS[0]);
  const isCircuitAlive = selectedSubject !== null && selectedVerb !== null;

  // Phase 2: Transitivity Laboratory
  const [labVerb, setLabVerb] = useState<VerbOption>(VERBS[0]);
  const [labSubject, setLabSubject] = useState<SubjectOption>(SUBJECTS[0]);
  const [labObject, setLabObject] = useState<ObjectOption | null>(OBJECTS[0]);
  const [impactFired, setImpactFired] = useState<boolean>(false);

  // Phase 3: Repair Laboratory
  const [repairIndex, setRepairIndex] = useState<number>(0);
  const [selectedRepairChoice, setSelectedRepairChoice] = useState<number | null>(null);
  const [repairFeedback, setRepairFeedback] = useState<string | null>(null);
  const [solvedCount, setSolvedCount] = useState<number>(0);

  const REPAIR_CHALLENGES = [
    {
      type: 'Missing the Doer (Who did it?)',
      brokenText: 'Galloping through the misty forest at midnight.',
      diagnosis: 'Someone is galloping, but WHO? There is no doer in this sentence!',
      choices: [
        { text: 'A wild horse', adds: 'The Doer (Subject)', correct: true, fullSentence: 'A wild horse galloped through the misty forest at midnight.' },
        { text: 'Because of darkness', adds: 'An extra reason', correct: false, explanation: 'Adding a reason still leaves us asking: WHO is galloping?' },
        { text: 'Very silently', adds: 'A description', correct: false, explanation: 'Saying "how" it was galloping still doesn\'t tell us WHO was doing it!' },
      ],
    },
    {
      type: 'Missing the Action (What did it do?)',
      brokenText: 'The big telescope on top of the mountain.',
      diagnosis: 'We have the object (the telescope), but it DOES NOTHING! What did it do?',
      choices: [
        { text: 'with brass gears', adds: 'More description', correct: false, explanation: 'This describes the telescope, but it still isn\'t doing anything!' },
        { text: 'spotted a shooting star', adds: 'The Action (Verb)', correct: true, fullSentence: 'The big telescope on top of the mountain spotted a shooting star.' },
        { text: 'built years ago', adds: 'A description word', correct: false, explanation: '"Built years ago" just describes it. It still has no active action!' },
      ],
    },
    {
      type: 'The "Although" Trap (Unfinished Thought)',
      brokenText: 'Although the rocket ran out of fuel.',
      diagnosis: 'The word "Although" leaves the listener hanging! Although what? What happened next?!',
      choices: [
        { text: 'it still reached space safely', adds: 'Finishes the Thought', correct: true, fullSentence: 'Although the rocket ran out of fuel, it still reached space safely.' },
        { text: 'very quickly indeed', adds: 'Speed description', correct: false, explanation: 'This doesn\'t answer what happened next!' },
        { text: 'up in outer space', adds: 'A location', correct: false, explanation: 'Saying where it was still leaves the story completely unfinished!' },
      ],
    },
  ];

  const currentChallenge = REPAIR_CHALLENGES[repairIndex];

  const handleFireImpact = () => {
    if (!labVerb.isTransitive && labObject) {
      sound.playThud();
      return;
    }
    sound.playSpark();
    setImpactFired(true);
    setTimeout(() => {
      sound.playSnap();
      setImpactFired(false);
    }, 1000);
  };

  const handleSelectRepair = (idx: number) => {
    setSelectedRepairChoice(idx);
    const choice = currentChallenge.choices[idx];
    if (choice.correct) {
      sound.playChime();
      setRepairFeedback(`✓ Fixed! "${choice.fullSentence}"`);
      if (!solvedCount.toString().includes(String(repairIndex))) {
        setSolvedCount((p) => p + 1);
      }
    } else {
      sound.playThud();
      setRepairFeedback(`✗ Still broken: ${choice.explanation}`);
    }
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Phase Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#005b32]">
          Interactive Modes:
        </div>

        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('circuit');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'circuit'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            1. Sentence Maker
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('transitivity');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'transitivity'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            2. Does it Need a Target?
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActivePhase('repair');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activePhase === 'repair'
                ? 'bg-[#005b32] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            3. Fix Broken Sentences
          </button>
        </div>
      </div>

      {/* PHASE 1: THE SENTENCE MAKER */}
      {activePhase === 'circuit' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-[#3D5947]">
              Every complete sentence needs someone who does it (Subject) and what they did (Verb).
            </span>
            <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
              isCircuitAlive ? 'bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9]' : 'bg-[#FFF3E0] text-[#E65100] border border-[#FFE082]'
            }`}>
              {isCircuitAlive ? <Zap className="w-3.5 h-3.5 text-[#248b46] animate-pulse" /> : <AlertTriangle className="w-3.5 h-3.5 text-[#E65100]" />}
              <span>{isCircuitAlive ? 'Full Sentence Complete! ✓' : 'Broken Sentence (Missing Piece)'}</span>
            </div>
          </div>

          {/* Interactive Schematic SVG */}
          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
            <svg viewBox="0 0 600 160" className="w-full h-auto max-w-2xl mx-auto">
              <defs>
                <linearGradient id="liveWire" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#248b46" />
                  <stop offset="50%" stopColor="#40ab5d" />
                  <stop offset="100%" stopColor="#a2d89a" />
                </linearGradient>
              </defs>

              {/* Wire Bus */}
              <line x1="80" y1="80" x2="200" y2="80" stroke={selectedSubject ? '#248b46' : '#C8DBC8'} strokeWidth="4" strokeLinecap="round" />
              <line x1="260" y1="80" x2="380" y2="80" stroke={isCircuitAlive ? 'url(#liveWire)' : '#C8DBC8'} strokeWidth="4" strokeLinecap="round" />
              <line x1="440" y1="80" x2="520" y2="80" stroke={isCircuitAlive ? '#248b46' : '#C8DBC8'} strokeWidth="4" strokeLinecap="round" />

              {/* Animated Current Particles when Alive */}
              {isCircuitAlive && (
                <>
                  <circle cx="140" cy="80" r="4" fill="#005b32">
                    <animate attributeName="cx" from="80" to="200" dur="1.2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="320" cy="80" r="4" fill="#40ab5d">
                    <animate attributeName="cx" from="260" to="380" dur="1.2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="480" cy="80" r="4" fill="#a2d89a">
                    <animate attributeName="cx" from="440" to="520" dur="1.2s" repeatCount="indefinite" />
                  </circle>
                </>
              )}

              {/* Terminal 1: Subject Battery */}
              <g transform="translate(140, 45)">
                <rect x="-60" y="0" width="120" height="70" rx="10" fill={selectedSubject ? '#FFFFFF' : '#EDF3ED'} stroke={selectedSubject ? '#005b32' : '#C8DBC8'} strokeWidth={selectedSubject ? '2.5' : '1.5'} />
                <text x="0" y="24" textAnchor="middle" fill="#005b32" fontSize="10" fontWeight="bold" fontFamily="monospace">THE DOER (WHO?)</text>
                <text x="0" y="46" textAnchor="middle" fill="#0F2417" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
                  {selectedSubject ? selectedSubject.label : '[ Pick a Doer ]'}
                </text>
                <text x="0" y="62" textAnchor="middle" fill="#6B8B74" fontSize="9" fontFamily="monospace">
                  {selectedSubject ? selectedSubject.nounType : 'Missing'}
                </text>
              </g>

              {/* Terminal 2: Verb Motor Turbine */}
              <g transform="translate(410, 45)">
                <rect x="-60" y="0" width="120" height="70" rx="10" fill={selectedVerb ? '#FFFFFF' : '#EDF3ED'} stroke={selectedVerb ? '#248b46' : '#C8DBC8'} strokeWidth={selectedVerb ? '2.5' : '1.5'} />
                <text x="0" y="24" textAnchor="middle" fill="#248b46" fontSize="10" fontWeight="bold" fontFamily="monospace">THE ACTION (DID WHAT?)</text>
                <text x="0" y="46" textAnchor="middle" fill="#0F2417" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
                  {selectedVerb ? selectedVerb.label : '[ Pick an Action ]'}
                </text>
                <text x="0" y="62" textAnchor="middle" fill="#6B8B74" fontSize="9" fontFamily="monospace">
                  {selectedVerb ? (selectedVerb.isTransitive ? 'Needs a Target 🎯' : 'Complete by itself ✨') : 'Missing'}
                </text>
              </g>

              {/* Terminal 3: Ground / Closure Indicator */}
              <g transform="translate(540, 80)">
                <circle cx="0" cy="0" r="14" fill={isCircuitAlive ? '#005b32' : '#EDF3ED'} stroke={isCircuitAlive ? '#40ab5d' : '#C8DBC8'} strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" fill={isCircuitAlive ? '#FFFFFF' : '#6B8B74'} fontSize="10" fontWeight="bold" fontFamily="monospace">
                  {isCircuitAlive ? 'OK' : 'X'}
                </text>
              </g>
            </svg>

            {/* Generated Sentence Display */}
            <div className="bg-white p-5 rounded-2xl border border-[#D8E6D7] text-center shadow-xs">
              <span className="text-[11px] meta-stamp text-[#6B8B74] block mb-1">Your Full Sentence</span>
              <div className="font-sans font-extrabold text-2xl sm:text-3xl text-[#0F2417]">
                {isCircuitAlive ? (
                  <>
                    <strong className="text-[#005b32] underline decoration-[#a2d89a] decoration-2 underline-offset-4">{selectedSubject?.label}</strong>{' '}
                    <strong className="text-[#248b46]">{selectedVerb?.label}</strong>.
                  </>
                ) : (
                  <span className="text-[#DC2626] font-medium text-lg sm:text-xl">
                    {!selectedSubject && !selectedVerb && '❌ Empty: Pick a Doer and an Action below!'}
                    {!selectedSubject && selectedVerb && '❌ Missing WHO did it! Who is ' + selectedVerb.label + '?'}
                    {selectedSubject && !selectedVerb && '❌ Missing WHAT they did! What does ' + selectedSubject.label + ' do?'}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#4A6B53] mt-2 max-w-lg mx-auto">
                {isCircuitAlive
                  ? `Notice how your brain instantly understands this! We have a Doer (${selectedSubject?.label}) and an Action (${selectedVerb?.label}). That's all a real sentence needs!`
                  : 'If you leave out who did it, or leave out what happened, the listener is left waiting for you to finish talking!'}
              </p>
            </div>

            {/* Tactile Slot Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#D8E6D7]">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs meta-stamp text-[#005b32] font-bold">1. Choose Who Does It (Subject):</span>
                  {selectedSubject && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.playThud();
                        setSelectedSubject(null);
                      }}
                      className="text-[10px] text-[#DC2626] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SUBJECTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        sound.playSnap();
                        setSelectedSubject((prev) => (prev?.id === s.id ? null : s));
                      }}
                      className={`p-3 rounded-xl border text-xs text-left transition-all cursor-pointer ${
                        selectedSubject?.id === s.id
                          ? 'bg-[#005b32] text-white border-[#005b32] shadow-xs'
                          : 'bg-white border-[#D8E6D7] text-[#0F2417] hover:border-[#248b46]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{s.energySymbol}</span>
                        <div>
                          <span className="font-bold block">{s.label}</span>
                          <span className={`text-[10px] block ${selectedSubject?.id === s.id ? 'text-[#a2d89a]' : 'text-[#6B8B74]'}`}>
                            {s.nounType}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs meta-stamp text-[#248b46] font-bold">2. Choose What They Do (Verb):</span>
                  {selectedVerb && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.playThud();
                        setSelectedVerb(null);
                      }}
                      className="text-[10px] text-[#DC2626] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {VERBS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        sound.playSnap();
                        setSelectedVerb((prev) => (prev?.id === v.id ? null : v));
                      }}
                      className={`p-3 rounded-xl border text-xs text-left transition-all cursor-pointer ${
                        selectedVerb?.id === v.id
                          ? 'bg-[#248b46] text-white border-[#248b46] shadow-xs'
                          : 'bg-white border-[#D8E6D7] text-[#0F2417] hover:border-[#248b46]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{v.actionSymbol}</span>
                        <div>
                          <span className="font-bold block">{v.label}</span>
                          <span className={`text-[10px] block ${selectedVerb?.id === v.id ? 'text-[#d8f3dc]' : 'text-[#6B8B74]'}`}>
                            {v.isTransitive ? 'Needs Target' : 'Complete alone'}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          PHASE 2: TRANSITIVITY LABORATORY (FORCE TRANSFER)
      ========================================================================= */}
      {activePhase === 'transitivity' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-[#3D5947]">
              Some actions hit an object ("The rocket hits the rock"). Other actions don't need a target ("The wolf sleeps").
            </span>
            <div className={`px-3 py-1 rounded-full text-xs font-bold ${
              labVerb.isTransitive ? 'bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9]' : 'bg-[#EDF3ED] text-[#6B8B74]'
            }`}>
              Type: {labVerb.isTransitive ? 'Hits a Target (e.g. throws a ball)' : 'Self-Action (No target needed)'}
            </div>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
            {/* Live 3-Stage Force Vector Diagram */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 bg-white p-6 rounded-2xl border border-[#D8E6D7] shadow-xs">
              {/* Stage 1: Subject Source */}
              <div className="flex-1 text-center p-3 rounded-xl bg-[#F4F7F4] border border-[#D8E6D7]">
                <span className="text-xs text-[#005b32] font-bold block mb-1">1. The Doer</span>
                <span className="text-lg font-bold text-[#0F2417]">{labSubject.label}</span>
              </div>

              {/* Force Vector Arrow */}
              <div className="flex flex-col items-center">
                <ArrowRight className={`w-6 h-6 transition-transform ${impactFired ? 'translate-x-2 text-[#005b32]' : 'text-[#248b46]'}`} />
                <span className="text-xs font-bold text-[#248b46]">{labVerb.label}</span>
              </div>

              {/* Stage 2: Target Object */}
              <div className={`flex-1 text-center p-3 rounded-xl border transition-all ${
                labVerb.isTransitive
                  ? impactFired
                    ? 'bg-[#E8F5E9] border-[#005b32] shadow-sm scale-105'
                    : 'bg-white border-[#D8E6D7]'
                  : 'bg-[#FFF3E0] border-[#FFE082] text-[#B45309]'
              }`}>
                <span className="text-xs block mb-1 font-bold" style={{ color: labVerb.isTransitive ? '#005b32' : '#B45309' }}>
                  {labVerb.isTransitive ? '2. The Target' : 'No Target Needed'}
                </span>
                <span className="text-lg font-bold text-[#0F2417]">
                  {labVerb.isTransitive ? (labObject ? labObject.label : '[ Pick a Target ]') : '— Just the action alone —'}
                </span>
              </div>
            </div>

            {/* Real-time Physical Consequence Text */}
            <div className="p-4 rounded-xl bg-white border border-[#D8E6D7] text-center">
              <span className="text-xs meta-stamp text-[#6B8B74] block mb-1">Your Sentence</span>
              <p className="font-sans font-extrabold text-2xl text-[#0F2417]">
                <strong className="text-[#005b32]">{labSubject.label}</strong>{' '}
                <strong className="text-[#248b46]">{labVerb.label}</strong>{' '}
                {labVerb.isTransitive && labObject && (
                  <strong className="text-[#a2d89a] bg-[#005b32] px-2 py-0.5 rounded-lg text-white font-sans text-xl ml-1">
                    {labObject.label}
                  </strong>
                )}.
              </p>
              <p className="text-xs text-[#3D5947] mt-2">
                {labVerb.isTransitive
                  ? (labObject ? `What happened: ${labSubject.label} ${labVerb.transitiveEffect} ${labObject.label}, and ${labObject.label} ${labObject.targetResponse}!` : 'Notice: If you say "' + labSubject.label + ' ' + labVerb.label + '..." everyone is waiting to know: ' + labVerb.label + ' WHAT? It needs a target!')
                  : `Notice: The action "${labVerb.label}" doesn't need to hit anything! "${labSubject.label} ${labVerb.label}" makes 100% total sense alone.`}
              </p>
            </div>

            {/* Interactive Lab Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-[#D8E6D7]">
              <div>
                <span className="text-xs meta-stamp text-[#005b32] font-bold block mb-2">1. Choose Actor:</span>
                <div className="space-y-1.5">
                  {SUBJECTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        sound.playSnap();
                        setLabSubject(s);
                      }}
                      className={`w-full p-2 rounded-lg text-xs font-mono text-left transition-all cursor-pointer ${
                        labSubject.id === s.id
                          ? 'bg-[#005b32] text-white font-bold shadow-xs'
                          : 'bg-white border border-[#D8E6D7] text-[#0F2417] hover:border-[#248b46]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs meta-stamp text-[#248b46] font-bold block mb-2">2. Choose Verb Type:</span>
                <div className="space-y-1.5">
                  {VERBS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        sound.playSnap();
                        setLabVerb(v);
                      }}
                      className={`w-full p-2 rounded-lg text-xs font-mono text-left transition-all cursor-pointer ${
                        labVerb.id === v.id
                          ? 'bg-[#248b46] text-white font-bold shadow-xs'
                          : 'bg-white border border-[#D8E6D7] text-[#0F2417] hover:border-[#248b46]'
                      }`}
                    >
                      {v.label} · <span className="text-[10px] opacity-80">{v.isTransitive ? 'Needs Target' : 'Complete alone'}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs meta-stamp text-[#005b32] font-bold block mb-2">3. Target (Who gets hit):</span>
                <div className="space-y-1.5">
                  {OBJECTS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      disabled={!labVerb.isTransitive}
                      onClick={() => {
                        sound.playSnap();
                        setLabObject(o);
                      }}
                      className={`w-full p-2 rounded-lg text-xs font-mono text-left transition-all cursor-pointer ${
                        !labVerb.isTransitive
                          ? 'opacity-40 cursor-not-allowed bg-[#EDF3ED] text-[#6B8B74]'
                          : labObject?.id === o.id
                            ? 'bg-[#005b32] text-white font-bold shadow-xs'
                            : 'bg-white border border-[#D8E6D7] text-[#0F2417] hover:border-[#248b46]'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between p-4 bg-white rounded-xl border border-[#D8E6D7]">
                <div>
                  <span className="text-xs meta-stamp text-[#248b46] font-bold block mb-1">See It In Action</span>
                  <p className="text-[11px] text-[#6B8B74] leading-relaxed">
                    Watch the action transfer from the doer to the target.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleFireImpact}
                  className="w-full mt-3 py-2.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white font-mono text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  ⚡ Test Action
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: FIX BROKEN SENTENCES */}
      {activePhase === 'repair' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#3D5947]">Find the missing piece to turn this broken fragment into a full sentence.</span>
            <span className="font-bold text-[#005b32]">Solved: {solvedCount} of 3</span>
          </div>

          <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
            {/* Fragment Header */}
            <div className="p-5 rounded-2xl bg-white border border-[#D8E6D7] space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#DC2626] font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-[#DC2626]" />
                  Puzzle #{repairIndex + 1}: {currentChallenge.type}
                </span>
                <div className="flex gap-1">
                  {REPAIR_CHALLENGES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setRepairIndex(i);
                        setSelectedRepairChoice(null);
                        setRepairFeedback(null);
                      }}
                      className={`w-6 h-6 rounded-md text-xs font-mono font-bold cursor-pointer transition-all ${
                        repairIndex === i ? 'bg-[#005b32] text-white' : 'bg-[#EDF3ED] text-[#3D5947]'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* The Broken Text */}
              <div className="p-4 rounded-xl bg-[#FFF5F5] border border-[#FECACA] font-sans font-extrabold text-xl sm:text-2xl text-[#991B1B] text-center">
                "{currentChallenge.brokenText}"
              </div>

              {/* What's Missing */}
              <p className="text-xs text-[#6B8B74] leading-relaxed">
                <strong className="text-[#0F2417]">Why it's broken:</strong> {currentChallenge.diagnosis}
              </p>
            </div>

            {/* Repair Selection Grid */}
            <div className="space-y-3">
              <span className="text-xs meta-stamp text-[#005b32] font-bold block">
                Choose what to add to make it a real sentence:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {currentChallenge.choices.map((choice, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectRepair(idx)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedRepairChoice === idx
                        ? choice.correct
                          ? 'bg-[#E8F5E9] border-[#005b32] text-[#005b32] shadow-xs'
                          : 'bg-[#FFF3E0] border-[#E65100] text-[#E65100]'
                        : 'bg-white border-[#D8E6D7] text-[#0F2417] hover:border-[#248b46]'
                    }`}
                  >
                    <span className="text-[10px] meta-stamp block opacity-75 mb-1">{choice.adds}</span>
                    <span className="font-sans text-sm font-bold block">"{choice.text}"</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback Banner */}
            {repairFeedback && (
              <div className={`p-4 rounded-xl border text-xs sm:text-sm font-sans font-bold leading-relaxed transition-all ${
                repairFeedback.startsWith('✓')
                  ? 'bg-[#E8F5E9] border-[#005b32] text-[#005b32] shadow-xs'
                  : 'bg-[#FFF3E0] border-[#E65100] text-[#B45309]'
              }`}>
                {repairFeedback}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <Activity className="w-4 h-4 text-[#005b32] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">The Big Rule:</strong> Grammar isn't a list of boring rules to memorize. Every full sentence just answers two simple questions: <strong>1. WHO?</strong> (The Doer) and <strong>2. DID WHAT?</strong> (The Action). If it answers both, it's a complete thought!
        </p>
      </div>
    </div>
  );
};
