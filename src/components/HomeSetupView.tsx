import { ArrowRight, Flame, Loader2, Play, Sparkles, Star, Trophy } from 'lucide-react';
import { countMatchingCurated } from '../data/questionBank';
import { getRegionMeta, INDIAN_REGIONS } from '../data/regions';
import type { QuizMode, StudentProgress, SubjectKey } from '../types/quiz';
import { ResilientImage } from './ResilientImage';

interface HomeSetupViewProps {
  selectedState: string;
  selectedClass: number;
  selectedSubject: SubjectKey;
  quizMode: QuizMode;
  loadingAI: boolean;
  errorMsg: string | null;
  progress: StudentProgress;
  onChangeState: (val: string) => void;
  onChangeClass: (grade: number) => void;
  onChangeSubject: (subj: SubjectKey) => void;
  onChangeMode: (mode: QuizMode) => void;
  onStartGame: (overrideMode?: QuizMode) => void;
  onOpenBadges: () => void;
}

const SUBJECT_CARDS: {
  key: SubjectKey;
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    key: 'Math',
    title: 'Mathematics',
    subtitle: 'Numbers, geometry & algebra',
    image: '/src/assets/images/subject_math_emblem_1796490444515.jpg',
  },
  {
    key: 'Science',
    title: 'Science / EVS',
    subtitle: 'Nature, matter, physics & life',
    image: '/src/assets/images/subject_science_emblem_1796490444929.jpg',
  },
  {
    key: 'Social',
    title: 'Social Studies & GK',
    subtitle: 'History, civics & Indian states',
    image: '/src/assets/images/subject_social_emblem_1796490445207.jpg',
  },
];

export function HomeSetupView({
  selectedState,
  selectedClass,
  selectedSubject,
  quizMode,
  loadingAI,
  errorMsg,
  progress,
  onChangeState,
  onChangeClass,
  onChangeSubject,
  onChangeMode,
  onStartGame,
  onOpenBadges,
}: HomeSetupViewProps) {
  const regionMeta = getRegionMeta(selectedState);
  const { exactCount, stateSpecificCount } = countMatchingCurated(
    selectedState,
    selectedClass,
    selectedSubject
  );

  const nationalRegions = INDIAN_REGIONS.filter((r) => r.category === 'National');
  const stateRegions = INDIAN_REGIONS.filter((r) => r.category === 'State');
  const utRegions = INDIAN_REGIONS.filter((r) => r.category === 'Union Territory');

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Interactive Quest Configuration */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="mb-6">
              <p className="text-xs font-medium text-[#E86A17] mb-1.5">
                Classes 1 to 9 · All 28 States &amp; 8 Union Territories
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Learn &amp; Play Across India
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Pick your state board or NCERT track, choose your class and subject, and start a 5-question learning quest with instant explanations.
              </p>
            </div>

            <div className="space-y-6">
              {/* Step 1: State / UT Selector */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label
                    htmlFor="state-select"
                    className="text-sm font-semibold text-slate-900"
                  >
                    1. Select Your State or Union Territory
                  </label>
                  <span className="text-xs text-slate-500">
                    {regionMeta.boardNote} · {regionMeta.capital}
                  </span>
                </div>
                <select
                  id="state-select"
                  value={selectedState}
                  onChange={(e) => onChangeState(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0F2B6B] focus:border-[#0F2B6B] transition-colors"
                >
                  <optgroup label="National Curriculum">
                    {nationalRegions.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="States (28)">
                    {stateRegions.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label} ({r.boardNote})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Union Territories (8)">
                    {utRegions.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label} ({r.boardNote})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Step 2: Class 1 - 9 Selector */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-900">
                    2. Select Your Class
                  </span>
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    {selectedClass <= 3
                      ? 'Foundational · Classes 1–3'
                      : selectedClass <= 6
                      ? 'Preparatory · Classes 4–6'
                      : 'Middle Stage · Classes 7–9'}
                  </span>
                </div>
                <div
                  role="radiogroup"
                  aria-label="Select Class 1 to 9"
                  className="grid grid-cols-3 sm:grid-cols-9 gap-2"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((grade) => {
                    const active = selectedClass === grade;
                    return (
                      <button
                        key={grade}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onChangeClass(grade)}
                        className={`h-11 rounded-xl text-sm font-semibold font-mono tabular-nums transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                          active
                            ? 'bg-[#0F2B6B] text-white border-[#0F2B6B] shadow-sm'
                            : 'bg-[#FAF9F6] text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-white'
                        }`}
                      >
                        <span className="sm:hidden">Class </span>
                        {grade}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Subject Selector */}
              <div>
                <span className="block text-sm font-semibold text-slate-900 mb-2">
                  3. Select Subject
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SUBJECT_CARDS.map((card) => {
                    const active = selectedSubject === card.key;
                    return (
                      <button
                        key={card.key}
                        type="button"
                        onClick={() => onChangeSubject(card.key)}
                        className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex sm:flex-col items-center sm:items-start gap-3 ${
                          active
                            ? 'border-[#0F2B6B] bg-[#F2F5FC]'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <ResilientImage
                          src={card.image}
                          alt={card.title}
                          fallbackLabel={card.title}
                          className="w-12 h-12 rounded-lg object-cover border border-slate-200/80 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 truncate">
                            {card.title}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                            {card.subtitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Quiz Engine Mode */}
              <div className="pt-2 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <span className="block text-sm font-semibold text-slate-900">
                      4. Question Source
                    </span>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {quizMode === 'curated'
                        ? `${exactCount} matching curated questions${
                            stateSpecificCount > 0
                              ? ` · includes ${stateSpecificCount} ${regionMeta.label} question${
                                  stateSpecificCount > 1 ? 's' : ''
                                }`
                              : ''
                          }`
                        : `Generates 5 fresh Class ${selectedClass} questions tailored to ${regionMeta.label}`}
                    </p>
                  </div>
                  <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0">
                    <button
                      type="button"
                      onClick={() => onChangeMode('curated')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        quizMode === 'curated'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Curated Bank
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeMode('ai')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                        quizMode === 'ai'
                          ? 'bg-white text-[#0F2B6B] shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Fresh AI Quiz
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Error Notice (if AI generation failed) */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <span>{errorMsg}</span>
              <button
                type="button"
                onClick={() => onStartGame('curated')}
                className="px-3 py-1.5 rounded-lg bg-amber-900 text-white text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-amber-800 cursor-pointer"
              >
                Play Curated Bank
              </button>
            </div>
          )}

          {/* Primary Launch Button */}
          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              <span className="font-medium text-slate-700">Ready:</span>{' '}
              Class {selectedClass} · {selectedSubject === 'Science' ? 'Science / EVS' : selectedSubject === 'Social' ? 'Social Studies & GK' : 'Mathematics'} · {regionMeta.label}
            </div>
            <button
              type="button"
              disabled={loadingAI}
              onClick={() => onStartGame()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F2B6B] text-white text-sm font-semibold hover:bg-[#173A8C] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
            >
              {loadingAI ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Preparing AI Quest...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  Start Learning Game
                </>
              )}
            </button>
          </div>
        </section>

        {/* Right Column: Hero Visual & Student Progress Snapshot */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex-1 flex flex-col">
            <div className="relative flex-1 min-h-[240px]">
              <ResilientImage
                src="/src/assets/images/hero_vidyaquest_study_1796490444102.jpg"
                alt="Illustrated Indian student desk with globe, science notebook, and geometric blocks"
                fallbackLabel="VidyaQuest Study Desk"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 border-t border-slate-200 bg-white">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span>Selected Track</span>
                <span className="font-medium text-slate-700">{regionMeta.boardNote}</span>
              </div>
              <p className="font-display text-lg font-semibold text-slate-900">
                {regionMeta.label}
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Answer 5 questions in a row to build streaks, unlock a 50-50 Hint lifeline when stuck, and earn achievement badges.
              </p>
            </div>
          </div>

          {/* Compact Progress Summary Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Your Progress
              </h2>
              <button
                type="button"
                onClick={onOpenBadges}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2B6B] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Badges
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
                <div className="flex items-center justify-center gap-1 text-[#E86A17] mb-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {progress.totalStars}
                  </span>
                </div>
                <span className="text-xs text-slate-500">Total Stars</span>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
                <div className="flex items-center justify-center gap-1 text-[#0F2B6B] mb-1">
                  <Flame className="w-4 h-4" />
                  <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {progress.bestStreak}
                  </span>
                </div>
                <span className="text-xs text-slate-500">Best Streak</span>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF9F6] border border-slate-200/80">
                <div className="flex items-center justify-center gap-1 text-[#138808] mb-1">
                  <Trophy className="w-4 h-4" />
                  <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {progress.unlockedBadges.length}/6
                  </span>
                </div>
                <span className="text-xs text-slate-500">Badges</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
