export interface WordFixerQuestion {
  id?: string;
  difficulty?: string;
  misspelled: string;
  correct: string;
  hint: string;
  explanation: string;
}

export interface SentenceSurgeonQuestion {
  id?: string;
  difficulty?: string;
  incorrect: string;
  correct: string;
  rule: string;
  explanation: string;
}

export interface WordBuilderQuestion {
  id?: string;
  difficulty?: string;
  sentence: string;
  options: string[];
  correct: string;
  explanation: string;
}

export interface MixMatchQuestion {
  id?: string;
  difficulty?: string;
  scrambled: string; // "go / I / to / school / every / day"
  correct: string;
  explanation: string;
}

export interface ErrorHunterQuestion {
  id?: string;
  difficulty?: string;
  sentence: string;
  error: string; // The exact word in the sentence
  correct: string; // The correction
  explanation: string;
}

export interface PronunciationQuestion {
  id?: string;
  difficulty?: string;
  word: string;
  options: string[];
  correct: string;
  breakdown: string;
  tip: string;
}

export interface WordMasterQuestion {
  id?: string;
  difficulty?: string;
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
  coins?: number; // Soft currency for Rewards Shop
  equippedBackground?: string; // ID of active background
  ownedBackgrounds?: string[]; // IDs of unlocked backgrounds
  powerUps?: Record<string, number>; // quantity owned per power-up
  upgrades?: Record<string, number>; // level per upgrade
  mistakeBank?: MistakeItem[];
  claimedMissions?: string[]; // IDs of claimed daily missions (persisted to prevent duplication)
  lastMissionDate?: string; // YYYY-MM-DD date for daily mission resets
  claimedRankRewards?: number[]; // Level numbers (1-12) whose rank rewards have been claimed
}

export interface RankTier {
  level: number;
  title: string;
  tag: string;
  identity: string;
  minPoints: number;
  maxPoints: number;
  coinReward: number;
  milestone: string;
  icon: string;
  color: string;
}

export interface RankInfo {
  level: number;
  title: string;
  tag: string;
  identity: string;
  minPoints: number;
  maxPoints: number;
  pointsInLevel: number;
  pointsNeeded: number;
  nextPointsNeeded: number;
  progress: number; // 0 to 100
  coinReward: number;
  milestone: string;
  icon: string;
  color: string;
  allRanks: RankTier[];
}

export interface MistakeItem {
  id: string;
  word: string;
  category: string; // "Spelling", "Grammar", "Vocabulary", "Word Order", "Pronunciation"
  failedAttempts: number;
  lastAttempted: string;
  masteryPercentage: number; // 0 - 100
  options?: string[];
  correctAnswer?: string;
  explanation?: string;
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
