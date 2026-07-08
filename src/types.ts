export interface WordFixerQuestion {
  misspelled: string;
  correct: string;
  hint: string;
  explanation: string;
}

export interface SentenceSurgeonQuestion {
  incorrect: string;
  correct: string;
  rule: string;
  explanation: string;
}

export interface WordBuilderQuestion {
  sentence: string;
  options: string[];
  correct: string;
  explanation: string;
}

export interface MixMatchQuestion {
  scrambled: string; // "go / I / to / school / every / day"
  correct: string;
  explanation: string;
}

export interface ErrorHunterQuestion {
  sentence: string;
  error: string; // The exact word in the sentence
  correct: string; // The correction
  explanation: string;
}

export interface PronunciationQuestion {
  word: string;
  options: string[];
  correct: string;
  breakdown: string;
  tip: string;
}

export interface WordMasterQuestion {
  word: string;
  sentence: string; // italicized context sentence
  options: string[];
  correct: string;
  wordFamily: string;
  memory: string;
}

// Unified game state tracking
export interface GameStats {
  score: number;
  accuracy: number;
  totalAttempts: number;
  correctAnswers: number;
  improvedPercentage: number;
  completed: boolean;
}

export interface UserStats {
  points: number;
  streak: number;
  lastPlayedDate: string; // YYYY-MM-DD
  badges: string[]; // Badge IDs
  skills: {
    spelling: number; // accuracy percentage
    grammar: number;
    vocabulary: number;
    wordOrder: number;
    errorDetection: number;
    pronunciation: number;
    topicVocabulary: number;
    deepVocabulary: number;
  };
  totalGamesCompleted: number;
  timeSpentHours: number;
  streakFreezes: number; // Streak Freeze count
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  requirement: string;
}

export interface FeedbackState {
  isCorrect: boolean | null;
  rule?: string;
  memoryTrick?: string;
  example?: string;
  encouragement?: string;
  userAnswer?: string;
  correctAnswer?: string;
}

export interface GameSummary {
  score: number;
  accuracy: number;
  strengths: string;
  weaknesses: string;
  topMistakes: string[];
  tip: string;
  nextRecommended: string;
}

export interface WordStormResult {
  goodWords: string[];
  wrongWords: { word: string; explanation: string }[];
  missedOpportunities: string[];
}
