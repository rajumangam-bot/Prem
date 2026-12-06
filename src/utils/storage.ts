import type {
  BadgeDefinition,
  QuestHistoryItem,
  StudentProgress,
  SubjectKey,
} from '../types/quiz';

const STORAGE_KEY = 'vidyaquest_student_progress_v1';

export const BADGE_CATALOG: BadgeDefinition[] = [
  {
    id: 'first_quest',
    title: 'First Quest Completed',
    description: 'Finished your very first learning round on VidyaQuest.',
    criteriaLabel: 'Complete 1 quest',
  },
  {
    id: 'perfect_round',
    title: 'Sharp Scholar',
    description: 'Answered every question correctly in a full quest round.',
    criteriaLabel: '100% accuracy in a quest',
  },
  {
    id: 'streak_three',
    title: 'Momentum Builder',
    description: 'Reached a 3-answer correct streak inside a single quest.',
    criteriaLabel: '3+ answer streak',
  },
  {
    id: 'math_explorer',
    title: 'Ganit Explorer',
    description: 'Answered 10 or more Mathematics questions correctly.',
    criteriaLabel: '10 correct Math answers',
  },
  {
    id: 'science_explorer',
    title: 'Vigyan Explorer',
    description: 'Answered 10 or more Science & EVS questions correctly.',
    criteriaLabel: '10 correct Science answers',
  },
  {
    id: 'bharat_scholar',
    title: 'Bharat Explorer',
    description: 'Practiced quizzes across at least 3 different Indian States or UTs.',
    criteriaLabel: 'Play in 3+ States / UTs',
  },
];

export const DEFAULT_PROGRESS: StudentProgress = {
  totalStars: 0,
  questsCompleted: 0,
  bestStreak: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  subjectCorrect: {
    Math: 0,
    Science: 0,
    Social: 0,
  },
  statesPlayed: [],
  unlockedBadges: [],
  recentQuests: [],
};

export function loadProgress(): StudentProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
      questsCompleted: typeof parsed.questsCompleted === 'number' ? parsed.questsCompleted : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      totalAnswered: typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
      subjectCorrect: {
        Math: parsed.subjectCorrect?.Math ?? 0,
        Science: parsed.subjectCorrect?.Science ?? 0,
        Social: parsed.subjectCorrect?.Social ?? 0,
      },
      statesPlayed: Array.isArray(parsed.statesPlayed) ? parsed.statesPlayed : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      recentQuests: Array.isArray(parsed.recentQuests) ? parsed.recentQuests : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota issues
  }
}

export function clearProgress(): StudentProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return {
    ...DEFAULT_PROGRESS,
    subjectCorrect: { Math: 0, Science: 0, Social: 0 },
    statesPlayed: [],
    unlockedBadges: [],
    recentQuests: [],
  };
}

export function recordQuestCompletion(
  prev: StudentProgress,
  summary: {
    state: string;
    classGrade: number;
    subject: SubjectKey;
    mode: 'curated' | 'ai';
    score: number;
    correctCount: number;
    totalQuestions: number;
    bestStreak: number;
  }
): { nextProgress: StudentProgress; newlyUnlocked: BadgeDefinition[] } {
  const statesSet = new Set(prev.statesPlayed);
  statesSet.add(summary.state);

  const nextSubjectCorrect: Record<SubjectKey, number> = {
    ...prev.subjectCorrect,
    [summary.subject]: (prev.subjectCorrect[summary.subject] ?? 0) + summary.correctCount,
  };

  const historyItem: QuestHistoryItem = {
    id: `quest-${Date.now()}`,
    timestamp: Date.now(),
    state: summary.state,
    classGrade: summary.classGrade,
    subject: summary.subject,
    mode: summary.mode,
    score: summary.score,
    correctCount: summary.correctCount,
    totalQuestions: summary.totalQuestions,
    bestStreak: summary.bestStreak,
  };

  const next: StudentProgress = {
    totalStars: prev.totalStars + summary.score,
    questsCompleted: prev.questsCompleted + 1,
    bestStreak: Math.max(prev.bestStreak, summary.bestStreak),
    totalCorrect: prev.totalCorrect + summary.correctCount,
    totalAnswered: prev.totalAnswered + summary.totalQuestions,
    subjectCorrect: nextSubjectCorrect,
    statesPlayed: Array.from(statesSet),
    unlockedBadges: [...prev.unlockedBadges],
    recentQuests: [historyItem, ...prev.recentQuests].slice(0, 10),
  };

  const newlyUnlocked: BadgeDefinition[] = [];
  const unlock = (id: string) => {
    if (!next.unlockedBadges.includes(id)) {
      next.unlockedBadges.push(id);
      const def = BADGE_CATALOG.find((b) => b.id === id);
      if (def) newlyUnlocked.push(def);
    }
  };

  if (next.questsCompleted >= 1) unlock('first_quest');
  if (summary.totalQuestions > 0 && summary.correctCount === summary.totalQuestions) {
    unlock('perfect_round');
  }
  if (summary.bestStreak >= 3) unlock('streak_three');
  if (next.subjectCorrect.Math >= 10) unlock('math_explorer');
  if (next.subjectCorrect.Science >= 10) unlock('science_explorer');
  if (next.statesPlayed.length >= 3) unlock('bharat_scholar');

  saveProgress(next);
  return { nextProgress: next, newlyUnlocked };
}

export function getSkillFeedback(
  correctCount: number,
  totalQuestions: number,
  classGrade: number,
  subject: SubjectKey
): { tier: string; message: string } {
  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  const subjectName =
    subject === 'Math'
      ? 'Mathematics'
      : subject === 'Science'
      ? 'Science & EVS'
      : 'Social Studies & GK';

  if (ratio === 1) {
    return {
      tier: 'Master Scholar',
      message: `Outstanding! You mastered every Class ${classGrade} ${subjectName} challenge in this quest. Try a higher class or generate a fresh state quiz to stretch further.`,
    };
  }
  if (ratio >= 0.75) {
    return {
      tier: 'Strong Progress',
      message: `Great work on Class ${classGrade} ${subjectName}! Review the one or two concepts you missed below, then aim for a full streak on your next run.`,
    };
  }
  if (ratio >= 0.4) {
    return {
      tier: 'Steady Explorer',
      message: `Good effort! Read through the step-by-step explanations below for Class ${classGrade} ${subjectName} and replay to turn those misses into stars.`,
    };
  }
  return {
    tier: 'Building Foundations',
    message: `Every quest builds confidence! Check the explanations below, use the 50-50 Hint lifeline on tricky questions, and play again to boost your score.`,
  };
}
