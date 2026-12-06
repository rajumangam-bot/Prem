import { useCallback, useState } from 'react';
import { BadgesView } from './components/BadgesView';
import { ExplorerView } from './components/ExplorerView';
import { HomeSetupView } from './components/HomeSetupView';
import { OfflineIndicator, PWAInstallBar } from './components/PWAInstallBanner';
import { QuizArenaView } from './components/QuizArenaView';
import { ResultView } from './components/ResultView';
import { selectCuratedQuiz } from './data/questionBank';
import type {
  AnsweredRecord,
  AppTab,
  BadgeDefinition,
  GamePhase,
  Question,
  QuizMode,
  StudentProgress,
  SubjectKey,
} from './types/quiz';
import { playSoundEffect } from './utils/sound';
import {
  clearProgress,
  loadProgress,
  recordQuestCompletion,
} from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('play');
  const [gamePhase, setGamePhase] = useState<GamePhase>('HOME');

  // Configuration state (matches user's Class 8 default)
  const [selectedState, setSelectedState] = useState<string>('All India (NCERT)');
  const [selectedClass, setSelectedClass] = useState<number>(8);
  const [selectedSubject, setSelectedSubject] = useState<SubjectKey>('Math');
  const [quizMode, setQuizMode] = useState<QuizMode>('curated');

  // Active session state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [sessionBestStreak, setSessionBestStreak] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [lifelineUsed, setLifelineUsed] = useState<boolean>(false);
  const [answeredLog, setAnsweredLog] = useState<AnsweredRecord[]>([]);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<BadgeDefinition[]>([]);
  const [activeRunMode, setActiveRunMode] = useState<QuizMode>('curated');

  // Async & feedback state
  const [loadingAI, setLoadingAI] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());

  const startRoundWithQuestions = useCallback(
    (roundQuestions: Question[], modeUsed: QuizMode) => {
      setQuestions(roundQuestions);
      setActiveRunMode(modeUsed);
      setCurrentIndex(0);
      setScore(0);
      setStreak(0);
      setSessionBestStreak(0);
      setSelectedOption(null);
      setEliminatedOptions([]);
      setLifelineUsed(false);
      setAnsweredLog([]);
      setNewlyUnlockedBadges([]);
      setErrorMsg(null);
      setActiveTab('play');
      setGamePhase('PLAYING');
    },
    []
  );

  const handleStartGame = useCallback(
    async (overrideMode?: QuizMode) => {
      const modeToRun = overrideMode ?? quizMode;
      setErrorMsg(null);

      if (modeToRun === 'curated') {
        const picked = selectCuratedQuiz(selectedState, selectedClass, selectedSubject, 5);
        startRoundWithQuestions(picked, 'curated');
        return;
      }

      setLoadingAI(true);
      try {
        const res = await fetch('/api/quiz/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            state: selectedState,
            classGrade: selectedClass,
            subject: selectedSubject,
            count: 5,
          }),
        });
        const data = (await res.json()) as { questions?: Question[]; error?: string };
        if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
          throw new Error(
            data.error || 'Could not generate AI questions. Please try the Curated Bank.'
          );
        }
        startRoundWithQuestions(data.questions, 'ai');
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to reach AI quiz generator right now.';
        setErrorMsg(message);
      } finally {
        setLoadingAI(false);
      }
    },
    [quizMode, selectedClass, selectedState, selectedSubject, startRoundWithQuestions]
  );

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (selectedOption !== null) return;
      const currentQ = questions[currentIndex];
      if (!currentQ) return;

      const isCorrect = optionIndex === currentQ.answer;
      const nextStreak = isCorrect ? streak + 1 : 0;
      const pointsEarned = isCorrect ? 10 + (nextStreak >= 2 ? 5 : 0) : 0;

      setSelectedOption(optionIndex);
      setStreak(nextStreak);
      setSessionBestStreak((prev) => Math.max(prev, nextStreak));
      if (isCorrect) {
        setScore((prev) => prev + pointsEarned);
      }

      playSoundEffect(isCorrect ? 'correct' : 'wrong', soundEnabled);

      setAnsweredLog((prev) => [
        ...prev,
        {
          question: currentQ,
          selectedOption: optionIndex,
          isCorrect,
          pointsEarned,
          usedLifeline: eliminatedOptions.length > 0,
        },
      ]);
    },
    [currentIndex, eliminatedOptions.length, questions, selectedOption, soundEnabled, streak]
  );

  const handleUseLifeline = useCallback(() => {
    if (lifelineUsed || selectedOption !== null) return;
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    const wrongIndices = [0, 1, 2, 3].filter((idx) => idx !== currentQ.answer);
    for (let i = wrongIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
    }
    setEliminatedOptions(wrongIndices.slice(0, 2));
    setLifelineUsed(true);
    playSoundEffect('hint', soundEnabled);
  }, [currentIndex, lifelineUsed, questions, selectedOption, soundEnabled]);

  const handleNextQuestion = useCallback(() => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setEliminatedOptions([]);
    } else {
      const finalCorrect = answeredLog.filter((item) => item.isCorrect).length;
      const { nextProgress, newlyUnlocked } = recordQuestCompletion(progress, {
        state: selectedState,
        classGrade: selectedClass,
        subject: selectedSubject,
        mode: activeRunMode,
        score,
        correctCount: finalCorrect,
        totalQuestions: questions.length,
        bestStreak: sessionBestStreak,
      });
      setProgress(nextProgress);
      setNewlyUnlockedBadges(newlyUnlocked);
      setGamePhase('RESULT');
      playSoundEffect('complete', soundEnabled);
    }
  }, [
    activeRunMode,
    answeredLog,
    currentIndex,
    progress,
    questions.length,
    score,
    selectedClass,
    selectedState,
    selectedSubject,
    sessionBestStreak,
    soundEnabled,
  ]);

  const handleExitToHome = useCallback(() => {
    setActiveTab('play');
    setGamePhase('HOME');
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(clearProgress());
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
      {/* Subtle Tricolor Heritage Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#E86A17] via-[#FAF9F6] to-[#138808]"
      />

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={handleExitToHome}
            className="font-display text-xl font-bold tracking-tight text-[#0F2B6B] whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            VidyaQuest
          </button>

          {/* Zone 2: Concise Single-Line Text Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden sm:flex items-center gap-7 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveTab('play')}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                activeTab === 'play'
                  ? 'text-[#0F2B6B] border-[#0F2B6B]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Play Quest
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('explorer')}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                activeTab === 'explorer'
                  ? 'text-[#0F2B6B] border-[#0F2B6B]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Question Bank
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('badges')}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                activeTab === 'badges'
                  ? 'text-[#0F2B6B] border-[#0F2B6B]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Badges &amp; Progress
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            {activeTab === 'play' && gamePhase === 'PLAYING' ? (
              <button
                type="button"
                onClick={handleExitToHome}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Exit Round
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleStartGame()}
                disabled={loadingAI}
                className="px-4 py-2 rounded-xl bg-[#0F2B6B] text-white text-xs font-semibold hover:bg-[#173A8C] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Quick Start
              </button>
            )}
          </div>
        </div>

        {/* Mobile Secondary Nav Row */}
        <nav
          aria-label="Mobile Navigation"
          className="sm:hidden border-t border-slate-100 px-4 py-2 flex items-center justify-around text-xs font-medium"
        >
          <button
            type="button"
            onClick={() => setActiveTab('play')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'play' ? 'text-[#0F2B6B] font-semibold' : 'text-slate-600'
            }`}
          >
            Play Quest
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('explorer')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'explorer' ? 'text-[#0F2B6B] font-semibold' : 'text-slate-600'
            }`}
          >
            Question Bank
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('badges')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'badges' ? 'text-[#0F2B6B] font-semibold' : 'text-slate-600'
            }`}
          >
            Badges &amp; Progress
          </button>
        </nav>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === 'play' && gamePhase === 'HOME' && (
          <>
            <HomeSetupView
              selectedState={selectedState}
              selectedClass={selectedClass}
              selectedSubject={selectedSubject}
              quizMode={quizMode}
              loadingAI={loadingAI}
              errorMsg={errorMsg}
              progress={progress}
              onChangeState={setSelectedState}
              onChangeClass={setSelectedClass}
              onChangeSubject={setSelectedSubject}
              onChangeMode={setQuizMode}
              onStartGame={handleStartGame}
              onOpenBadges={() => setActiveTab('badges')}
            />
            <PWAInstallBar />
          </>
        )}

        {activeTab === 'play' && gamePhase === 'PLAYING' && (
          <QuizArenaView
            questions={questions}
            currentIndex={currentIndex}
            selectedState={selectedState}
            selectedClass={selectedClass}
            selectedSubject={selectedSubject}
            score={score}
            streak={streak}
            selectedOption={selectedOption}
            eliminatedOptions={eliminatedOptions}
            lifelineUsed={lifelineUsed}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
            onSelectOption={handleSelectOption}
            onUseLifeline={handleUseLifeline}
            onNextQuestion={handleNextQuestion}
          />
        )}

        {activeTab === 'play' && gamePhase === 'RESULT' && (
          <ResultView
            selectedState={selectedState}
            selectedClass={selectedClass}
            selectedSubject={selectedSubject}
            score={score}
            sessionBestStreak={sessionBestStreak}
            answeredLog={answeredLog}
            newlyUnlockedBadges={newlyUnlockedBadges}
            onPlayAgain={() => handleStartGame()}
            onChangeTopic={handleExitToHome}
          />
        )}

        {activeTab === 'explorer' && <ExplorerView />}

        {activeTab === 'badges' && (
          <BadgesView
            progress={progress}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>VidyaQuest · Interactive School Learning for Classes 1 to 9</span>
          <span>NCERT &amp; State SCERT Practice Across India</span>
        </div>
      </footer>
      <OfflineIndicator />
    </div>
  );
}
