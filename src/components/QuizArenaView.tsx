import { useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Lightbulb,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { getRegionMeta } from '../data/regions';
import type { Question, SubjectKey } from '../types/quiz';

interface QuizArenaViewProps {
  questions: Question[];
  currentIndex: number;
  selectedState: string;
  selectedClass: number;
  selectedSubject: SubjectKey;
  score: number;
  streak: number;
  selectedOption: number | null;
  eliminatedOptions: number[];
  lifelineUsed: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectOption: (optionIndex: number) => void;
  onUseLifeline: () => void;
  onNextQuestion: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizArenaView({
  questions,
  currentIndex,
  selectedState,
  selectedClass,
  selectedSubject,
  score,
  streak,
  selectedOption,
  eliminatedOptions,
  lifelineUsed,
  soundEnabled,
  onToggleSound,
  onSelectOption,
  onUseLifeline,
  onNextQuestion,
}: QuizArenaViewProps) {
  const currentQuestion = questions[currentIndex];
  const regionMeta = getRegionMeta(selectedState);
  const answered = selectedOption !== null;
  const isLast = currentIndex === questions.length - 1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!currentQuestion) return;
      if (!answered) {
        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined && !eliminatedOptions.includes(idx)) {
          e.preventDefault();
          onSelectOption(idx);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onNextQuestion();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [answered, currentQuestion, eliminatedOptions, onNextQuestion, onSelectOption]);

  if (!currentQuestion) return null;

  const progressPercent = ((currentIndex + (answered ? 1 : 0)) / questions.length) * 100;
  const subjectLabel =
    selectedSubject === 'Math'
      ? 'Mathematics'
      : selectedSubject === 'Science'
      ? 'Science / EVS'
      : 'Social Studies & GK';

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        {/* Top Game HUD */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="text-sm text-slate-600 flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-900">Class {selectedClass}</span>
            <span aria-hidden="true">·</span>
            <span>{subjectLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{regionMeta.label}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-sm font-semibold font-mono tabular-nums text-slate-700">
              <Flame
                className={`w-4 h-4 ${
                  streak >= 2 ? 'text-[#E86A17]' : 'text-slate-400'
                }`}
              />
              <span>{streak} streak</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-semibold font-mono tabular-nums text-[#0F2B6B]">
              <Star className="w-4 h-4 fill-[#E86A17] text-[#E86A17]" />
              <span>{score} pts</span>
            </div>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Progress Bar & Question Counter */}
        <div className="mt-5 mb-6">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-800 font-mono tabular-nums">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.topicTag}</span>
              {currentQuestion.source === 'ai' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#0F2B6B] font-medium">
                    <Sparkles className="w-3 h-3" />
                    AI Generated
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              disabled={lifelineUsed || answered}
              onClick={onUseLifeline}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-[#E86A17]" />
              {lifelineUsed ? '50-50 Used' : '50-50 Hint'}
            </button>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-[#0F2B6B] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Prompt */}
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 leading-snug mb-6 [text-wrap:balance]">
          {currentQuestion.question}
        </h2>

        {/* Answer Options */}
        <div className="space-y-3" role="group" aria-label="Answer choices">
          {currentQuestion.options.map((optText, idx) => {
            const isEliminated = eliminatedOptions.includes(idx);
            const isCorrectOption = idx === currentQuestion.answer;
            const isSelected = idx === selectedOption;

            let optionStyle =
              'bg-[#FAF9F6] border-slate-200 text-slate-800 hover:bg-[#F2F5FC] hover:border-[#0F2B6B]';
            let statusLabel: string | null = null;

            if (isEliminated) {
              optionStyle =
                'bg-slate-50 border-slate-200/60 text-slate-400 opacity-45 line-through cursor-not-allowed';
            } else if (answered) {
              if (isCorrectOption) {
                optionStyle = 'bg-emerald-50 border-[#138808] text-emerald-950';
                statusLabel = 'Correct';
              } else if (isSelected && !isCorrectOption) {
                optionStyle = 'bg-red-50 border-red-600 text-red-950';
                statusLabel = 'Incorrect';
              } else {
                optionStyle = 'bg-slate-50 border-slate-200 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={answered || isEliminated}
                onClick={() => onSelectOption(idx)}
                className={`w-full min-h-[52px] px-4 py-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${optionStyle} ${
                  !answered && !isEliminated ? 'cursor-pointer' : ''
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-semibold flex items-center justify-center shrink-0 border ${
                      answered && isCorrectOption
                        ? 'bg-[#138808] text-white border-[#138808]'
                        : answered && isSelected && !isCorrectOption
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">
                    {optText}
                  </span>
                </div>

                {statusLabel && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 ${
                      statusLabel === 'Correct' ? 'text-[#138808]' : 'text-red-700'
                    }`}
                  >
                    {statusLabel === 'Correct' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                    {statusLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next Action */}
        {answered && (
          <div className="mt-6 pt-5 border-t border-slate-200 space-y-5">
            <div
              className={`p-4 rounded-xl border text-sm leading-relaxed ${
                selectedOption === currentQuestion.answer
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/80 border-amber-200 text-amber-950'
              }`}
            >
              <div className="font-semibold mb-1 flex items-center gap-1.5">
                {selectedOption === currentQuestion.answer ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#138808]" />
                    <span>
                      Well done!{streak >= 2 ? ` ${streak} in a row (+5 streak bonus)` : ''}
                    </span>
                  </>
                ) : (
                  <>
                    <Lightbulb className="w-4 h-4 text-amber-700" />
                    <span>Explanation</span>
                  </>
                )}
              </div>
              <p>{currentQuestion.explanation}</p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500 hidden sm:inline">
                Tip: Press Enter for the next question
              </span>
              <button
                type="button"
                onClick={onNextQuestion}
                className="ml-auto inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F2B6B] text-white text-sm font-semibold hover:bg-[#173A8C] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                {isLast ? 'See Results' : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
