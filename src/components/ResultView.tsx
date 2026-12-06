import { Award, CheckCircle2, Flame, RotateCcw, SlidersHorizontal, Star, XCircle } from 'lucide-react';
import { getRegionMeta } from '../data/regions';
import type { AnsweredRecord, BadgeDefinition, SubjectKey } from '../types/quiz';
import { getSkillFeedback } from '../utils/storage';

interface ResultViewProps {
  selectedState: string;
  selectedClass: number;
  selectedSubject: SubjectKey;
  score: number;
  sessionBestStreak: number;
  answeredLog: AnsweredRecord[];
  newlyUnlockedBadges: BadgeDefinition[];
  onPlayAgain: () => void;
  onChangeTopic: () => void;
}

export function ResultView({
  selectedState,
  selectedClass,
  selectedSubject,
  score,
  sessionBestStreak,
  answeredLog,
  newlyUnlockedBadges,
  onPlayAgain,
  onChangeTopic,
}: ResultViewProps) {
  const totalQuestions = answeredLog.length;
  const correctCount = answeredLog.filter((item) => item.isCorrect).length;
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const regionMeta = getRegionMeta(selectedState);
  const feedback = getSkillFeedback(correctCount, totalQuestions, selectedClass, selectedSubject);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Main Score & Skill Feedback Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="text-center pb-6 border-b border-slate-200">
          <p className="text-xs font-semibold text-[#138808] mb-2">
            Quest Completed · Class {selectedClass} · {regionMeta.label}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 [text-wrap:balance]">
            {feedback.tier}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            {feedback.message}
          </p>
        </div>

        {/* 3 Metrics Row */}
        <div className="grid grid-cols-3 gap-4 py-6 border-b border-slate-200 text-center">
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
            <div className="inline-flex items-center justify-center gap-1.5 text-[#E86A17] mb-1">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {score}
              </span>
            </div>
            <div className="text-xs text-slate-500">Stars Earned</div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
            <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums mb-1">
              {correctCount}/{totalQuestions} ({accuracy}%)
            </div>
            <div className="text-xs text-slate-500">Accuracy</div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
            <div className="inline-flex items-center justify-center gap-1.5 text-[#0F2B6B] mb-1">
              <Flame className="w-5 h-5" />
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {sessionBestStreak}
              </span>
            </div>
            <div className="text-xs text-slate-500">Best Streak</div>
          </div>
        </div>

        {/* Newly Unlocked Badges */}
        {newlyUnlockedBadges.length > 0 && (
          <div className="py-5 border-b border-slate-200">
            <div className="text-xs font-semibold text-slate-700 mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#E86A17]" />
              <span>New Badge{newlyUnlockedBadges.length > 1 ? 's' : ''} Unlocked</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {newlyUnlockedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 flex items-start gap-3"
                >
                  <Award className="w-5 h-5 text-[#E86A17] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{badge.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{badge.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F2B6B] text-white text-sm font-semibold hover:bg-[#173A8C] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
          <button
            type="button"
            onClick={onChangeTopic}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Change Class or State
          </button>
        </div>
      </section>

      {/* Answer Review Breakdown */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
          Question Review
        </h2>
        <div className="divide-y divide-slate-200">
          {answeredLog.map((record, i) => (
            <div key={record.question.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 mb-1">
                    <span className="font-mono font-semibold">Q{i + 1}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{record.question.topicTag}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {record.question.question}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                    record.isCorrect ? 'text-[#138808]' : 'text-red-700'
                  }`}
                >
                  {record.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      +{record.pointsEarned} pts
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      Missed
                    </>
                  )}
                </span>
              </div>

              <div className="mt-2 text-xs text-slate-600 space-y-1">
                {!record.isCorrect && (
                  <div>
                    Your answer:{' '}
                    <span className="font-medium text-red-700">
                      {record.question.options[record.selectedOption]}
                    </span>
                  </div>
                )}
                <div>
                  Correct answer:{' '}
                  <span className="font-semibold text-[#138808]">
                    {record.question.options[record.question.answer]}
                  </span>
                </div>
                <p className="text-slate-500 leading-relaxed">{record.question.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
