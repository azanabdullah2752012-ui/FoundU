import React, { useState } from 'react';
import type { PracticeChallenge } from '../../types';
import { CheckCircle2, XCircle, HelpCircle, RotateCcw } from 'lucide-react';
import { sound } from '../../utils/sound';

interface KhanPracticeProps {
  challenges: PracticeChallenge[];
  onComplete: () => void;
  isAlreadyMastered: boolean;
}

export const KhanPractice: React.FC<KhanPracticeProps> = ({
  challenges,
  onComplete,
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasChecked, setHasChecked] = useState<boolean>(false);
  const [revealedHintCount, setRevealedHintCount] = useState<number>(0);
  const [answeredResults, setAnsweredResults] = useState<Record<number, boolean>>({});

  const challenge = challenges[currentIdx] || challenges[0];
  const selectedOption = challenge?.options.find((o) => o.id === selectedOptionId);
  const isCorrect = selectedOption?.isCorrect ?? false;

  const totalQuestions = challenges.length;
  // Fallback to single hint if progressive hints are not yet defined
  const hints = challenge?.hints || (challenge?.hint ? [{ stepNumber: 1, title: 'Concept Clue', content: challenge.hint }] : []);
  const totalHints = hints.length;

  const handleSelect = (id: string) => {
    if (hasChecked && isCorrect) return; // prevent changing after correct
    sound.playClick(320);
    setSelectedOptionId(id);
    setHasChecked(false);
  };

  const handleCheck = () => {
    if (!selectedOption) return;
    setHasChecked(true);

    if (selectedOption.isCorrect) {
      sound.playChime();
      const nextResults = { ...answeredResults, [currentIdx]: true };
      setAnsweredResults(nextResults);

      // If all answered correctly
      if (Object.keys(nextResults).length === totalQuestions && Object.values(nextResults).every(Boolean)) {
        onComplete();
      }
    } else {
      sound.playThud();
      setAnsweredResults((prev) => ({ ...prev, [currentIdx]: false }));
    }
  };

  const handleNext = () => {
    sound.playClick(360);
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setHasChecked(false);
      setRevealedHintCount(0);
    }
  };

  const handleRestart = () => {
    sound.playClick(280);
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setHasChecked(false);
    setRevealedHintCount(0);
    setAnsweredResults({});
  };

  return (
    <div className="bg-white rounded-3xl border border-[#D8E6D7] p-6 sm:p-7 shadow-xs space-y-6">
      {/* 1. Khan Academy Style Exercise Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2EDE2]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#E8F5E9] text-[#005b32] flex items-center justify-center font-bold text-sm">
            ✓
          </div>
          <div>
            <h3 className="font-extrabold text-base sm:text-lg text-[#0F2417] leading-none">
              Check Your Understanding
            </h3>
            <span className="text-xs text-[#4A6B53] font-medium">
              Practice question {currentIdx + 1} of {totalQuestions}
            </span>
          </div>
        </div>

        {/* Question Progress Dots */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          {challenges.map((_, i) => {
            const res = answeredResults[i];
            const isCurrent = i === currentIdx;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  sound.playClick(300 + i * 40);
                  setCurrentIdx(i);
                  setSelectedOptionId(null);
                  setHasChecked(false);
                  setRevealedHintCount(0);
                }}
                className={`w-7 h-7 rounded-full text-xs font-bold transition-all flex items-center justify-center cursor-pointer border ${
                  res === true
                    ? 'bg-[#005b32] text-white border-[#005b32] shadow-2xs'
                    : res === false
                    ? 'bg-[#FEE2E2] text-[#DC2626] border-[#FCA5A5]'
                    : isCurrent
                    ? 'bg-white text-[#005b32] border-[#005b32] ring-2 ring-[#005b32]/20 font-extrabold'
                    : 'bg-[#F4F7F4] text-[#6B8B74] border-[#D8E6D7] hover:bg-[#EDF3ED]'
                }`}
                title={`Go to Question ${i + 1}`}
              >
                {res === true ? '✓' : i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Question Prompt */}
      <div className="space-y-4">
        <p className="text-base sm:text-lg font-bold text-[#0F2417] leading-snug">
          {challenge.question}
        </p>

        {/* Multiple Choice Options */}
        <div className="space-y-2.5">
          {challenge.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const showOutcome = hasChecked && isSelected;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelect(opt.id)}
                className={`w-full p-4 rounded-2xl text-left transition-all duration-150 cursor-pointer border flex items-start gap-3.5 relative ${
                  showOutcome
                    ? opt.isCorrect
                      ? 'bg-[#F0FDF4] border-[#22C55E] ring-2 ring-[#22C55E]/20 shadow-xs'
                      : 'bg-[#FEF2F2] border-[#EF4444] ring-2 ring-[#EF4444]/20 shadow-xs'
                    : isSelected
                    ? 'bg-[#FAFBF9] border-[#005b32] ring-2 ring-[#005b32]/15 shadow-2xs'
                    : 'bg-white border-[#D8E6D7] hover:border-[#A2D89A] hover:bg-[#FAFBF9]'
                }`}
              >
                {/* Option Letter Radio */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border transition-all ${
                    showOutcome
                      ? opt.isCorrect
                        ? 'bg-[#22C55E] text-white border-[#22C55E]'
                        : 'bg-[#EF4444] text-white border-[#EF4444]'
                      : isSelected
                      ? 'bg-[#005b32] text-white border-[#005b32]'
                      : 'bg-[#F4F7F4] text-[#4A6B53] border-[#D8E6D7]'
                  }`}
                >
                  {showOutcome ? (opt.isCorrect ? '✓' : '✕') : opt.id.toUpperCase()}
                </div>

                <div className="flex-1">
                  <span className="text-sm sm:text-base font-semibold text-[#0F2417] block">
                    {opt.text}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Feedback Banner & Explanation */}
      {hasChecked && selectedOption && (
        <div
          className={`p-4 rounded-2xl border transition-all animate-fadeIn space-y-1.5 ${
            selectedOption.isCorrect
              ? 'bg-[#F0FDF4] border-[#BBF7D0]'
              : 'bg-[#FFF7ED] border-[#FED7AA]'
          }`}
        >
          <div className="flex items-center gap-2">
            {selectedOption.isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                <span className="font-extrabold text-sm text-[#15803D]">
                  Correct! Nice work! 🎉
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-[#EA580C] shrink-0" />
                <span className="font-extrabold text-sm text-[#C2410C]">
                  Not quite yet — review the explanation below:
                </span>
              </>
            )}
          </div>
          <p
            className={`text-xs sm:text-sm leading-relaxed pl-7 ${
              selectedOption.isCorrect ? 'text-[#14532D]' : 'text-[#7C2D12]'
            }`}
          >
            {selectedOption.explanation}
          </p>
        </div>
      )}

      {/* 4. Khan Style Progressive Step-by-Step Hints */}
      {revealedHintCount > 0 && (
        <div className="space-y-2.5 animate-fadeIn">
          {hints.slice(0, revealedHintCount).map((hint, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] space-y-1 shadow-2xs"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#B45309]">
                <HelpCircle className="w-4 h-4 text-[#D97706]" />
                <span>
                  Hint {i + 1} of {totalHints}: {hint.title}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#92400E] leading-relaxed pl-6">
                {hint.content}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 5. Bottom Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#E2EDE2]">
        <div>
          {totalHints > 0 && revealedHintCount < totalHints && (
            <button
              type="button"
              onClick={() => {
                sound.playClick(290 + revealedHintCount * 30);
                setRevealedHintCount((prev) => prev + 1);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005b32] hover:underline cursor-pointer bg-[#EDF3ED] px-3.5 py-2 rounded-xl border border-[#D8E6D7] hover:bg-[#E2EDE2]"
            >
              <HelpCircle className="w-4 h-4 text-[#248b46]" />
              <span>
                {revealedHintCount === 0
                  ? `Stuck? Get a Hint (1 of ${totalHints})`
                  : `Next Hint (${revealedHintCount + 1} of ${totalHints})`}
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 self-end sm:self-auto">
          {!hasChecked || !selectedOption?.isCorrect ? (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleCheck}
              className={`px-6 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer shadow-xs ${
                selectedOptionId
                  ? 'bg-[#005b32] hover:bg-[#248b46] text-white'
                  : 'bg-[#EDF3ED] text-[#A2BBA6] cursor-not-allowed border border-[#D8E6D7]'
              }`}
            >
              Check Answer
            </button>
          ) : (
            currentIdx < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white text-xs font-extrabold transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <span>Next Question</span>
                <span>➔</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#005b32] bg-[#E8F5E9] px-3 py-1.5 rounded-xl border border-[#C8E6C9]">
                  🎉 You completed all {totalQuestions} practice questions!
                </span>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="p-2 rounded-xl border border-[#D8E6D7] text-[#3D5947] hover:text-[#005b32] hover:bg-[#F4F7F4] cursor-pointer"
                  title="Try Practice Again"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
