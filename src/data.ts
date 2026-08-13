import {
  WordFixerQuestion,
  SentenceSurgeonQuestion,
  WordBuilderQuestion,
  MixMatchQuestion,
  ErrorHunterQuestion,
  PronunciationQuestion,
  WordMasterQuestion,
  Badge,
  RankTier,
  RankInfo
} from "./types";

import { wordFixerQuestions } from "./data/wordFixerData";
import { sentenceSurgeonQuestions } from "./data/sentenceSurgeonData";
import { wordBuilderQuestions } from "./data/wordBuilderData";
import { mixMatchQuestions } from "./data/mixMatchData";
import { errorHunterQuestions } from "./data/errorHunterData";
import { pronunciationQuestions } from "./data/pronunciationData";
import { wordMasterQuestions } from "./data/wordMasterData";

export {
  wordFixerQuestions,
  sentenceSurgeonQuestions,
  wordBuilderQuestions,
  mixMatchQuestions,
  errorHunterQuestions,
  pronunciationQuestions,
  wordMasterQuestions
};

// Badge List
export const badgesList: Badge[] = [
  {
    id: "first_steps",
    title: "First Steps",
    description: "Completed your first game!",
    iconName: "Compass",
    requirement: "Complete any single game"
  },
  {
    id: "spelling_star",
    title: "Spelling Star",
    description: "Scored 80% or higher in Word Fixer!",
    iconName: "PenTool",
    requirement: "80% in Word Fixer"
  },
  {
    id: "grammar_guru",
    title: "Grammar Guru",
    description: "Scored 80% or higher in Sentence Surgeon!",
    iconName: "ShieldAlert",
    requirement: "80% in Sentence Surgeon"
  },
  {
    id: "vocabulary_victor",
    title: "Vocabulary Victor",
    description: "Scored 80% or higher in Word Builder!",
    iconName: "GraduationCap",
    requirement: "80% in Word Builder"
  },
  {
    id: "word_order_wizard",
    title: "Word Order Wizard",
    description: "Scored 80% or higher in Mix & Match!",
    iconName: "Sliders",
    requirement: "80% in Mix & Match"
  },
  {
    id: "error_hunter",
    title: "Error Hunter",
    description: "Scored 80% or higher in Error Hunter!",
    iconName: "Search",
    requirement: "80% in Error Hunter"
  },
  {
    id: "pronunciation_pro",
    title: "Pronunciation Pro",
    description: "Scored 80% or higher in Word Mispronunciation!",
    iconName: "Volume2",
    requirement: "80% in Word Mispronunciation"
  },
  {
    id: "word_storm_badge",
    title: "Storm Chaser",
    description: "Typed 20+ valid words in a single Word Storm!",
    iconName: "CloudLightning",
    requirement: "20+ words in Word Storm"
  },
  {
    id: "word_master_badge",
    title: "Word Master",
    description: "Scored 80% or higher in Word Master!",
    iconName: "BookOpen",
    requirement: "80% in Word Master"
  },
  {
    id: "streak_starter",
    title: "Streak Starter",
    description: "Achieved a 3-day learning streak!",
    iconName: "Flame",
    requirement: "3-day streak"
  },
  {
    id: "streak_pro",
    title: "Streak Pro",
    description: "Achieved a 7-day learning streak!",
    iconName: "Zap",
    requirement: "7-day streak"
  },
  {
    id: "streak_legend",
    title: "Streak Legend",
    description: "Achieved an amazing 30-day learning streak!",
    iconName: "Award",
    requirement: "30-day streak"
  },
  {
    id: "all_games_badge",
    title: "Apprentice Legend",
    description: "Completed all 8 English mini-games!",
    iconName: "Trophy",
    requirement: "Complete all 8 games"
  }
];

// 12-Level Expanded Rank Progression System
export const RANK_PROGRESSION: RankTier[] = [
  {
    level: 1,
    title: "Novice",
    tag: "First Steps",
    identity: "Beginning the learning journey",
    minPoints: 0,
    maxPoints: 100,
    coinReward: 50,
    milestone: "Welcome Starter Badge",
    icon: "🌱",
    color: "from-blue-500 to-indigo-600"
  },
  {
    level: 2,
    title: "Trainee",
    tag: "Gaining Focus",
    identity: "Building fundamental learning habits",
    minPoints: 101,
    maxPoints: 250,
    coinReward: 75,
    milestone: "Trainee Profile Crest",
    icon: "📘",
    color: "from-cyan-500 to-blue-600"
  },
  {
    level: 3,
    title: "Scholar",
    tag: "Knowledge Seeker",
    identity: "Expanding core vocabulary & mechanics",
    minPoints: 251,
    maxPoints: 450,
    coinReward: 100,
    milestone: "Special Avatar Frame",
    icon: "🎓",
    color: "from-emerald-500 to-teal-600"
  },
  {
    level: 4,
    title: "Apprentice",
    tag: "Rising Star",
    identity: "Demonstrating daily consistency",
    minPoints: 451,
    maxPoints: 700,
    coinReward: 125,
    milestone: "5% Shop Discount",
    icon: "⭐",
    color: "from-amber-500 to-orange-600"
  },
  {
    level: 5,
    title: "Adept",
    tag: "Grammar Craftsman",
    identity: "Mastering complex word structures",
    minPoints: 701,
    maxPoints: 1000,
    coinReward: 150,
    milestone: "Adept Custom Theme",
    icon: "🛠️",
    color: "from-purple-500 to-violet-600"
  },
  {
    level: 6,
    title: "Expert",
    tag: "Precision Speller",
    identity: "Unlocking high precision accuracy",
    minPoints: 1001,
    maxPoints: 1400,
    coinReward: 175,
    milestone: "Double Daily Coin Bonus",
    icon: "🎯",
    color: "from-fuchsia-500 to-pink-600"
  },
  {
    level: 7,
    title: "Master",
    tag: "Linguistic Commander",
    identity: "Commanding multi-skill excellence",
    minPoints: 1401,
    maxPoints: 1900,
    coinReward: 200,
    milestone: "Master Badge & Profile Aura",
    icon: "⚜️",
    color: "from-rose-500 to-red-600"
  },
  {
    level: 8,
    title: "Grandmaster",
    tag: "Word Architect",
    identity: "Formidable mastery across all games",
    minPoints: 1901,
    maxPoints: 2500,
    coinReward: 250,
    milestone: "Streak Freeze Shield Boost",
    icon: "🏛️",
    color: "from-indigo-500 to-purple-600"
  },
  {
    level: 9,
    title: "Champion",
    tag: "Linguistic Titan",
    identity: "Outperforming all expectations",
    minPoints: 2501,
    maxPoints: 3200,
    coinReward: 300,
    milestone: "Champion Golden Title",
    icon: "🏆",
    color: "from-yellow-400 to-amber-600"
  },
  {
    level: 10,
    title: "Legend",
    tag: "Mythic Scholar",
    identity: "Reaching elite scholarly status",
    minPoints: 3201,
    maxPoints: 4000,
    coinReward: 350,
    milestone: "Mythic Legend Border",
    icon: "🔥",
    color: "from-orange-500 to-red-600"
  },
  {
    level: 11,
    title: "Mythic",
    tag: "Grand Polyglot",
    identity: "Approaching total English perfection",
    minPoints: 4001,
    maxPoints: 5000,
    coinReward: 400,
    milestone: "Mythic Particle Effect",
    icon: "✨",
    color: "from-sky-400 to-indigo-600"
  },
  {
    level: 12,
    title: "Apex",
    tag: "Supreme Master",
    identity: "Ultimate English Language Mastery",
    minPoints: 5001,
    maxPoints: 999999,
    coinReward: 500,
    milestone: "Apex Crown & Hall of Fame",
    icon: "👑",
    color: "from-[#FFD400] via-amber-300 to-[#FFD400]"
  }
];

export function getLevelFromPoints(points: number): RankInfo {
  const currentRank = RANK_PROGRESSION.find((r) => points >= r.minPoints && points <= r.maxPoints) || RANK_PROGRESSION[RANK_PROGRESSION.length - 1];
  const nextRank = RANK_PROGRESSION.find((r) => r.level === currentRank.level + 1) || currentRank;
  
  const span = Math.max(1, currentRank.maxPoints - currentRank.minPoints + 1);
  const currentLevelEarned = points - currentRank.minPoints;
  const pointsInLevel = Math.max(0, currentLevelEarned);
  const pointsNeeded = currentRank.level < 12 ? (nextRank.minPoints - currentRank.minPoints) : 1;
  const nextPointsNeeded = currentRank.level < 12 ? Math.max(0, nextRank.minPoints - points) : 0;
  const progress = currentRank.level < 12 ? Math.min(Math.max((pointsInLevel / pointsNeeded) * 100, 0), 100) : 100;

  return {
    level: currentRank.level,
    title: currentRank.title,
    tag: currentRank.tag,
    identity: currentRank.identity,
    minPoints: currentRank.minPoints,
    maxPoints: currentRank.maxPoints,
    pointsInLevel,
    pointsNeeded,
    nextPointsNeeded,
    progress: Math.round(progress),
    coinReward: currentRank.coinReward,
    milestone: currentRank.milestone,
    icon: currentRank.icon,
    color: currentRank.color,
    allRanks: RANK_PROGRESSION
  };
}

// Point reward configurations per game
export const GAME_POINT_REWARDS: Record<string, number> = {
  "Word Fixer": 10,
  "Sentence Surgeon": 15,
  "Word Builder": 10,
  "Mix & Match": 15,
  "Error Hunter": 20,
  "Word Mispronunciation": 15,
  "Word Storm": 5, // Per correct word
  "Word Master": 20
};
