import React, { useState } from 'react';
import { CloudRain, AlertCircle, ArrowRight, Sparkles, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { sound } from '../../../utils/sound';

type Mode = 'simulator' | 'detective';

export const ActL2CauseAndEffect: React.FC = () => {
  const [mode, setMode] = useState<Mode>('simulator');

  // Simulation state
  const [isRaining, setIsRaining] = useState<boolean>(true);
  const [isSprinklerOn, setIsSprinklerOn] = useState<boolean>(false);

  // The lawn is wet if either it rains OR the sprinkler is on
  const isGrassWet = isRaining || isSprinklerOn;

  // Detective Quiz State
  const [quizStep, setQuizStep] = useState<number>(0);
  const [quizAnswer, setQuizAnswer] = useState<{ text: string; isCorrect: boolean } | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);

  const QUIZ_QUESTIONS = [
    {
      scenario: 'You look out the window and observe: "It is pouring heavy rain outside."',
      question: 'Under the rule [If Rain ⟹ Wet Grass], what can you legally deduce about the lawn?',
      options: [
        { label: 'The grass is 100% definitely wet', correct: true, explanation: 'Correct! This is Modus Ponens. When premise P is true, consequence Q is mathematically guaranteed.' },
        { label: 'The grass might be dry', correct: false, explanation: 'Incorrect! The rule states Rain GUARANTEES wet grass.' },
        { label: 'The sprinkler must also be running', correct: false, explanation: 'Incorrect! Rain alone is sufficient; sprinklers are completely independent.' },
      ],
    },
    {
      scenario: 'You walk outside on a cloudy morning and touch the grass. It is completely bone dry.',
      question: 'What can you deduce about whether it rained?',
      options: [
        { label: 'It definitely did NOT rain', correct: true, explanation: 'Spot on! This is Modus Tollens (the valid backward step). If Q is false (NOT wet), P MUST be false (NOT rain).' },
        { label: 'It might have rained earlier', correct: false, explanation: 'Incorrect! If it had rained, the grass would be wet. Since it is dry, rain is impossible under this rule.' },
        { label: 'Nothing can be deduced', correct: false, explanation: 'Incorrect! A dry lawn conclusively disproves rain.' },
      ],
    },
    {
      scenario: 'You awaken at noon and look outside: The grass is soaking wet with glistening droplets.',
      question: 'Can you legally deduce: "Therefore, it definitely rained"?',
      options: [
        { label: 'NO! This is the Fallacy of Affirming the Consequent', correct: true, explanation: 'Brilliant! The sprinkler or garden hose could have run. Observing the effect (Q) does NOT prove the specific cause (P).' },
        { label: 'YES! The rule connects rain to wet grass', correct: false, explanation: 'Trap! The arrow only points forward (Rain ⟹ Wet). It does NOT say ONLY rain wets grass.' },
        { label: 'YES, if there are clouds in the sky', correct: false, explanation: 'Speculation! Logical deduction requires strict mathematical necessity, not atmospheric guessing.' },
      ],
    },
  ];

  const currentQ = QUIZ_QUESTIONS[quizStep];

  const toggleRain = () => {
    const next = !isRaining;
    if (next) sound.playClick(340);
    else sound.playClick(260);
    setIsRaining(next);
  };

  const toggleSprinkler = () => {
    const next = !isSprinklerOn;
    if (next) sound.playClick(380);
    else sound.playClick(300);
    setIsSprinklerOn(next);
  };

  const handleSelectQuiz = (idx: number, isCorrect: boolean) => {
    setQuizAnswer({ text: currentQ.options[idx].explanation, isCorrect });
    if (isCorrect) {
      sound.playSnap();
      setQuizScore((s) => s + 1);
    } else {
      sound.playThud();
    }
  };

  const nextQuestion = () => {
    sound.playClick();
    setQuizAnswer(null);
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizStep(0);
      setQuizScore(0);
    }
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Header & Meta */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#D8E6D7]">
        <div className="text-xs font-bold text-[#7C3AED]">
          Logic Modes:
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-[#EDF3ED] border border-[#D8E6D7] p-1 rounded-xl text-xs self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setMode('simulator');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              mode === 'simulator'
                ? 'bg-[#7C3AED] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            1. Physical Rain Sim
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setMode('detective');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              mode === 'detective'
                ? 'bg-[#7C3AED] text-white shadow-2xs font-bold'
                : 'text-[#3D5947] hover:text-[#0F2417]'
            }`}
          >
            2. Deduction Detective ({quizStep + 1}/3)
          </button>
        </div>
      </div>

      {mode === 'simulator' && (
        <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs meta-stamp">
            <span className="text-[#3D5947]">
              Universal Law: <strong className="text-[#005b32]">P (Rain) &implies; Q (Wet Grass)</strong>. The arrow flows strictly one-way.
            </span>
            <span className="px-2.5 py-1 bg-white rounded-lg border border-[#D8E6D7] font-mono text-[#7C3AED] font-bold">
              Implication Model
            </span>
          </div>

          {/* Cause Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Cause 1: Rain (P) */}
            <div className="p-4 bg-white rounded-xl border border-[#D8E6D7] flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3">
                <CloudRain className={`w-6 h-6 ${isRaining ? 'text-[#2563EB]' : 'text-[#D8E6D7]'}`} />
                <div>
                  <span className="text-xs meta-stamp text-[#0F2417] font-bold block">Sufficient Cause: Rain (P)</span>
                  <span className="text-[11px] text-[#6B8B74]">{isRaining ? 'Precipitation falling' : 'Clear dry skies'}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleRain}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  isRaining ? 'bg-[#2563EB] text-white shadow-xs' : 'bg-[#EDF3ED] text-[#3D5947]'
                }`}
              >
                {isRaining ? 'RAIN: ACTIVE' : 'RAIN: OFF'}
              </button>
            </div>

            {/* Alternative Cause: Garden Sprinklers */}
            <div className="p-4 bg-white rounded-xl border border-[#D8E6D7] flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3">
                <Sparkles className={`w-6 h-6 ${isSprinklerOn ? 'text-[#E9A03F]' : 'text-[#D8E6D7]'}`} />
                <div>
                  <span className="text-xs meta-stamp text-[#0F2417] font-bold block">Alternative Cause: Sprinklers</span>
                  <span className="text-[11px] text-[#6B8B74]">{isSprinklerOn ? 'Sprinklers running' : 'Sprinklers off'}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleSprinkler}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  isSprinklerOn ? 'bg-[#E9A03F] text-white shadow-xs' : 'bg-[#EDF3ED] text-[#3D5947]'
                }`}
              >
                {isSprinklerOn ? 'SPRINKLER: ON' : 'SPRINKLER: OFF'}
              </button>
            </div>
          </div>

          {/* Physical Lawn Representation */}
          <div className="bg-white p-6 rounded-2xl border border-[#D8E6D7] text-center shadow-xs space-y-3">
            <span className="text-xs meta-stamp text-[#6B8B74] block">Observed State of the Lawn (Effect Q)</span>
            <div className="text-2xl sm:text-3xl font-sans font-extrabold text-[#0F2417] flex items-center justify-center gap-2">
              <span>{isGrassWet ? '🌱💦' : '🌾☀️'}</span>
              <span>
                {isGrassWet ? (
                  <span className="text-[#005b32] font-bold">The Grass is Soaking Wet</span>
                ) : (
                  <span className="text-[#B45309]">The Grass is Bone Dry</span>
                )}
              </span>
            </div>
            <p className="text-xs text-[#3D5947] max-w-lg mx-auto">
              {isGrassWet
                ? isRaining && isSprinklerOn
                  ? 'Wet due to BOTH Rain and Sprinklers simultaneously.'
                  : isRaining
                  ? 'Wet directly because rain fell from the sky.'
                  : 'Wet because the sprinklers sprayed the lawn, even though skies are clear!'
                : 'Neither rain nor sprinklers were triggered. The grass remains dry.'}
            </p>
          </div>

          {/* The Logical Fallacy Test Box */}
          <div className="p-4 rounded-xl bg-[#EDE9FE] border border-[#DDD6FE] space-y-2">
            <div className="flex items-center gap-2 text-xs meta-stamp text-[#7C3AED] font-bold">
              <AlertCircle className="w-4 h-4 text-[#7C3AED]" />
              <span>The Common Mistake: Jumping to Conclusions</span>
            </div>
            <p className="text-xs text-[#4C1D95] leading-relaxed">
              If you wake up and see <strong>&ldquo;The grass is wet&rdquo;</strong>, does that prove it rained?
              <br />
              <strong>NO!</strong> The sprinklers could have soaked the grass! The rule says <code className="font-mono bg-white px-1.5 py-0.5 rounded text-[#7C3AED]">Rain &rarr; Wet</code>, but you CANNOT flip it backwards to <code className="font-mono bg-white px-1.5 py-0.5 rounded text-[#DC2626]">Wet &rarr; Rain</code>.
            </p>
          </div>
        </div>
      )}

      {mode === 'detective' && (
        <div className="w-full bg-[#F4F7F4] border border-[#D8E6D7] rounded-2xl p-6 select-none shadow-inner space-y-6">
          <div className="flex items-center justify-between text-xs meta-stamp">
            <span className="text-[#7C3AED] font-bold">
              Deduction Detective · Challenge {quizStep + 1} of {QUIZ_QUESTIONS.length}
            </span>
            <span className="text-[#3D5947] font-mono">
              Score: {quizScore} / {QUIZ_QUESTIONS.length}
            </span>
          </div>

          {/* Scenario Card */}
          <div className="bg-white p-5 rounded-2xl border border-[#D8E6D7] shadow-2xs space-y-3">
            <div className="flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B8B74] block">
                  Observed Fact:
                </span>
                <p className="font-sans font-bold text-lg text-[#0F2417]">
                  &ldquo;{currentQ.scenario}&rdquo;
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E2EDE2]">
              <p className="text-xs sm:text-sm font-semibold text-[#0F2417]">
                {currentQ.question}
              </p>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectQuiz(idx, opt.correct)}
                className="w-full p-4 rounded-xl bg-white border border-[#D8E6D7] hover:border-[#7C3AED] hover:bg-[#FAF5FF] transition-all text-left flex items-start justify-between gap-3 cursor-pointer shadow-2xs group"
              >
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#7C3AED] block">
                    Option {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm text-[#0F2417] group-hover:text-[#7C3AED] transition-colors">
                    {opt.label}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#D8E6D7] group-hover:text-[#7C3AED] shrink-0 mt-1" />
              </button>
            ))}
          </div>

          {/* Feedback Display */}
          {quizAnswer && (
            <div
              className={`p-4 rounded-xl flex items-start justify-between gap-4 ${
                quizAnswer.isCorrect
                  ? 'bg-[#F0FDF4] border border-[#BBF7D0]'
                  : 'bg-[#FFF7ED] border border-[#FED7AA]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {quizAnswer.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#248b46] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
                )}
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    quizAnswer.isCorrect ? 'text-[#14532D]' : 'text-[#7C2D12]'
                  }`}
                >
                  {quizAnswer.text}
                </p>
              </div>
              <button
                type="button"
                onClick={nextQuestion}
                className="px-3.5 py-1.5 rounded-lg bg-[#005b32] text-white text-xs font-mono font-bold shrink-0 hover:bg-[#248b46] transition-colors cursor-pointer"
              >
                {quizStep < QUIZ_QUESTIONS.length - 1 ? 'Next Scenario ➔' : 'Restart Lab ➔'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Discovery Insights Footer */}
      <div className="p-4 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl text-xs sm:text-sm text-[#3D5947] leading-relaxed flex items-start gap-2.5">
        <ArrowRight className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F2417]">Don't Flip the Arrow:</strong> If it rains, the grass gets wet. But just because the grass is wet doesn't mean it rained—someone could have turned on the garden hose! Always check if there's another cause before jumping to conclusions.
        </p>
      </div>
    </div>
  );
};
