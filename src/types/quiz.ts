export type SubjectKey = 'Math' | 'Science' | 'Social';

export type QuizMode = 'curated' | 'ai';

export type GamePhase = 'HOME' | 'PLAYING' | 'RESULT';

export type AppTab = 'play' | 'explorer' | 'badges';

export interface Question {
  id: string;
  minClass: number;
  maxClass: number;
  subject: SubjectKey;
  state: string; // 'ALL' or exact RegionItem.value
  topicTag: string;
  question: string;
  options: [string, string, string, string];
  answer: number; // 0..3
  explanation: string;
  source: 'curated' | 'ai';
}

export interface RegionItem {
  value: string;
  label: string;
  category: 'National' | 'State' | 'Union Territory';
  boardNote: string;
  capital: string;
}

export interface AnsweredRecord {
  question: Question;
  selectedOption: number;
  isCorrect: boolean;
  pointsEarned: number;
  usedLifeline: boolean;
}

export interface QuestHistoryItem {
  id: string;
  timestamp: number;
  state: string;
  classGrade: number;
  subject: SubjectKey;
  mode: QuizMode;
  score: number;
  correctCount: number;
  totalQuestions: number;
  bestStreak: number;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  criteriaLabel: string;
}

export interface StudentProgress {
  totalStars: number;
  questsCompleted: number;
  bestStreak: number;
  totalCorrect: number;
  totalAnswered: number;
  subjectCorrect: Record<SubjectKey, number>;
  statesPlayed: string[];
  unlockedBadges: string[];
  recentQuests: QuestHistoryItem[];
}
