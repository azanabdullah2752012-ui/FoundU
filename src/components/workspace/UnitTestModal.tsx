import React, { useState } from 'react';
import type { UnitTestConfig, MasteryLevel } from '../../types';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Trophy, HelpCircle } from 'lucide-react';
import { sound } from '../../utils/sound';

interface UnitTestModalProps {
  config: UnitTestConfig;
  currentMastery: MasteryLevel;
  onCompleteTest: (score: number, total: number, newMastery: MasteryLevel) => void;
  onClose: () => void;
}

export const UnitTestModal: React.FC<UnitTestModalProps> = ({
  config,
  onCompleteTest,
  onClose,
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasChecked, setHasChecked] = useState<boolean>(false);
  const [revealedHintCount, setRevealedHintCount] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const challenges = config.challenges;
  const total = challenges.length;
  const currentChallenge = challenges[currentIdx];
  const selectedOption = currentChallenge?.options.find((o) => o.id === selectedOptionId);
  const hints = currentChallenge?.hints || (currentChallenge?.hint ? [{ stepNumber: 1, title: 'Clue', content: currentChallenge.hint }] : []);

  const handleSelectOption = (id: string) => {
    if (hasChecked && selectedOption?.isCorrect) return;
    sound.playClick(320);
    setSelectedOptionId(id);
    setHasChecked(false);
  };

  const handleCheckAnswer = () => {
    if (!selectedOption) return;
    setHasChecked(true);

    const correct = selectedOption.isCorrect;
    if (correct) {
      sound.playChime();
    } else {
      sound.playThud();
    }

    setAnswers((prev) => ({ ...prev, [currentIdx]: correct }));
  };

  const handleNextQuestion = () => {
    sound.playClick(350);
    if (currentIdx < total - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setHasChecked(false);
      setRevealedHintCount(0);
    } else {
      // Calculate final score
      const finalAnswers = { ...answers, [currentIdx]: selectedOption?.isCorrect ?? false };
      const score = Object.values(finalAnswers).filter(Boolean).length;
      let nextMastery: MasteryLevel = 'practiced';
      if (score === total) {
        nextMastery = 'mastered';
      } else if (score >= Math.ceil(total * 0.7)) {
        nextMastery = 'level_1';
      }

      sound.playChime();
      setIsFinished(true);
      onCompleteTest(score, total, nextMastery);
    }
  };

  const scoreCount = Object.values(answers).filter(Boolean).length;

  return (
    <div className="bg-white rounded-3xl border border-[#D8E6D7] p-6 sm:p-8 shadow-xs space-y-6">
      {!isFinished ? (
        <>
          {/* 1. Header for the path check */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2EDE2]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#005b32] text-white flex items-center justify-center font-bold text-lg shadow-xs">
                ⭐
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#005b32]">
                    {config.unitNumber} Path Check
                  </span>
                  <span className="text-xs text-[#C8DBC8]">·</span>
                  <span className="text-xs text-[#6B8B74] font-medium">
                    Question {currentIdx + 1} of {total}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2417] leading-tight">
                  {config.unitTitle}
                </h2>
              </div>
            </div>

            {/* Test Progress Indicator Dots */}
            <div className="flex items-center gap-1.5 self-start sm:self-auto">
              {challenges.map((_, i) => {
                const answered = answers[i];
                const isCurrent = i === currentIdx;
                return (
                  <div
                    key={i}
                    className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center border transition-all ${
                      answered === true
                        ? 'bg-[#005b32] text-white border-[#005b32] shadow-2xs'
                        : answered === false
                        ? 'bg-[#FEE2E2] text-[#DC2626] border-[#FCA5A5]'
                        : isCurrent
                        ? 'bg-white text-[#005b32] border-[#005b32] ring-2 ring-[#005b32]/20 font-extrabold'
                        : 'bg-[#F4F7F4] text-[#6B8B74] border-[#D8E6D7]'
                    }`}
                  >
                    {answered === true ? '✓' : i + 1}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Question Body */}
          <div className="space-y-4">
            <p className="text-base sm:text-lg font-bold text-[#0F2417] leading-snug">
              {currentChallenge.question}
            </p>

            {/* Multiple Choice Options */}
            <div className="space-y-2.5">
              {currentChallenge.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const showOutcome = hasChecked && isSelected;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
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
                    <span className="text-sm sm:text-base font-semibold text-[#0F2417]">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Feedback Banner */}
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
                      Correct! Excellent reasoning! (+50 Points)
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-[#EA580C] shrink-0" />
                    <span className="font-extrabold text-sm text-[#C2410C]">
                      Not quite:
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

          {/* 4. Progressive Step-by-Step Hints */}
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
                      Hint {i + 1} of {hints.length}: {hint.title}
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#E2EDE2]">
            <div>
              {hints.length > 0 && revealedHintCount < hints.length && (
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
                      ? `Stuck? Get a Hint (1 of ${hints.length})`
                      : `Next Hint (${revealedHintCount + 1} of ${hints.length})`}
                  </span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 self-end sm:self-auto">
              {!hasChecked ? (
                <button
                  type="button"
                  disabled={!selectedOptionId}
                  onClick={handleCheckAnswer}
                  className={`px-6 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer shadow-xs ${
                    selectedOptionId
                      ? 'bg-[#005b32] hover:bg-[#248b46] text-white'
                      : 'bg-[#EDF3ED] text-[#A2BBA6] cursor-not-allowed border border-[#D8E6D7]'
                  }`}
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white text-xs font-extrabold transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
                >
                  <span>{currentIdx < total - 1 ? 'Next Question' : 'Complete Unit Test'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </>
      ) : (
        /* ==================== PATH CHECK RESULTS ==================== */
        <div className="py-6 sm:py-10 text-center space-y-6 max-w-lg mx-auto animate-fadeIn">
          <div className="w-16 h-16 rounded-3xl bg-[#E8F5E9] text-[#005b32] border border-[#C8E6C9] mx-auto flex items-center justify-center text-3xl shadow-sm">
            <Trophy className="w-8 h-8 text-[#248b46]" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#005b32]">
              Path check complete
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2417]">
              {scoreCount === total
                ? 'You know this path! 🏆'
                : scoreCount >= Math.ceil(total * 0.7)
                ? 'Good foundation! 🌟'
                : 'Keep Growing! 💡'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A6B53] max-w-md mx-auto">
              You scored <strong className="text-[#0F2417]">{scoreCount} out of {total}</strong> correct on the {config.unitTitle} check.
            </p>
          </div>

          {/* Clear results summary */}
          <div className="p-5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-around gap-4 text-center">
            <div>
              <span className="text-xs text-[#166534] font-medium block">Result</span>
              <span className="text-base font-extrabold text-[#15803D] uppercase">
                {scoreCount === total ? 'Ready ✓' : 'Keep practising'}
              </span>
            </div>
            <div className="w-px h-8 bg-[#BBF7D0]" />
            <div>
              <span className="text-xs text-[#166534] font-medium block">Next step</span>
              <span className="text-base font-extrabold text-[#15803D]">Review the lessons</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                sound.playClick(280);
                setCurrentIdx(0);
                setSelectedOptionId(null);
                setHasChecked(false);
                setRevealedHintCount(0);
                setAnswers({});
                setIsFinished(false);
              }}
              className="px-5 py-2.5 rounded-xl border border-[#D8E6D7] text-xs font-bold text-[#3D5947] hover:bg-[#F4F7F4] transition-colors cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Test</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#005b32] hover:bg-[#248b46] text-white text-xs font-extrabold transition-all cursor-pointer shadow-xs"
            >
              Back to Lessons
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
