import { useState } from 'react';
import { Award, CheckCircle2, Flame, Lock, Star, Trash2, Trophy } from 'lucide-react';
import type { StudentProgress } from '../types/quiz';
import { BADGE_CATALOG } from '../utils/storage';

interface BadgesViewProps {
  progress: StudentProgress;
  onResetProgress: () => void;
}

export function BadgesView({ progress, onResetProgress }: BadgesViewProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Top Overview Stats */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Badges &amp; Learning Progress
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Saved automatically on this device across your Classes 1–9 learning quests.
            </p>
          </div>

          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-red-700 hover:border-red-200 hover:bg-red-50/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600">Clear saved stars?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
            <div className="flex items-center gap-1.5 text-[#E86A17] mb-1">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {progress.totalStars}
              </span>
            </div>
            <div className="text-xs text-slate-500">Total Stars</div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
            <div className="flex items-center gap-1.5 text-[#0F2B6B] mb-1">
              <Trophy className="w-4 h-4" />
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {progress.questsCompleted}
              </span>
            </div>
            <div className="text-xs text-slate-500">Quests Completed</div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
            <div className="flex items-center gap-1.5 text-[#138808] mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {accuracy}%
              </span>
            </div>
            <div className="text-xs text-slate-500">Overall Accuracy</div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
            <div className="flex items-center gap-1.5 text-[#E86A17] mb-1">
              <Flame className="w-4 h-4" />
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {progress.bestStreak}
              </span>
            </div>
            <div className="text-xs text-slate-500">Best Streak</div>
          </div>
        </div>
      </section>

      {/* Badges Grid */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
          Milestone Badges ({progress.unlockedBadges.length}/{BADGE_CATALOG.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGE_CATALOG.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border transition-colors ${
                  unlocked
                    ? 'bg-[#F2F5FC] border-[#0F2B6B]/30'
                    : 'bg-[#FAF9F6] border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      unlocked
                        ? 'bg-[#0F2B6B] text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      unlocked ? 'text-[#138808]' : 'text-slate-500'
                    }`}
                  >
                    {unlocked ? 'Unlocked' : badge.criteriaLabel}
                  </span>
                </div>
                <div className="text-sm font-semibold text-slate-900">{badge.title}</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Quests Log */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
          Recent Quests
        </h2>
        {progress.recentQuests.length === 0 ? (
          <p className="text-sm text-slate-500">
            Complete your first learning quest to see your score history here.
          </p>
        ) : (
          <div className="divide-y divide-slate-200">
            {progress.recentQuests.map((item) => (
              <div
                key={item.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="text-sm">
                  <span className="font-semibold text-slate-900">Class {item.classGrade}</span>
                  <span className="text-slate-400"> · </span>
                  <span className="text-slate-700">
                    {item.subject === 'Science'
                      ? 'Science / EVS'
                      : item.subject === 'Social'
                      ? 'Social Studies & GK'
                      : 'Mathematics'}
                  </span>
                  <span className="text-slate-400"> · </span>
                  <span className="text-slate-600">{item.state}</span>
                  <span className="text-slate-400"> · </span>
                  <span className="text-xs text-slate-500">
                    {item.mode === 'ai' ? 'AI Quiz' : 'Curated'}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
                  <span className="text-slate-600">
                    {item.correctCount}/{item.totalQuestions} correct
                  </span>
                  <span className="font-semibold text-[#0F2B6B]">{item.score} pts</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
