import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Compass,
  PenTool,
  ShieldAlert,
  GraduationCap,
  Sliders,
  Search,
  Volume2,
  CloudLightning,
  BookOpen,
  Award,
  Flame,
  Zap,
  Trophy,
  ArrowRight,
  RotateCcw,
  BookMarked,
  Sparkles,
  HelpCircle,
  Play,
  CheckCircle,
  XCircle,
  BarChart2,
  Calendar,
  Clock,
  Mail,
  Github,
  Linkedin,
  MessageSquare,
  Lock,
  ChevronRight,
  Info,
  ArrowLeft,
  Settings,
  Share2,
  Bell
} from "lucide-react";

import {
  wordFixerQuestions,
  sentenceSurgeonQuestions,
  wordBuilderQuestions,
  mixMatchQuestions,
  errorHunterQuestions,
  pronunciationQuestions,
  wordMasterQuestions,
  badgesList,
  getLevelFromPoints,
  GAME_POINT_REWARDS
} from "./data";

import {
  UserStats,
  FeedbackState,
  GameSummary,
  WordStormResult
} from "./types";

import { GameArena } from "./components/GameArena";
import { GameWorld } from "./components/GameWorld";
import { AchievementsView } from "./components/AchievementsView";
import { SettingsView } from "./components/SettingsView";

function SeasonalDecorations({ currTheme }: { currTheme: any }) {
  if (!currTheme || !currTheme.showDecorations || !currTheme.season) return null;

  const particlesCount = 15;
  const now = new Date();
  const isHolidaySeason = now.getMonth() === 11 && now.getDate() >= 1 && now.getDate() <= 31; // December

  // Render based on active season
  const renderSpring = () => {
    // Cherry blossoms
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
        {Array.from({ length: particlesCount }).map((_, i) => {
          const delay = `${i * 1.2}s`;
          const left = `${(i * 7) % 100}%`;
          const size = `${12 + (i % 3) * 6}px`;
          return (
            <div
              key={i}
              className="absolute animate-fall-sway bg-pink-300 rounded-full"
              style={{
                left,
                width: size,
                height: size,
                animationDelay: delay,
                backgroundColor: i % 2 === 0 ? "#f472b6" : "#fbcfe8",
                borderRadius: "50% 0 50% 50%", // petal shape
              }}
            />
          );
        })}
      </div>
    );
  };

  const renderSummer = () => {
    // Soft sun rays/ripples and wave circles
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-12">
        {/* Soft pulsing yellow sun rays */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl animate-gentle-pulse" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-gentle-pulse" style={{ animationDelay: "3s" }} />
        
        {Array.from({ length: 6 }).map((_, i) => {
          const size = `${150 + i * 100}px`;
          const delay = `${i * 1.5}s`;
          return (
            <div
              key={i}
              className="absolute rounded-full border border-amber-300/10 animate-gentle-pulse"
              style={{
                top: "10%",
                left: "20%",
                width: size,
                height: size,
                animationDelay: delay,
              }}
            />
          );
        })}
      </div>
    );
  };

  const renderAutumn = () => {
    // Falling leaves
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
        {Array.from({ length: particlesCount }).map((_, i) => {
          const delay = `${i * 1.4}s`;
          const left = `${(i * 7) % 100}%`;
          const size = `${14 + (i % 3) * 6}px`;
          // Leaf shapes & autumn colors
          const colors = ["#d97706", "#b45309", "#ea580c", "#ca8a04"];
          const bg = colors[i % colors.length];
          return (
            <div
              key={i}
              className="absolute animate-fall-sway"
              style={{
                left,
                width: size,
                height: size,
                animationDelay: delay,
                backgroundColor: bg,
                borderRadius: "100% 0", // leaf shape
                transform: "rotate(45deg)",
              }}
            />
          );
        })}
      </div>
    );
  };

  const renderWinter = () => {
    // Snowflake particles or sparkles
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-25">
        {Array.from({ length: particlesCount + 10 }).map((_, i) => {
          const delay = `${i * 0.8}s`;
          const left = `${(i * 4) % 100}%`;
          const size = `${4 + (i % 3) * 4}px`;
          return (
            <div
              key={i}
              className="absolute animate-fall-straight bg-white rounded-full opacity-60 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
              style={{
                left,
                width: size,
                height: size,
                animationDelay: delay,
              }}
            />
          );
        })}
        {/* Subtle holiday sparkles if in December */}
        {isHolidaySeason && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 8 }).map((_, i) => {
              const top = `${(i * 13) % 100}%`;
              const left = `${(i * 17) % 100}%`;
              return (
                <div
                  key={`sparkle-${i}`}
                  className="absolute animate-twinkle text-[#fbbf24] text-lg select-none"
                  style={{
                    top,
                    left,
                    animationDelay: `${i * 0.6}s`,
                  }}
                >
                  ✨
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  switch (currTheme.season) {
    case "spring":
      return renderSpring();
    case "summer":
      return renderSummer();
    case "autumn":
      return renderAutumn();
    case "winter":
      return renderWinter();
    default:
      return null;
  }
}

export default function App() {
  // Navigation State
  // 'games' | 'world' | 'achievements' | 'settings' | 'active-game'
  const [activeTab, setActiveTab] = useState<string>("games");
  const [settingsSubTab, setSettingsSubTab] = useState<string>("personalization");
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  // Player Stats State (persisted in localStorage)
  const [playerStats, setPlayerStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("learning_games_player_stats");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          const lastMissionDate = parsed.lastMissionDate || today;
          const isSameDay = lastMissionDate === today;
          return {
            ...parsed,
            streakFreezes: parsed.streakFreezes !== undefined ? parsed.streakFreezes : 1,
            coins: parsed.coins !== undefined ? parsed.coins : 250,
            claimedMissions: isSameDay ? (parsed.claimedMissions || []) : [],
            lastMissionDate: today,
            claimedRankRewards: parsed.claimedRankRewards || []
          };
        }
      } catch (e) {
        // Fallback
      }
    }
    // Default stats with realistic starter values so dashboard is instantly beautiful and engaging
    return {
      points: 250,
      coins: 250,
      streak: 3, // Starter streak for immediate 🔥 pulse styling
      lastPlayedDate: today,
      badges: ["first_steps"],
      skills: {
        spelling: 85,
        grammar: 70,
        vocabulary: 90,
        wordOrder: 75,
        errorDetection: 65,
        pronunciation: 70,
        topicVocabulary: 80,
        deepVocabulary: 60
      },
      totalGamesCompleted: 4,
      timeSpentHours: 1.5,
      streakFreezes: 1,
      claimedMissions: [],
      lastMissionDate: today,
      claimedRankRewards: []
    };
  });

  // Save Stats to localStorage on update
  useEffect(() => {
    localStorage.setItem("learning_games_player_stats", JSON.stringify(playerStats));
  }, [playerStats]);

  const handleResetData = () => {
    const defaultStats: UserStats = {
      points: 0,
      coins: 0,
      streak: 0,
      lastPlayedDate: today,
      badges: [],
      skills: {
        spelling: 0,
        grammar: 0,
        vocabulary: 0,
        wordOrder: 0,
        errorDetection: 0,
        pronunciation: 0,
        topicVocabulary: 0,
        deepVocabulary: 0
      },
      totalGamesCompleted: 0,
      timeSpentHours: 0,
      streakFreezes: 0,
      claimedMissions: [],
      lastMissionDate: today,
      claimedRankRewards: []
    };
    setPlayerStats(defaultStats);
    localStorage.setItem("learning_games_player_stats", JSON.stringify(defaultStats));
  };

  // Alert state for Streak Freeze activation or streak loss
  const [streakFreezeAlert, setStreakFreezeAlert] = useState<{
    show: boolean;
    type: "frozen" | "lost";
    prevStreak: number;
  } | null>(null);

  // Check daily streak on mount
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const lastPlayed = playerStats.lastPlayedDate;
    
    if (lastPlayed && lastPlayed !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      
      // If they didn't play yesterday either, they missed at least one day
      if (lastPlayed !== yesterdayStr) {
        if (playerStats.streak > 0) {
          if (playerStats.streakFreezes > 0) {
            // Protect streak using a Streak Freeze!
            setPlayerStats((prev) => ({
              ...prev,
              streakFreezes: Math.max(0, prev.streakFreezes - 1),
              lastPlayedDate: yesterdayStr // Set lastPlayedDate to yesterday so they can continue today!
            }));
            setStreakFreezeAlert({
              show: true,
              type: "frozen",
              prevStreak: playerStats.streak
            });
          } else {
            // Oh no! No freeze, streak is lost
            setPlayerStats((prev) => ({
              ...prev,
              streak: 0,
              lastPlayedDate: yesterdayStr 
            }));
            setStreakFreezeAlert({
              show: true,
              type: "lost",
              prevStreak: playerStats.streak
            });
          }
        }
      }
    }
  }, []);

  // Settings State (persisted in localStorage)
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("learning_games_settings");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return {
      timeTheming: true,
      seasonalTheming: true,
      decorativeElements: true,
      darkMode: false
    };
  });

  // Save Settings on update
  useEffect(() => {
    localStorage.setItem("learning_games_settings", JSON.stringify(settings));
  }, [settings]);

  // Dynamic Theme computation
  const currTheme = React.useMemo(() => {
    return {
      isLight: false,
      mode: "dark",
      time: "night",
      season: "summer",
      bgClass: "bg-[#071426]",
      bgHex: "#071426",
      cardClass: "bg-[#0D1D38]",
      cardHex: "#0D1D38",
      borderClass: "border-[#122744]",
      borderHex: "#122744",
      primaryTextClass: "text-[#F5F7FA]",
      primaryTextHex: "#F5F7FA",
      secondaryTextClass: "text-[#8FA4C2]",
      secondaryTextHex: "#8FA4C2",
      accentClass: "text-[#FFD400]",
      accentHex: "#FFD400",
      borderColor: "#122744",
      showDecorations: settings.decorativeElements
    };
  }, [settings]);

  // Active Game Session State
  const [sessionQuestions, setSessionQuestions] = useState<any[]>([]);
  const [usedQuestionsMap, setUsedQuestionsMap] = useState<Record<string, string[]>>(() => {
    const saved = localStorage.getItem("learning_games_used_questions_map");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return {};
  });

  // Save usedQuestionsMap to localStorage on update
  useEffect(() => {
    localStorage.setItem("learning_games_used_questions_map", JSON.stringify(usedQuestionsMap));
  }, [usedQuestionsMap]);

  const [purchaseFeedback, setPurchaseFeedback] = useState<string | null>(null);

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [sessionScore, setSessionScore] = useState<number>(0);
  const [userTextInput, setUserTextInput] = useState<string>("");
  const [hintUsed, setHintUsed] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Fisher-Yates Shuffle
  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Retrieve a weighted randomized set of 10 questions, prioritizing unseen & avoiding recent repetitions
  const getFreshQuestions = (gameId: string): any[] => {
    const fullPool = getQuestionsPool(gameId);
    if (fullPool.length === 0) return [];

    const getQId = (q: any) => q.id || q.correct || q.sentence || q.word || "";

    // Retrieve already used questions history for this game
    const usedIds = usedQuestionsMap[gameId] || [];

    // Calculate selection weights for each question in the pool
    const weightedPool = fullPool.map((q) => {
      const id = getQId(q);
      const usedIndex = usedIds.lastIndexOf(id);
      let weight = 100; // default for completely unseen questions

      if (usedIndex !== -1) {
        const recencyDistance = usedIds.length - 1 - usedIndex; // 0 means used in the last session
        if (recencyDistance < 15) {
          weight = 1; // extremely recent, minimize selection chance
        } else if (recencyDistance < 30) {
          weight = 8;
        } else {
          weight = 25 + Math.min(35, recencyDistance - 30);
        }
      }
      return { question: q, weight };
    });

    const selected: any[] = [];
    const poolCopy = [...weightedPool];

    // Helper to select one item randomly by weight
    const selectOneByWeight = (filterFn?: (q: any) => boolean) => {
      const candidates = filterFn ? poolCopy.filter(item => filterFn(item.question)) : poolCopy;
      const targetList = candidates.length > 0 ? candidates : poolCopy;

      const totalWeight = targetList.reduce((sum, item) => sum + item.weight, 0);
      if (totalWeight <= 0) return null;

      let random = Math.random() * totalWeight;
      for (let i = 0; i < targetList.length; i++) {
        random -= targetList[i].weight;
        if (random <= 0) {
          const chosen = targetList[i];
          const idx = poolCopy.indexOf(chosen);
          if (idx !== -1) poolCopy.splice(idx, 1);
          return chosen.question;
        }
      }
      const fallback = poolCopy.pop();
      return fallback ? fallback.question : null;
    };

    // Pick 10 questions attempting to mix difficulty levels (Easy, Medium, Hard)
    const difficulties = ["Easy", "Medium", "Hard"];
    for (let i = 0; i < 10 && poolCopy.length > 0; i++) {
      const targetDiff = difficulties[i % 3];
      const picked = selectOneByWeight((q) => q.difficulty === targetDiff) || selectOneByWeight();
      if (picked) selected.push(picked);
    }

    // Process selected questions (e.g., shuffle multiple choice options)
    const processed = selected.map((q) => {
      const qAny = { ...q };
      if (qAny.options && Array.isArray(qAny.options)) {
        qAny.options = shuffleArray(qAny.options);
      }
      return qAny;
    });

    // Update usedQuestionsMap with newly selected question IDs (keep max 150 history items)
    const newSelectedIds = processed.map(getQId);
    setUsedQuestionsMap((prev) => {
      const existing = prev[gameId] || [];
      const updatedList = [...existing, ...newSelectedIds].slice(-150);
      return {
        ...prev,
        [gameId]: updatedList
      };
    });

    return processed;
  };

  const handleBuyStreakFreeze = () => {
    if (playerStats.points >= 200) {
      setPlayerStats((prev) => ({
        ...prev,
        points: prev.points - 200,
        streakFreezes: prev.streakFreezes + 1
      }));
      setPurchaseFeedback("Successfully bought 1 Streak Freeze! ❄️");
      setTimeout(() => setPurchaseFeedback(null), 3000);
    } else {
      setPurchaseFeedback("Not enough points! You need 200 points. ❌");
      setTimeout(() => setPurchaseFeedback(null), 3000);
    }
  };
  
  // For Mix & Match
  const [scrambledTiles, setScrambledTiles] = useState<string[]>([]);
  const [assembledTiles, setAssembledTiles] = useState<string[]>([]);

  // For Error Hunter
  const [selectedWordIdx, setSelectedWordIdx] = useState<number | null>(null);

  // For Word Storm
  const [stormWordsTyped, setStormWordsTyped] = useState<string>("");
  const [stormTimer, setStormTimer] = useState<number>(90);
  const [stormActive, setStormActive] = useState<boolean>(false);
  const [stormResults, setStormResults] = useState<WordStormResult | null>(null);
  const [stormLoading, setStormLoading] = useState<boolean>(false);
  const [stormTopic, setStormTopic] = useState<string>("Nature");

  // General evaluation feedback
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [showGameSummary, setShowGameSummary] = useState<boolean>(false);
  const [gameSummaryData, setGameSummaryData] = useState<GameSummary | null>(null);

  // Practice Mode / Try Again State
  const [isPracticeMode, setIsPracticeMode] = useState<boolean>(false);
  const [practiceQuestion, setPracticeQuestion] = useState<any | null>(null);
  const [isGeneratingPractice, setIsGeneratingPractice] = useState<boolean>(false);

  // Message submission mock state for Contact page
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);
  const [contactMessage, setContactMessage] = useState({ name: "", email: "", msg: "" });

  // Shake effect flag for wrong answers
  const [shakeActive, setShakeActive] = useState<boolean>(false);

  // Share Results Toast State
  const [shareToast, setShareToast] = useState<{
    show: boolean;
    message: string;
    success: boolean;
  } | null>(null);

  // Share Game Results Function
  const shareResults = async () => {
    const gameName = activeGameId || "Linguistic Arena Game";
    const totalQuestions = activeGameId === "Word Storm" ? (stormResults?.goodWords?.length || 0) : (sessionQuestions.length || 10);
    const scoreText = activeGameId === "Word Storm" ? `${totalQuestions}` : `${sessionScore}/${totalQuestions}`;
    const accuracyValue = activeGameId === "Word Storm" ? (stormResults?.goodWords?.length ? 100 : 0) : (gameSummaryData?.accuracy || Math.round((sessionScore / (totalQuestions || 1)) * 100) || 0);
    
    const text = `🎮 Game: ${gameName}\n⭐ Score: ${scoreText}\n📊 Accuracy: ${accuracyValue}%\n🏆 Level: ${levelInfo.level}\n\nCreated by Abdushukur`;
    const title = `${gameName} Results`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
        });
        setShareToast({ show: true, message: "Results shared successfully!", success: true });
        setTimeout(() => setShareToast(null), 3000);
      } catch (err) {
        console.log("Share failed or cancelled:", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        setShareToast({ show: true, message: "Copied results to clipboard! 📋", success: true });
        setTimeout(() => setShareToast(null), 3000);
      } catch (err) {
        setShareToast({ show: true, message: "Could not copy to clipboard.", success: false });
        setTimeout(() => setShareToast(null), 3000);
      }
    }
  };

  // Timer ref for Word Storm
  const stormIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Sound/Speech support
  const speakWord = (word: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Level info
  const levelInfo = getLevelFromPoints(playerStats.points);

  // Game specifications
  const gamesList = [
    {
      id: "Word Fixer",
      title: "Word Fixer",
      category: "Spelling",
      description: "Repair misspelled words. Learn phonetic roots & spelling patterns.",
      pointsText: "+18 pts",
      pointsValue: 18,
      difficulty: "Easy",
      iconEmoji: "📝",
      icon: PenTool,
      color: "from-blue-500 to-indigo-600",
      accent: "text-blue-400",
      skillsKey: "spelling" as const
    },
    {
      id: "Sentence Surgeon",
      title: "Sentence Surgeon",
      category: "Grammar",
      description: "Operate on broken syntax, subject-verb agreement, and tense issues.",
      pointsText: "+15 pts",
      pointsValue: 15,
      difficulty: "Medium",
      iconEmoji: "🩺",
      icon: ShieldAlert,
      color: "from-purple-500 to-pink-600",
      accent: "text-purple-400",
      skillsKey: "grammar" as const
    },
    {
      id: "Word Builder",
      title: "Word Builder",
      category: "Vocabulary",
      description: "Fill the blank with the correct collocation on the chalkboard.",
      pointsText: "+10 pts",
      pointsValue: 10,
      difficulty: "Easy",
      iconEmoji: "📚",
      icon: GraduationCap,
      color: "from-emerald-500 to-teal-600",
      accent: "text-emerald-400",
      skillsKey: "vocabulary" as const
    },
    {
      id: "Mix & Match",
      title: "Mix & Match",
      category: "Word Order",
      description: "Arrange scrambled words into structurally flawless sentences.",
      pointsText: "+15 pts",
      pointsValue: 15,
      difficulty: "Medium",
      iconEmoji: "🧩",
      icon: Sliders,
      color: "from-amber-500 to-orange-600",
      accent: "text-amber-400",
      skillsKey: "wordOrder" as const
    },
    {
      id: "Error Hunter",
      title: "Error Hunter",
      category: "Detection",
      description: "Track and click the exact grammatical culprit inside sentences.",
      pointsText: "+20 pts",
      pointsValue: 20,
      difficulty: "Hard",
      iconEmoji: "🔍",
      icon: Search,
      color: "from-rose-500 to-red-600",
      accent: "text-rose-400",
      skillsKey: "errorDetection" as const
    },
    {
      id: "Word Mispronunciation",
      title: "Word Mispronunciation",
      category: "Pronunciation",
      description: "Listen to audio clips and identify correct syllable phonetics.",
      pointsText: "+15 pts",
      pointsValue: 15,
      difficulty: "Medium",
      iconEmoji: "🗣️",
      icon: Volume2,
      color: "from-cyan-500 to-blue-600",
      accent: "text-cyan-400",
      skillsKey: "pronunciation" as const
    },
    {
      id: "Word Storm",
      title: "Word Storm",
      category: "Vocabulary Storm",
      description: "Type as many topic-related words as possible in 90 seconds.",
      pointsText: "+10 pts",
      pointsValue: 10,
      difficulty: "Hard",
      iconEmoji: "🌪️",
      icon: CloudLightning,
      color: "from-yellow-500 to-amber-600",
      accent: "text-yellow-400",
      skillsKey: "topicVocabulary" as const
    },
    {
      id: "Word Master",
      title: "Word Master",
      category: "Deep Vocabulary",
      description: "Master advanced high-level vocabulary, synonyms, and word families.",
      pointsText: "+20 pts",
      pointsValue: 20,
      difficulty: "Advanced",
      iconEmoji: "👑",
      icon: BookOpen,
      color: "from-violet-500 to-fuchsia-600",
      accent: "text-violet-400",
      skillsKey: "deepVocabulary" as const
    }
  ];

  // Load question pool based on current active game ID
  const getQuestionsPool = (gameId: string) => {
    switch (gameId) {
      case "Word Fixer": return wordFixerQuestions;
      case "Sentence Surgeon": return sentenceSurgeonQuestions;
      case "Word Builder": return wordBuilderQuestions;
      case "Mix & Match": return mixMatchQuestions;
      case "Error Hunter": return errorHunterQuestions;
      case "Word Mispronunciation": return pronunciationQuestions;
      case "Word Master": return wordMasterQuestions;
      default: return [];
    }
  };

  // Launch a game
  const handleStartGame = (gameId: string) => {
    setActiveGameId(gameId);
    setActiveTab("active-game");
    setCurrentQuestionIdx(0);
    setSessionScore(0);
    setUserTextInput("");
    setHintUsed(false);
    setSelectedOption(null);
    setFeedback(null);
    setShowGameSummary(false);
    setIsPracticeMode(false);
    setPracticeQuestion(null);

    // Get fresh randomized questions for the session
    const questions = getFreshQuestions(gameId);
    setSessionQuestions(questions);

    // Setup for custom games
    if (gameId === "Mix & Match") {
      if (questions.length > 0) {
        const q = questions[0];
        const tiles = q.scrambled.split(" / ");
        setScrambledTiles(tiles);
        setAssembledTiles([]);
      }
    } else if (gameId === "Word Storm") {
      // Pick a random topic from 21 rich topics, avoiding repeats
      const allTopics = [
        "Nature", "Technology", "Business", "Food & Dining", "Travel & Tourism", "Human Emotions",
        "Sports & Fitness", "Space & Astronomy", "Art & Literature", "Music & Instruments",
        "Science & Lab", "City & Infrastructure", "Home & Furniture", "Animals & Wildlife",
        "History & Ancient Times", "Farming & Agriculture", "Weather & Climate", "Health & Medicine",
        "Fashion & Clothing", "Education & Schools", "Ocean Life"
      ];
      
      const usedTopics = usedQuestionsMap["Word Storm"] || [];
      let availableTopics = allTopics.filter((t) => !usedTopics.includes(t));
      if (availableTopics.length === 0) {
        availableTopics = allTopics;
        setUsedQuestionsMap((prev) => ({ ...prev, "Word Storm": [] }));
      }
      
      const chosen = availableTopics[Math.floor(Math.random() * availableTopics.length)];
      setUsedQuestionsMap((prev) => ({
        ...prev,
        "Word Storm": [...(prev["Word Storm"] || []), chosen]
      }));

      setStormTopic(chosen);
      setStormTimer(90);
      setStormWordsTyped("");
      setStormActive(true);
      setStormResults(null);
      setStormLoading(false);
      startStormTimer();
    }
  };

  // Word Storm timer logic
  const startStormTimer = () => {
    if (stormIntervalRef.current) clearInterval(stormIntervalRef.current);
    stormIntervalRef.current = setInterval(() => {
      setStormTimer((prev) => {
        if (prev <= 1) {
          clearInterval(stormIntervalRef.current!);
          setStormActive(false);
          // Auto submit
          triggerEvaluateStorm();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Clear interval on unmount
  useEffect(() => {
    return () => {
      if (stormIntervalRef.current) clearInterval(stormIntervalRef.current);
    };
  }, []);

  // Submit Word Storm inputs
  const triggerEvaluateStorm = async () => {
    if (stormIntervalRef.current) clearInterval(stormIntervalRef.current);
    setStormActive(false);
    setStormLoading(true);

    const wordsArray = stormWordsTyped
      .split(/[\s,;\n]+/)
      .map(w => w.trim().toLowerCase())
      .filter(w => w.length > 0);

    try {
      const response = await fetch("/api/gemini/check-storm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: stormTopic, words: wordsArray }),
      });
      const data = await response.json();

      setStormResults(data);

      // Score logic: +5 per correct word
      const correctCount = data.goodWords?.length || 0;
      const pointsEarned = correctCount * 5;

      // Update Player Stats
      updatePlayerStatsOnGameComplete("Word Storm", pointsEarned, correctCount, wordsArray.length || 1, correctCount >= 10 ? 100 : 60);

    } catch (e) {
      console.error("Failed to check storm with Gemini", e);
    } finally {
      setStormLoading(false);
    }
  };

  // Word Storm fallback suggestions
  const handleSkippingStormTimer = () => {
    triggerEvaluateStorm();
  };

  // Core Evaluation Logic
  const handleCheckAnswer = async () => {
    if (activeGameId === "Word Storm" || activeGameId === null) return;
    setIsChecking(true);

    const pool = sessionQuestions;
    const q: any = isPracticeMode ? practiceQuestion : pool[currentQuestionIdx];
    let isCorrect = false;
    let givenAnswer = "";
    let actualCorrect = "";

    switch (activeGameId) {
      case "Word Fixer":
        givenAnswer = userTextInput.trim().toLowerCase();
        actualCorrect = q.correct.toLowerCase();
        isCorrect = givenAnswer === actualCorrect;
        break;

      case "Sentence Surgeon":
        givenAnswer = userTextInput.trim().replace(/\s+/g, " ").replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").toLowerCase();
        actualCorrect = q.correct.replace(/\s+/g, " ").replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").toLowerCase();
        isCorrect = givenAnswer === actualCorrect;
        break;

      case "Word Builder":
        givenAnswer = selectedOption || "";
        actualCorrect = q.correct;
        isCorrect = givenAnswer === actualCorrect;
        break;

      case "Mix & Match":
        givenAnswer = assembledTiles.join(" ").trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").toLowerCase();
        actualCorrect = q.correct.trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").toLowerCase();
        isCorrect = givenAnswer === actualCorrect;
        break;

      case "Error Hunter":
        if (selectedWordIdx !== null) {
          const sentenceWords = q.sentence.split(" ");
          givenAnswer = sentenceWords[selectedWordIdx]?.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "") || "";
          actualCorrect = q.error.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
          isCorrect = givenAnswer.toLowerCase() === actualCorrect.toLowerCase();
        }
        break;

      case "Word Mispronunciation":
        givenAnswer = selectedOption || "";
        actualCorrect = q.correct;
        isCorrect = givenAnswer === actualCorrect;
        break;

      case "Word Master":
        givenAnswer = selectedOption || "";
        actualCorrect = q.correct;
        isCorrect = givenAnswer === actualCorrect;
        break;
    }

    if (isCorrect) {
      setSessionScore((prev) => prev + 1);
      // Perfect instant feedback
      const displayUserAns = activeGameId === "Mix & Match" ? assembledTiles.join(" ") : (activeGameId === "Error Hunter" && selectedWordIdx !== null ? q.sentence.split(" ")[selectedWordIdx] : (activeGameId === "Word Fixer" || activeGameId === "Sentence Surgeon" ? userTextInput.trim() : (selectedOption || "")));
      const displayCorrectAns = activeGameId === "Error Hunter" ? q.error : q.correct;
      setFeedback({
        isCorrect: true,
        encouragement: "Perfect! 🎉 Great listening & logic!",
        rule: q.explanation || q.rule,
        memoryTrick: q.memory || q.tip || "Keep up this fantastic accuracy!",
        userAnswer: displayUserAns,
        correctAnswer: displayCorrectAns
      });
    } else {
      setShakeActive(true);
      setTimeout(() => setShakeActive(false), 500);

      const displayUserAns = activeGameId === "Mix & Match" ? assembledTiles.join(" ") : (activeGameId === "Error Hunter" && selectedWordIdx !== null ? q.sentence.split(" ")[selectedWordIdx] : (activeGameId === "Word Fixer" || activeGameId === "Sentence Surgeon" ? userTextInput.trim() : (selectedOption || "")));
      const displayCorrectAns = activeGameId === "Error Hunter" ? q.error : q.correct;

      // Trigger Gemini API for smart personalized explanations
      try {
        const res = await fetch("/api/gemini/explain", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            gameId: activeGameId,
            question: activeGameId === "Word Builder" ? q.sentence : (q.sentence || q.misspelled || q.incorrect || q.word),
            correctAnswer: displayCorrectAns,
            userAnswer: displayUserAns
          })
        });

        const explanationData = await res.json();
        setFeedback({
          isCorrect: false,
          rule: explanationData.rule || q.explanation || q.rule,
          memoryTrick: explanationData.memoryTrick || q.memory || q.tip || "Mistakes are steps toward expertise!",
          example: explanationData.example || q.sentence || q.correct || "Always keep building skills.",
          encouragement: explanationData.encouragement || "Keep trying! Let's conquer this challenge next.",
          userAnswer: displayUserAns,
          correctAnswer: displayCorrectAns
        });

      } catch (err) {
        // Fallback explanation
        setFeedback({
          isCorrect: false,
          rule: q.explanation || q.rule || "The expected answer is different.",
          memoryTrick: q.memory || q.tip || "Take note of the pattern and practice writing it out.",
          example: q.correct,
          encouragement: "Not quite! Let's learn together...",
          userAnswer: displayUserAns,
          correctAnswer: displayCorrectAns
        });
      }
    }

    setIsChecking(false);
  };

  // "Try Again" practice question generation from Gemini
  const handleTryAgainWithPractice = async () => {
    setIsGeneratingPractice(true);
    const pool = sessionQuestions;
    const q: any = pool[currentQuestionIdx];
    const failedConcept = q.correct || q.word || "English concept";

    try {
      const res = await fetch("/api/gemini/generate-practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameId: activeGameId, failedConcept })
      });
      let data = await res.json();
      if (data && data.options && Array.isArray(data.options)) {
        data = {
          ...data,
          options: shuffleArray(data.options)
        };
      }

      setPracticeQuestion(data);
      setIsPracticeMode(true);
      
      // Reset inputs
      setUserTextInput("");
      setHintUsed(false);
      setSelectedOption(null);
      setSelectedWordIdx(null);
      setFeedback(null);

      if (activeGameId === "Mix & Match" && data.scrambled) {
        setScrambledTiles(data.scrambled.split(" / "));
        setAssembledTiles([]);
      }

    } catch (e) {
      // Local retry fallback - just let them retry current question
      setIsPracticeMode(true);
      let qCopy = { ...q };
      if (qCopy.options && Array.isArray(qCopy.options)) {
        qCopy.options = shuffleArray(qCopy.options);
      }
      setPracticeQuestion(qCopy);
      setUserTextInput("");
      setHintUsed(false);
      setSelectedOption(null);
      setSelectedWordIdx(null);
      setFeedback(null);
    } finally {
      setIsGeneratingPractice(false);
    }
  };

  // Proceeding to next question
  const handleNextQuestion = () => {
    const pool = sessionQuestions;
    const nextIdx = currentQuestionIdx + 1;

    setFeedback(null);
    setUserTextInput("");
    setHintUsed(false);
    setSelectedOption(null);
    setSelectedWordIdx(null);
    setIsPracticeMode(false);
    setPracticeQuestion(null);

    if (nextIdx < pool.length) {
      setCurrentQuestionIdx(nextIdx);

      // Pre-setup for next question types
      if (activeGameId === "Mix & Match") {
        const nextQ: any = pool[nextIdx];
        setScrambledTiles(nextQ.scrambled.split(" / "));
        setAssembledTiles([]);
      }
    } else {
      // End of game session
      triggerEndGameSession();
    }
  };

  // Completing game session
  const triggerEndGameSession = () => {
    const pool = sessionQuestions;
    const totalQuestions = pool.length;
    const accuracy = Math.round((sessionScore / totalQuestions) * 100);
    
    // Points formula
    const rewardPerCorrect = GAME_POINT_REWARDS[activeGameId || ""] || 10;
    const pointsEarned = sessionScore * rewardPerCorrect;

    // Streaks calculations & updates
    updatePlayerStatsOnGameComplete(activeGameId || "", pointsEarned, sessionScore, totalQuestions, accuracy);

    // Summary advice setup
    const gameSpec = gamesList.find(g => g.id === activeGameId);
    const skillName = gameSpec?.category || "English";
    
    // Choose next recommended game
    const currentIdx = gamesList.findIndex(g => g.id === activeGameId);
    const nextRecommendedGame = gamesList[(currentIdx + 1) % gamesList.length].title;

    setGameSummaryData({
      score: sessionScore,
      accuracy,
      strengths: accuracy >= 80 ? skillName : "English dedication",
      weaknesses: accuracy < 80 ? skillName : "None! Outstanding accuracy!",
      topMistakes: accuracy < 100 ? [`${activeGameId} spelling or logic rule`] : [],
      tip: accuracy >= 80 ? "Perfect understanding. Proceed to more advanced syntax!" : "Read explanations carefully and use Try Again practice questions.",
      nextRecommended: nextRecommendedGame
    });

    setShowGameSummary(true);
  };

  // Global Player Stats updater on game completion
  const updatePlayerStatsOnGameComplete = (
    gameId: string, 
    pointsEarned: number, 
    correctCount: number, 
    totalCount: number, 
    accuracy: number
  ) => {
    setPlayerStats((prev) => {
      // Calculate new skill values safely
      const gameSpec = gamesList.find(g => g.id === gameId);
      const skillKey = gameSpec?.skillsKey || "spelling";
      const oldSkillValue = prev.skills[skillKey];
      const newSkillValue = oldSkillValue ? Math.round((oldSkillValue + accuracy) / 2) : accuracy;

      // Update points and games completed
      const newPoints = prev.points + pointsEarned;
      const newGamesCompleted = prev.totalGamesCompleted + 1;

      // Update streaks logic: check if last played date was yesterday
      const today = new Date().toISOString().split("T")[0];
      let newStreak = prev.streak;
      let streakBonus = 0;

      if (prev.lastPlayedDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split("T")[0];

        if (prev.lastPlayedDate === yesterdayStr) {
          newStreak += 1;
        } else if (prev.lastPlayedDate !== today) {
          newStreak = 1; // Reset streak
        }

        // Apply bonus points on streak milestones
        if (newStreak === 3) streakBonus = 50;
        if (newStreak === 7) streakBonus = 100;
        if (newStreak === 30) streakBonus = 500;
      }

      // Unlock badges based on results
      const updatedBadges = [...prev.badges];

      if (!updatedBadges.includes("first_steps")) {
        updatedBadges.push("first_steps");
      }

      // Game-specific badges if score >= 80%
      if (accuracy >= 80) {
        if (gameId === "Word Fixer" && !updatedBadges.includes("spelling_star")) updatedBadges.push("spelling_star");
        if (gameId === "Sentence Surgeon" && !updatedBadges.includes("grammar_guru")) updatedBadges.push("grammar_guru");
        if (gameId === "Word Builder" && !updatedBadges.includes("vocabulary_victor")) updatedBadges.push("vocabulary_victor");
        if (gameId === "Mix & Match" && !updatedBadges.includes("word_order_wizard")) updatedBadges.push("word_order_wizard");
        if (gameId === "Error Hunter" && !updatedBadges.includes("error_hunter")) updatedBadges.push("error_hunter");
        if (gameId === "Word Mispronunciation" && !updatedBadges.includes("pronunciation_pro")) updatedBadges.push("pronunciation_pro");
        if (gameId === "Word Master" && !updatedBadges.includes("word_master_badge")) updatedBadges.push("word_master_badge");
      }

      // Word Storm specific badges
      if (gameId === "Word Storm" && correctCount >= 20 && !updatedBadges.includes("word_storm_badge")) {
        updatedBadges.push("word_storm_badge");
      }

      // Streak badges
      if (newStreak >= 3 && !updatedBadges.includes("streak_starter")) updatedBadges.push("streak_starter");
      if (newStreak >= 7 && !updatedBadges.includes("streak_pro")) updatedBadges.push("streak_pro");
      if (newStreak >= 30 && !updatedBadges.includes("streak_legend")) updatedBadges.push("streak_legend");

      // Complete all 8 games badge
      if (newGamesCompleted >= 8 && !updatedBadges.includes("all_games_badge")) {
        updatedBadges.push("all_games_badge");
      }

      // Calculate Coin rewards based on performance & accuracy
      const baseCoins = correctCount * 2; // 2 coins per correct question
      let accuracyBonus = 0;
      if (accuracy >= 100) accuracyBonus = 20;
      else if (accuracy >= 80) accuracyBonus = 10;
      const streakCoinBonus = newStreak >= 3 ? 5 : 0;
      const totalCoinsEarned = baseCoins + accuracyBonus + streakCoinBonus + 10; // +10 base session completion
      const newCoins = (prev.coins ?? 250) + totalCoinsEarned;

      return {
        ...prev,
        points: newPoints + streakBonus,
        coins: newCoins,
        streak: newStreak,
        lastPlayedDate: today,
        totalGamesCompleted: newGamesCompleted,
        badges: updatedBadges,
        skills: {
          ...prev.skills,
          [skillKey]: newSkillValue
        },
        timeSpentHours: Number((prev.timeSpentHours + 0.15).toFixed(2)) // Add 10 mins approx per game session
      };
    });
  };

  // Handle tile interactions for Mix & Match
  const handleTileClick = (tile: string, isAssembled: boolean) => {
    if (feedback !== null) return; // Freeze during review

    if (isAssembled) {
      // Remove from assembly, return to scrambled list
      setAssembledTiles((prev) => prev.filter((t) => t !== tile));
      setScrambledTiles((prev) => [...prev, tile]);
    } else {
      // Add to assembly, remove from scrambled list
      setAssembledTiles((prev) => [...prev, tile]);
      setScrambledTiles((prev) => prev.filter((t) => t !== tile));
    }
  };

  // Contact form handler
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactMessage({ name: "", email: "", msg: "" });
    }, 4000);
  };

  const activePool = sessionQuestions;
  const currentQuestion: any = isPracticeMode
    ? practiceQuestion
    : (activePool && currentQuestionIdx < activePool.length ? activePool[currentQuestionIdx] : null);

  const getOriginalQuestionText = (gameId: string, q: any) => {
    if (!q) return "";
    switch (gameId) {
      case "Word Fixer":
        return `"${q.misspelled}"`;
      case "Sentence Surgeon":
        return `"${q.incorrect}"`;
      case "Word Builder":
        return `"${q.sentence}"`;
      case "Mix & Match":
        return `"${q.scrambled}"`;
      case "Error Hunter":
        return `"${q.sentence}"`;
      case "Word Mispronunciation":
        return `"${q.word}"`;
      case "Word Master":
        return `"${q.word}"`;
      default:
        return "";
    }
  };

  const highlightKeyword = (text: string, keyword: string) => {
    if (!text) return "";
    if (!keyword) return text;
    
    // Clean up punctuation from keyword to match
    const cleanKeyword = keyword.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").trim();
    if (!cleanKeyword) return text;

    try {
      const regex = new RegExp(`\\b(${cleanKeyword})\\b`, "gi");
      const parts = text.split(regex);
      return (
        <>
          {parts.map((part, i) => 
            regex.test(part) ? (
              <span key={i} className="text-[#ffd700] font-bold underline decoration-[#ffd700]/40">
                {part}
              </span>
            ) : (
              part
            )
          )}
        </>
      );
    } catch (e) {
      return text;
    }
  };

  const getEquippedBgStyle = () => {
    const bgMap: Record<string, string> = {
      default: "linear-gradient(135deg, #071426 0%, #0D1D38 100%)",
      deep_space: "linear-gradient(135deg, #0B001A 0%, #1A0B2E 50%, #071426 100%)",
      cyber_city: "linear-gradient(135deg, #051A2E 0%, #0F2D4A 50%, #1A0B2E 100%)",
      ocean_depths: "linear-gradient(135deg, #021B2B 0%, #083344 50%, #051D2D 100%)",
      forest: "linear-gradient(135deg, #022018 0%, #063A2B 50%, #071426 100%)",
      volcanic: "linear-gradient(135deg, #1C0A00 0%, #381400 50%, #071426 100%)",
      arctic: "linear-gradient(135deg, #052238 0%, #0C3C5E 50%, #071426 100%)",
      galactic_cloud: "linear-gradient(135deg, #240029 0%, #470052 50%, #071426 100%)",
      digital_library: "linear-gradient(135deg, #1F1100 0%, #3B2200 50%, #071426 100%)",
      laboratory: "linear-gradient(135deg, #001A1F 0%, #003642 50%, #071426 100%)"
    };
    return playerStats.equippedBackground ? bgMap[playerStats.equippedBackground] : undefined;
  };

  return (
    <div
      style={{ background: getEquippedBgStyle() }}
      className={`min-h-screen font-sans flex flex-col selection:bg-[#ffd700] selection:text-[#0a192f] transition-all duration-700 relative overflow-x-hidden ${currTheme.bgClass} ${currTheme.isLight ? "text-slate-900" : "text-white"}`}
    >
      <SeasonalDecorations currTheme={currTheme} />
      
      {/* HEADER SECTION */}
      <header className="bg-[#0D1D38]/95 backdrop-blur-md border-b border-[#122744] sticky top-0 z-50 px-3 py-3 md:px-8 md:py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
          
          {/* Top Row on Mobile: Logo & Notification Bell */}
          <div className="flex items-center justify-between w-full md:w-auto">
            {/* Logo & App Name - Preserved exactly */}
            <div className="flex items-center gap-2.5 select-none">
              <div className="w-9 h-9 md:w-10 md:h-10 bg-[#FFD400] rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(255,212,0,0.25)] shrink-0">
                <span className="text-[#071426] font-extrabold text-xl md:text-2xl">L</span>
              </div>
              <span className="text-2xl md:text-[32px] font-extrabold tracking-tight uppercase text-[#FFD400] leading-none">
                Learning<span className="text-[#F5F7FA]">Games</span>
              </span>
            </div>

            {/* Mobile Notification Icon */}
            <div className="relative flex items-center justify-center md:hidden p-2 bg-[#122744] rounded-xl border border-[#122744] text-[#8FA4C2]">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FFD400] rounded-full animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FFD400] rounded-full" />
            </div>
          </div>

          {/* Player Mini Stats Pills - Horizontal row on mobile */}
          <div className="flex items-center justify-between md:justify-end gap-2 md:space-x-4 w-full md:w-auto overflow-x-auto no-scrollbar">
            <div
              onClick={() => setActiveTab("world")}
              className="flex items-center gap-1.5 bg-[#071426] hover:bg-[#122744] px-3 py-1.5 rounded-xl border border-[#FFD400]/30 transition-all cursor-pointer shrink-0"
              title="Open Rewards Shop"
            >
              <span className="text-sm">🔥</span>
              <span className="font-bold text-xs text-[#F5F7FA] whitespace-nowrap">{playerStats.streak} Day Streak</span>
            </div>

            <div className="flex items-center gap-2 bg-[#FFD400] text-[#071426] px-3 py-1.5 rounded-xl font-extrabold text-xs shadow-[0_2px_8px_rgba(255,212,0,0.2)] shrink-0">
              <span>Lv.{levelInfo.level}</span>
              <span className="opacity-40">•</span>
              <span>{playerStats.points} XP</span>
            </div>

            <div
              onClick={() => setActiveTab("world")}
              className="flex items-center gap-1.5 bg-[#122744] hover:bg-[#1c375c] px-3 py-1.5 rounded-xl border border-[#FFD400]/40 transition-all cursor-pointer shrink-0"
              title="Open Rewards Shop"
            >
              <span className="text-sm">🪙</span>
              <span className="font-extrabold text-xs text-[#FFD400] font-mono">{playerStats.coins ?? 375}</span>
              <span className="text-xs text-[#FFD400] font-bold">+</span>
            </div>
          </div>
        </div>

        {/* Primary Navigation Tabs (Desktop/Tablet Only) */}
        <div className="max-w-7xl mx-auto mt-4 hidden md:flex items-center justify-start overflow-x-auto gap-2 no-scrollbar border-t border-[#122744] pt-3">
          {[
            { id: "games", label: "Game Arena", icon: Compass },
            { id: "world", label: "Game World", icon: Trophy },
            { id: "achievements", label: "Achievements", icon: Award },
            { id: "settings", label: "Settings", icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected =
              activeTab === tab.id ||
              (activeTab === "dashboard" && tab.id === "world") ||
              (activeTab === "badges" && tab.id === "achievements") ||
              (["about", "faq", "support", "privacy", "contact"].includes(activeTab) && tab.id === "settings") ||
              (tab.id === "games" && activeTab === "active-game");

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== "games") setActiveGameId(null);
                }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs md:text-sm font-extrabold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? "bg-[#FFD400] text-[#071426] shadow-[0_4px_12px_rgba(255,212,0,0.25)]"
                    : "text-[#8FA4C2] hover:text-[#F5F7FA] hover:bg-[#122744]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-4 md:px-6 md:py-8 pb-28 md:pb-12 flex flex-col items-center justify-start">
        
        {/* SHARE TOAST NOTIFICATION */}
        <AnimatePresence>
          {shareToast && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-2xl border-2 shadow-2xl flex items-center gap-3 font-extrabold text-sm ${
                shareToast.success
                  ? "bg-emerald-500/10 border-emerald-400/30 text-white shadow-emerald-500/10"
                  : "bg-red-500/10 border-red-400/30 text-white shadow-red-500/10"
              }`}
            >
              <span className="text-xl">{shareToast.success ? "🏆" : "❌"}</span>
              <span>{shareToast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* STREAK FREEZE ALERT */}
        {streakFreezeAlert && streakFreezeAlert.show && (
          <div className={`w-full p-5 rounded-2xl border-2 mb-6 md:mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden ${
            streakFreezeAlert.type === "frozen" 
              ? "bg-sky-500/10 border-sky-400/30 text-white" 
              : "bg-orange-500/10 border-orange-400/30 text-white"
          }`}>
            <div className="absolute top-[-20%] right-[-10%] text-9xl opacity-5 select-none pointer-events-none">
              {streakFreezeAlert.type === "frozen" ? "❄️" : "🔥"}
            </div>
            <div className="flex items-center gap-3.5 z-10">
              <span className="text-4xl animate-pulse">
                {streakFreezeAlert.type === "frozen" ? "❄️" : "🔥"}
              </span>
              <div>
                <h4 className="font-extrabold text-base font-display">
                  {streakFreezeAlert.type === "frozen" 
                    ? "Streak Freeze Activated! ❄️" 
                    : "Daily Streak Expired! 💔"}
                </h4>
                <p className="text-xs text-slate-300 mt-1">
                  {streakFreezeAlert.type === "frozen" 
                    ? `You missed your practice session yesterday, but your ${streakFreezeAlert.prevStreak}-day streak was protected! 1 Streak Freeze was used.`
                    : `Oh no! You missed your practice session, and your ${streakFreezeAlert.prevStreak}-day streak was reset. Practice today to build it back up!`}
                </p>
              </div>
            </div>
            <button
              onClick={() => setStreakFreezeAlert(null)}
              className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors cursor-pointer shrink-0 z-10"
            >
              Dismiss
            </button>
          </div>
        )}
        
        {/* LEVEL PROGRESS BANNER */}
        {activeTab !== "active-game" && (
          <div className="w-full bg-[#0D1D38] rounded-2xl border border-[#122744] p-4 md:p-6 mb-6 md:mb-8 flex flex-col gap-4 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-[#F5F7FA] flex items-center justify-between sm:justify-start gap-3">
                  <span>Level {levelInfo.level} Progress</span>
                  <span className="text-xs font-mono font-bold text-[#FFD400]">
                    {playerStats.points} / {levelInfo.maxPoints || 601} XP
                  </span>
                </h3>
              </div>
              <span className="text-xs font-bold text-[#FFD400]">
                {levelInfo.nextPointsNeeded > 0
                  ? `${levelInfo.nextPointsNeeded} more pts to Level ${levelInfo.level + 1}`
                  : "MAX LEVEL REACHED 🏆"}
              </span>
            </div>

            {/* Progress bar with percentage */}
            <div className="w-full flex items-center gap-3">
              <div className="flex-1 bg-[#071426] h-3.5 rounded-full overflow-hidden border border-[#122744]">
                <motion.div
                  className="bg-[#FFD400] h-full rounded-full shadow-[0_0_8px_rgba(255,212,0,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${levelInfo.progress}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <span className="text-xs font-extrabold font-mono text-[#F5F7FA] shrink-0">
                {levelInfo.progress}%
              </span>
            </div>

            {/* Streak Starter Bonus Banner */}
            <div className="bg-[#122744]/70 p-3 rounded-xl border border-[#122744] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#FFD400] fill-[#FFD400] shrink-0" />
                <span className="font-bold text-[#F5F7FA]">Streak Starter Bonus</span>
              </div>
              <div className="text-left sm:text-right text-[#FFD400] font-bold text-xs">
                3 days: +50 pts • 7 days: +100 pts
              </div>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* GAMES ARENA TAB */}
          {(activeTab === "games" || (activeTab === "active-game" && !activeGameId)) && (
            <GameArena
              gamesList={gamesList}
              playerStats={playerStats}
              onStartGame={handleStartGame}
            />
          )}

          {/* ACTIVE GAME PLAY SESSION */}
          {activeTab === "active-game" && activeGameId && (
            <motion.div
              key="active-game-session"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-3xl"
            >
              {/* Active Game Header */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => {
                    setActiveTab("games");
                    setActiveGameId(null);
                  }}
                  className="text-xs text-[#8892b0] hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Exit Game
                </button>
                <div className="text-right">
                  <span className="text-xs uppercase tracking-wider text-yellow-400 font-mono font-bold">
                    {activeGameId}
                  </span>
                </div>
              </div>

              {/* GAME PLAY AREA */}
              {!showGameSummary ? (
                <div className={`bg-[#112240] rounded-[2rem] border border-[#1d2d44] p-8 md:p-12 shadow-2xl relative ${shakeActive ? "animate-shake border-red-500" : ""}`}>
                  
                  {/* Shuffle status indicator & manually clickable Reshuffle button */}
                  <div className="absolute top-6 right-6 flex items-center gap-2 z-20">
                    <div className="flex items-center gap-1.5 bg-sky-500/10 border border-sky-400/20 px-2.5 py-1 rounded-full text-[10px] font-bold text-sky-400 font-mono">
                      <span className="inline-block animate-pulse">🌀</span> SHUFFLED
                    </div>
                    <button
                      onClick={() => handleStartGame(activeGameId)}
                      title="Shuffle fresh questions"
                      className="bg-[#1d2d44] hover:bg-[#2b3c5a] text-[#ffd700] hover:text-[#ffea70] p-1.5 rounded-lg border border-[#ffd700]/20 text-[10px] font-bold font-mono transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Reshuffle
                    </button>
                  </div>
                  
                  {/* Word Storm Custom Setup */}
                  {activeGameId === "Word Storm" ? (
                    <div>
                      {/* Topic title */}
                      <div className="text-center space-y-4 mb-6">
                        <span className="bg-orange-500/10 text-orange-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block">Vocabulary Storm</span>
                        <h2 className="text-3xl font-bold text-white">Storm words for:</h2>
                        <div className="py-8 bg-[#0a192f] rounded-2xl border border-dashed border-[#8892b0]/30">
                          <p className="text-5xl font-serif italic text-[#ffd700] tracking-wider">{stormTopic}</p>
                        </div>
                        <p className="text-xs text-[#8892b0] max-w-md mx-auto">
                          Type as many related English words as possible in 1:30. Separate words with spaces or commas.
                        </p>
                      </div>

                      {/* Timer Display */}
                      <div className="flex justify-center mb-6">
                        <div className="bg-[#0a192f] border-2 border-[#1d2d44] px-6 py-3 rounded-2xl flex items-center gap-3 shadow-lg">
                          <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
                          <div className="text-center font-mono">
                            <p className="text-[10px] text-[#8892b0] uppercase tracking-widest font-bold">Time Remaining</p>
                            <p className="text-2xl font-bold text-white">
                              {Math.floor(stormTimer / 60)}:{(stormTimer % 60).toString().padStart(2, "0")}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Input area */}
                      {!stormResults && !stormLoading && (
                        <div>
                          <textarea
                            value={stormWordsTyped}
                            onChange={(e) => setStormWordsTyped(e.target.value)}
                            disabled={!stormActive}
                            placeholder="Type words here... e.g. forest, mountain, river..."
                            className="w-full h-40 bg-[#0a192f] border-2 border-[#1d2d44] focus:border-[#ffd700] rounded-xl p-4 text-white placeholder-[#8892b0]/50 focus:outline-none font-sans text-lg resize-none transition-all"
                          />
                          <div className="flex justify-end mt-4">
                            <button
                              onClick={handleSkippingStormTimer}
                              className="w-full sm:w-auto bg-[#ffd700] text-[#0a192f] font-bold py-4 px-8 rounded-xl text-lg shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
                            >
                              Submit Spelling List
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Loading evaluator */}
                      {stormLoading && (
                        <div className="flex flex-col items-center justify-center py-12">
                          <div className="w-12 h-12 rounded-full border-4 border-[#ffd700]/30 border-t-[#ffd700] animate-spin mb-4" />
                          <p className="text-sm text-[#ffd700] font-semibold">Gemini AI is analyzing your vocabulary storm...</p>
                          <p className="text-xs text-[#8892b0] mt-1">Checking semantics, spelling correctness, and associations.</p>
                        </div>
                      )}

                      {/* Evaluation Results */}
                      {stormResults && !stormLoading && (
                        <div className="space-y-6">
                          <h3 className="font-display font-bold text-xl text-white border-b border-[#1d2d44] pb-3">
                            Storm Analysis Result
                          </h3>

                          {/* Valid Words */}
                          <div>
                            <p className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 mb-2">
                              <CheckCircle className="w-4 h-4" /> Related Words ({stormResults.goodWords?.length || 0})
                            </p>
                            {stormResults.goodWords?.length ? (
                              <div className="flex flex-wrap gap-2">
                                {stormResults.goodWords.map((word, i) => (
                                  <span key={i} className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-lg text-emerald-300 text-sm font-mono">
                                    {word}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <p className="text-xs text-[#8892b0] italic">No valid topic-related words detected.</p>
                            )}
                          </div>

                          {/* Wrong Words */}
                          {stormResults.wrongWords?.length > 0 && (
                            <div>
                              <p className="text-sm font-semibold text-red-400 flex items-center gap-1.5 mb-2">
                                <XCircle className="w-4 h-4" /> Rejected/Unrelated Words ({stormResults.wrongWords?.length})
                              </p>
                              <div className="space-y-2">
                                {stormResults.wrongWords.map((entry, i) => (
                                  <div key={i} className="bg-red-500/5 border border-red-500/10 p-3 rounded-lg flex items-start gap-2">
                                    <span className="font-mono text-red-400 text-sm font-semibold whitespace-nowrap">{entry.word}:</span>
                                    <p className="text-xs text-[#8892b0]">{entry.explanation}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Missed opportunities */}
                          <div>
                            <p className="text-sm font-semibold text-[#ffd700] flex items-center gap-1.5 mb-2">
                              <Sparkles className="w-4 h-4" /> Missed Opportunities (10+ Suggestions)
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {stormResults.missedOpportunities?.map((word, i) => (
                                <span key={i} className="bg-yellow-400/10 border border-yellow-400/20 px-3 py-1 rounded-lg text-yellow-300 text-xs font-mono">
                                  {word}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex justify-end pt-4 border-t border-[#1d2d44] gap-3">
                            <button
                              onClick={() => handleStartGame("Word Storm")}
                              className="px-6 py-3 bg-[#ffd700] text-[#0a192f] font-bold rounded-xl shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] transition-all cursor-pointer"
                            >
                              Play Again
                            </button>
                            <button
                              onClick={() => {
                                setActiveTab("games");
                                setActiveGameId(null);
                              }}
                              className="px-6 py-3 border border-[#1d2d44] text-[#8892b0] hover:text-white hover:bg-[#1d2d44] font-bold rounded-xl transition-all cursor-pointer"
                            >
                              Exit to Arena
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    // 7 Traditional Games Display
                    <div>
                      {/* Question Index Progress Bar */}
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-xs text-[#8892b0] font-mono uppercase tracking-wider">
                          Question {currentQuestionIdx + 1} of {sessionQuestions.length}
                        </span>
                        <span className="text-xs text-yellow-400 font-mono font-bold">
                          Session Points: {sessionScore * (GAME_POINT_REWARDS[activeGameId] || 10)} PTS
                        </span>
                      </div>

                      {/* Actual Question Content */}
                      <div className="min-h-[140px] flex flex-col justify-center">
                        {/* Word Fixer Question */}
                        {activeGameId === "Word Fixer" && (
                          <div className="text-center space-y-4">
                            <span className="bg-red-500/10 text-red-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block">Spelling Correction</span>
                            <h2 className="text-3xl font-bold text-white">Can you fix this word?</h2>
                            <div className="py-8 bg-[#0a192f] rounded-2xl border border-dashed border-[#8892b0]/30">
                              <p className="text-5xl font-serif italic text-red-500 tracking-wider">
                                {currentQuestion?.misspelled}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Sentence Surgeon Question */}
                        {activeGameId === "Sentence Surgeon" && (
                          <div className="text-center space-y-4">
                            <span className="bg-purple-500/10 text-purple-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block">Syntax Surgery</span>
                            <h2 className="text-3xl font-bold text-white">Repair the broken sentence</h2>
                            <div className="py-8 px-6 bg-[#0a192f] rounded-2xl border border-dashed border-[#8892b0]/30">
                              <p className="text-xl font-medium text-red-400 italic">
                                "{currentQuestion?.incorrect}"
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Word Builder Question */}
                        {activeGameId === "Word Builder" && (
                          <div className="text-center space-y-4">
                            <span className="bg-emerald-500/10 text-emerald-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block">Chalkboard Challenge</span>
                            <h2 className="text-3xl font-bold text-white">Fill in the blank</h2>
                            <div className="py-8 px-6 bg-[#0a192f] rounded-2xl border border-dashed border-[#8892b0]/30">
                              <p className="text-xl font-medium text-white leading-relaxed">
                                "{currentQuestion?.sentence}"
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Mix & Match Question */}
                        {activeGameId === "Mix & Match" && (
                          <div className="text-center space-y-4">
                            <span className="bg-amber-500/10 text-amber-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block">Word Order Structure</span>
                            <h2 className="text-3xl font-bold text-white">Reassemble the tiles</h2>
                            <div className="py-4 bg-[#0a192f] rounded-2xl border border-dashed border-[#8892b0]/30 min-h-[80px] flex flex-wrap justify-center items-center gap-2 px-4">
                              {assembledTiles.length === 0 ? (
                                <span className="text-sm text-[#8892b0]/60 italic">Click the scrambled tiles below to arrange your sentence...</span>
                              ) : (
                                assembledTiles.map((tile, i) => (
                                  <button
                                    key={i}
                                    onClick={() => handleTileClick(tile, true)}
                                    className="bg-[#ffd700] text-[#0a192f] px-4 py-2 rounded-xl text-sm font-bold shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] transition-all cursor-pointer"
                                  >
                                    {tile}
                                  </button>
                                ))
                              )}
                            </div>
                          </div>
                        )}

                        {/* Error Hunter Question */}
                        {activeGameId === "Error Hunter" && (
                          <div className="text-center space-y-4">
                            <span className="bg-rose-500/10 text-rose-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block">Error Detection</span>
                            <h2 className="text-3xl font-bold text-white">Find the incorrect word</h2>
                            <div className="py-8 px-6 bg-[#0a192f] rounded-2xl border border-dashed border-[#8892b0]/30 flex flex-wrap justify-center gap-2">
                              {currentQuestion?.sentence
                                ?.split(" ")
                                .map((word: string, i: number) => {
                                  const isSelected = selectedWordIdx === i;
                                  return (
                                    <button
                                      key={i}
                                      onClick={() => {
                                        if (feedback === null) setSelectedWordIdx(i);
                                      }}
                                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                                        isSelected
                                          ? "bg-rose-500 text-white border border-rose-400 shadow-md shadow-rose-500/10"
                                          : "bg-[#112240] hover:bg-[#1d2d44] text-slate-300 border border-[#1d2d44]"
                                      }`}
                                    >
                                      {word}
                                    </button>
                                  );
                                })}
                            </div>
                          </div>
                        )}

                        {/* Word Mispronunciation Question */}
                        {activeGameId === "Word Mispronunciation" && (
                          <div className="text-center space-y-4">
                            <span className="bg-cyan-500/10 text-cyan-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block font-mono">Phonetic Listening</span>
                            <h2 className="text-3xl font-bold text-white font-display">Listen and identify syllables</h2>
                            <div className="py-8 bg-[#0a192f] rounded-2xl border border-dashed border-[#8892b0]/30 flex flex-col items-center justify-center gap-4">
                              <h2 className="font-display font-bold text-4xl tracking-widest text-[#ffd700]">
                                {currentQuestion?.word}
                              </h2>
                              <button
                                onClick={() => speakWord(currentQuestion?.word || "")}
                                className="bg-[#ffd700] hover:bg-[#ffe033] text-[#0a192f] font-bold text-sm px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] transition-all cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4 text-[#0a192f]" /> Play Correct Audio
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Word Master Question */}
                        {activeGameId === "Word Master" && (
                          <div className="text-center space-y-4">
                            <span className="bg-violet-500/10 text-violet-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block font-mono">Advanced Semantics</span>
                            <h2 className="text-3xl font-bold text-white font-display">Identify the meaning</h2>
                            <div className="py-8 px-6 bg-[#0a192f] rounded-2xl border border-dashed border-[#8892b0]/30 space-y-3">
                              <h2 className="font-display font-bold text-3xl text-[#ffd700]">
                                {currentQuestion?.word}
                              </h2>
                              <p className="text-sm text-slate-300 italic leading-relaxed max-w-lg mx-auto">
                                "{currentQuestion?.sentence}"
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Interactive User Input Zone */}
                      {feedback === null && (
                        <div className="mt-4">
                          {/* Text input games: Word Fixer & Sentence Surgeon */}
                          {(activeGameId === "Word Fixer" || activeGameId === "Sentence Surgeon") && (
                            <div className="flex flex-col space-y-4 mt-6">
                              <input
                                type="text"
                                value={userTextInput}
                                onChange={(e) => setUserTextInput(e.target.value)}
                                placeholder={activeGameId === "Word Fixer" ? "Type correct spelling..." : "Type corrected grammar sentence..."}
                                className="w-full bg-[#0a192f] border-2 border-[#1d2d44] focus:border-[#ffd700] rounded-xl py-4 px-6 text-xl text-center outline-none transition-all placeholder:text-[#8892b0]/50 text-white"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && userTextInput.trim() !== "") handleCheckAnswer();
                                }}
                              />
                              
                              <div className="flex space-x-4">
                                <button
                                  onClick={handleCheckAnswer}
                                  disabled={userTextInput.trim() === ""}
                                  className="flex-1 bg-[#ffd700] text-[#0a192f] font-bold py-4 rounded-xl text-xl shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
                                >
                                  Check Answer
                                </button>
                                
                                {activeGameId === "Word Fixer" && (
                                  <button
                                    onClick={() => {
                                      setHintUsed(true);
                                      const correctWord = currentQuestion?.correct || "";
                                      setUserTextInput(correctWord[0]);
                                    }}
                                    disabled={hintUsed}
                                    className="px-8 border border-[#1d2d44] text-[#8892b0] font-bold py-4 rounded-xl hover:bg-[#1d2d44] hover:text-[#ffd700] disabled:opacity-50 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                  >
                                    <span>💡</span>
                                    <span>{hintUsed ? `Starts with ${(currentQuestion?.correct || "")[0]?.toUpperCase()}` : "Hint"}</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Multiple Choice games: Word Builder, Word Mispronunciation & Word Master */}
                          {(activeGameId === "Word Builder" || activeGameId === "Word Mispronunciation" || activeGameId === "Word Master") && (
                            <div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                {currentQuestion?.options?.map((option: string, i: number) => {
                                  const isSelected = selectedOption === option;
                                  return (
                                    <button
                                      key={i}
                                      onClick={() => setSelectedOption(option)}
                                      className={`w-full p-4 rounded-xl text-left font-medium text-sm border transition-all duration-200 cursor-pointer ${
                                        isSelected
                                          ? "bg-[#ffd700]/10 border-[#ffd700] text-[#ffd700] shadow-lg shadow-[#ffd700]/5"
                                          : "bg-[#0a192f] border-[#1d2d44] text-slate-300 hover:bg-[#1d2d44] hover:border-slate-600"
                                      }`}
                                    >
                                      {option}
                                    </button>
                                  );
                                })}
                              </div>

                              {/* Word Master Family Panel */}
                              {activeGameId === "Word Master" && (
                                <div className="mt-5 bg-[#0a192f]/50 border border-[#1d2d44]/60 rounded-xl p-4 text-left">
                                  <p className="text-slate-400 text-xs font-mono font-bold flex items-center gap-1 mb-1">
                                    <BookOpen className="w-3.5 h-3.5 text-[#ffd700]" /> WORD FAMILY PREVIEW
                                  </p>
                                  <p className="text-xs text-slate-300">
                                    {currentQuestion?.wordFamily}
                                  </p>
                                </div>
                              )}

                              <div className="flex justify-end mt-6">
                                <button
                                  onClick={handleCheckAnswer}
                                  disabled={selectedOption === null}
                                  className="w-full bg-[#ffd700] text-[#0a192f] font-bold py-4 rounded-xl text-xl shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
                                >
                                  Check Answer
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Scrambled Word orders: Mix & Match */}
                          {activeGameId === "Mix & Match" && (
                            <div className="mt-6">
                              <div className="flex flex-wrap justify-center gap-2 mb-6">
                                {scrambledTiles.map((tile, i) => (
                                  <button
                                    key={i}
                                    onClick={() => handleTileClick(tile, false)}
                                    className="bg-[#0a192f] border border-[#1d2d44] hover:border-[#ffd700] hover:text-[#ffd700] px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
                                  >
                                    {tile}
                                  </button>
                                ))}
                              </div>

                              <div className="flex justify-end pt-4 border-t border-[#1d2d44]">
                                <button
                                  onClick={handleCheckAnswer}
                                  disabled={assembledTiles.length === 0}
                                  className="w-full bg-[#ffd700] text-[#0a192f] font-bold py-4 rounded-xl text-xl shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
                                >
                                  Check Answer
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Error Hunter Check submission */}
                          {activeGameId === "Error Hunter" && (
                            <div className="flex justify-end mt-6">
                              <button
                                onClick={handleCheckAnswer}
                                disabled={selectedWordIdx === null}
                                className="w-full bg-[#ffd700] text-[#0a192f] font-bold py-4 rounded-xl text-xl shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
                              >
                                Confirm Mistake Word
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Evaluation Feedback and Explanation view */}
                      {feedback && (
                        <div className="mt-8 border-t border-[#1d2d44] pt-6 text-left space-y-6">
                          
                          {/* 1. HEADER SECTION (Compact, side-by-side) */}
                          <div className={`p-5 rounded-2xl border-2 ${
                            feedback.isCorrect 
                              ? "bg-emerald-500/10 border-emerald-500/20" 
                              : "bg-red-500/10 border-red-500/20"
                          } space-y-4`}>
                            <div className="space-y-3">
                              <div className="flex items-start gap-2">
                                <span className="text-2xl mt-0.5">{feedback.isCorrect ? "✅" : "❌"}</span>
                                <div className="space-y-1">
                                  <h3 className={`text-lg font-extrabold font-display leading-tight ${
                                    feedback.isCorrect ? "text-emerald-400" : "text-red-400"
                                  }`}>
                                    {activeGameId === "Word Fixer" || activeGameId === "Sentence Surgeon" ? (
                                      feedback.isCorrect ? (
                                        `Correct! '${getOriginalQuestionText(activeGameId, currentQuestion).replace(/^"|"$/g, "")}' → '${feedback.correctAnswer || currentQuestion?.correct}'`
                                      ) : (
                                        `'${getOriginalQuestionText(activeGameId, currentQuestion).replace(/^"|"$/g, "")}' → '${feedback.correctAnswer || currentQuestion?.correct}' (You typed: ${feedback.userAnswer || "None"})`
                                      )
                                    ) : (
                                      feedback.isCorrect ? "Correct! Excellent Job!" : "Incorrect Answer"
                                    )}
                                  </h3>
                                  <p className="text-xs text-[#8892b0] font-medium">
                                    {feedback.isCorrect ? "Excellent job mastering this concept!" : "Don't worry, mistakes help us learn!"}
                                  </p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="space-y-1 bg-[#0a192f]/40 p-4 rounded-xl border border-[#1d2d44]/30">
                              <span className="text-[10px] font-bold text-[#8892b0] uppercase tracking-widest font-mono block">
                                {activeGameId === "Word Fixer" ? "Question was (Wrong spelling):" : activeGameId === "Sentence Surgeon" ? "Question was (Incorrect sentence):" : "Question was:"}
                              </span>
                              <p className="text-base font-semibold text-white leading-relaxed">
                                {getOriginalQuestionText(activeGameId, currentQuestion)}
                              </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1 bg-[#0a192f]/60 p-4 rounded-xl border border-[#1d2d44]/50">
                                <span className="text-[10px] font-bold text-[#8892b0] uppercase tracking-widest font-mono block">
                                  {activeGameId === "Word Builder" || activeGameId === "Word Mispronunciation" || activeGameId === "Word Master" ? "You selected:" : "You typed:"}
                                </span>
                                <p className={`text-base font-extrabold font-mono break-all ${feedback.isCorrect ? "text-[#4ade80]" : "text-[#f87171]"}`}>
                                  "{feedback.userAnswer || userTextInput || "None"}" {feedback.isCorrect ? "✅" : "❌"}
                                </p>
                              </div>
                              <div className="space-y-1 bg-[#0a192f]/60 p-4 rounded-xl border border-[#1d2d44]/50">
                                <span className="text-[10px] font-bold text-[#8892b0] uppercase tracking-widest font-mono block">Correct answer:</span>
                                <p className="text-base font-extrabold font-mono text-[#4ade80] break-all">
                                  "{feedback.correctAnswer || currentQuestion?.correct || ""}" ✅
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* 2. RULE SECTION (Card with gold accent border) */}
                          <div className="bg-[#112240] rounded-2xl border-l-4 border-l-[#ffd700] border-y border-r border-[#1d2d44] p-5 space-y-2 relative overflow-hidden shadow-md">
                            <div className="flex items-center gap-2 text-[#ffd700]">
                              <BookMarked className="w-4 h-4" />
                              <h4 className="font-display font-extrabold text-xs uppercase tracking-wider">Grammar & Spelling Rule</h4>
                            </div>
                            <p className="text-sm text-slate-200 leading-relaxed font-medium">
                              {feedback.rule}
                            </p>
                          </div>

                          {/* 3. MEMORY TRICK (Card) */}
                          {feedback.memoryTrick && (
                            <div className="bg-[#112240] rounded-2xl border border-[#1d2d44] p-5 space-y-2 shadow-md">
                              <div className="flex items-center gap-2 text-yellow-400">
                                <Sparkles className="w-4 h-4 text-yellow-400" />
                                <h4 className="font-display font-extrabold text-xs uppercase tracking-wider">Memory Trick</h4>
                              </div>
                              <p className="text-sm text-slate-300 italic font-medium">
                                💡 Think: "{feedback.memoryTrick.replace(/^"|"$/g, '')}"
                              </p>
                            </div>
                          )}

                          {/* 4. EXAMPLE SECTION (Card) */}
                          {feedback.example && (
                            <div className="bg-[#112240] rounded-2xl border border-[#1d2d44] p-5 space-y-2 shadow-md">
                              <div className="flex items-center gap-2 text-[#4ade80]">
                                <CheckCircle className="w-4 h-4 text-[#4ade80]" />
                                <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#4ade80]">Exemplary Pattern</h4>
                              </div>
                              <p className="text-sm text-slate-200 leading-relaxed font-mono">
                                {highlightKeyword(feedback.example, feedback.correctAnswer || currentQuestion?.correct)}
                              </p>
                            </div>
                          )}

                          {/* 5. ENCOURAGEMENT (Small text) */}
                          {feedback.encouragement && (
                            <div className="text-center pt-2 pb-1">
                              <p className="text-xs font-mono text-[#8892b0] font-bold tracking-wider uppercase">
                                💪 {feedback.encouragement}
                              </p>
                            </div>
                          )}

                          {/* 6. ACTION BUTTONS (Big, clear, 48px+) */}
                          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[#1d2d44]/50">
                            {!feedback.isCorrect && (
                              <button
                                onClick={handleTryAgainWithPractice}
                                disabled={isGeneratingPractice}
                                className="flex-1 h-14 bg-[#112240] hover:bg-[#1d2d44] border-2 border-[#ffd700] text-[#ffd700] font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_0_0_rgba(255,215,0,0.15)] hover:translate-y-[1px] hover:shadow-[0_3px_0_0_rgba(255,215,0,0.15)] active:translate-y-[3px] active:shadow-none text-base"
                                style={{ minHeight: "48px" }}
                              >
                                <RotateCcw className="w-5 h-5 shrink-0" />
                                <span>{isGeneratingPractice ? "Generating practice..." : "🔄 Try Again"}</span>
                              </button>
                            )}
                            <button
                              onClick={shareResults}
                              className="flex-1 h-14 bg-amber-500 hover:bg-amber-400 text-[#0a192f] font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_0_0_#b8860b] hover:translate-y-[1px] hover:shadow-[0_3px_0_0_#b8860b] active:translate-y-[3px] active:shadow-none text-base"
                              style={{ minHeight: "48px" }}
                            >
                              <Share2 className="w-5 h-5 text-[#0a192f]" />
                              <span>Share Results</span>
                            </button>
                            <button
                              onClick={handleNextQuestion}
                              className="flex-1 h-14 bg-[#ffd700] hover:bg-[#ffe033] text-[#0a192f] font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_0_0_#b8860b] hover:translate-y-[1px] hover:shadow-[0_3px_0_0_#b8860b] active:translate-y-[3px] active:shadow-none text-base"
                              style={{ minHeight: "48px" }}
                            >
                              <span>➡️ Next Question</span>
                              <ChevronRight className="w-5 h-5 text-[#0a192f]" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                // GAME SESSION SUMMARY REPORTCARD
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#112240] rounded-[2rem] border border-[#1d2d44] p-8 md:p-12 text-center shadow-2xl"
                >
                  <div className="w-16 h-16 rounded-full bg-[#ffd700]/10 text-[#ffd700] flex items-center justify-center mx-auto mb-4 border border-[#ffd700]/30">
                    <Trophy className="w-8 h-8 text-[#ffd700]" />
                  </div>

                  <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-2">
                    Game Complete Summary!
                  </h2>
                  <p className="text-sm text-[#8892b0] mb-6">
                    Sensational! You completed the entire active vocabulary track in <span className="text-white font-semibold">{activeGameId}</span>.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-[#0a192f] p-4 rounded-xl border border-[#1d2d44]">
                      <p className="text-[#8892b0] text-xs font-mono uppercase tracking-widest">Score</p>
                      <p className="text-3xl font-bold text-[#ffd700] mt-1 font-mono">
                        {gameSummaryData?.score} / {getQuestionsPool(activeGameId || "").length}
                      </p>
                    </div>
                    <div className="bg-[#0a192f] p-4 rounded-xl border border-[#1d2d44]">
                      <p className="text-[#8892b0] text-xs font-mono uppercase tracking-widest">Accuracy</p>
                      <p className="text-3xl font-bold text-emerald-400 mt-1 font-mono">
                        {gameSummaryData?.accuracy}%
                      </p>
                    </div>
                  </div>

                  {/* Diagnostic metrics */}
                  <div className="bg-[#0a192f] border border-[#1d2d44] rounded-xl p-5 text-left mb-6 space-y-4">
                    <div className="flex items-start gap-2.5">
                      <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-mono">Strength</span>
                      <p className="text-xs text-slate-200 mt-1">
                        High competence found in <span className="text-emerald-300 font-semibold">{gameSummaryData?.strengths}</span>. Keep up this consistency!
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5 border-t border-[#1d2d44]/60 pt-3">
                      <span className="text-xs bg-[#ffd700]/10 text-[#ffd700] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-mono">Recommendation</span>
                      <p className="text-xs text-slate-200 mt-1">
                        {gameSummaryData?.tip} Practice <span className="text-yellow-300 font-semibold">{gameSummaryData?.nextRecommended}</span> next.
                      </p>
                    </div>
                  </div>

                   {/* Recommendation action buttons */}
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      onClick={shareResults}
                      className="px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0a192f] font-bold text-sm shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Share2 className="w-4 h-4 text-[#0a192f]" /> Share Results
                    </button>
                    <button
                      onClick={() => handleStartGame(gameSummaryData?.nextRecommended || "Sentence Surgeon")}
                      className="px-6 py-4 rounded-xl bg-[#ffd700] text-[#0a192f] font-bold text-sm shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      Play Recommended ({gameSummaryData?.nextRecommended}) <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("games");
                        setActiveGameId(null);
                      }}
                      className="px-6 py-4 border border-[#1d2d44] text-[#8892b0] hover:text-white hover:bg-[#1d2d44] font-bold rounded-xl text-sm transition-colors cursor-pointer"
                    >
                      Back to Arena
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* GAME WORLD TAB */}
          {(activeTab === "world" || activeTab === "dashboard") && (
            <GameWorld
              playerStats={playerStats}
              levelInfo={levelInfo}
              onUpdateStats={setPlayerStats}
            />
          )}

          {/* ACHIEVEMENTS TAB */}
          {(activeTab === "achievements" || activeTab === "badges") && (
            <AchievementsView
              playerStats={playerStats}
              badgesList={badgesList}
            />
          )}

          {/* SETTINGS & INFORMATION TAB */}
          {(activeTab === "settings" || ["about", "faq", "support", "privacy", "contact"].includes(activeTab)) && (
            <SettingsView
              settings={settings}
              setSettings={setSettings}
              activeSubTab={["about", "faq", "support", "privacy", "contact"].includes(activeTab) ? activeTab : settingsSubTab}
              setActiveSubTab={(sub) => {
                setSettingsSubTab(sub);
                setActiveTab("settings");
              }}
              onResetData={handleResetData}
            />
          )}
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#122744] bg-[#0D1D38]/50 py-6 px-4 text-center mt-12 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          {/* Quick links targeting Settings sub-tabs */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => {
                setActiveTab("settings");
                setSettingsSubTab("about");
              }}
              className="hover:text-[#FFD400] transition-colors text-[#8FA4C2] font-medium cursor-pointer"
            >
              About
            </button>
            <span className="text-[#122744]">•</span>
            <button
              onClick={() => {
                setActiveTab("settings");
                setSettingsSubTab("privacy");
              }}
              className="hover:text-[#FFD400] transition-colors text-[#8FA4C2] font-medium cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-[#122744]">•</span>
            <button
              onClick={() => {
                setActiveTab("settings");
                setSettingsSubTab("support");
              }}
              className="hover:text-[#FFD400] transition-colors text-[#8FA4C2] font-medium cursor-pointer"
            >
              Contact Support
            </button>
          </div>

          <div className="font-mono text-[#8FA4C2]">
            © 2026 Abdushukur • Designed with pride in React & Gemini AI
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM FIXED NAVIGATION BAR */}
      {activeTab !== "active-game" && (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#0D1D38]/95 backdrop-blur-md border-t border-[#122744] z-50 grid grid-cols-4 items-center md:hidden shadow-[0_-8px_24px_rgba(0,0,0,0.5)]">
          {[
            { id: "games", label: "GAME", icon: Compass },
            { id: "world", label: "GAME WORLD", icon: Trophy },
            { id: "achievements", label: "ACHIEVEMENTS", icon: Award },
            { id: "settings", label: "SETTINGS", icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected =
              activeTab === tab.id ||
              (activeTab === "dashboard" && tab.id === "world") ||
              (activeTab === "badges" && tab.id === "achievements") ||
              (["about", "faq", "support", "privacy", "contact"].includes(activeTab) && tab.id === "settings") ||
              (tab.id === "games" && activeTab === "active-game");

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== "games") setActiveGameId(null);
                }}
                className={`flex flex-col items-center justify-center h-full w-full py-1 rounded-none transition-all duration-300 gap-1 cursor-pointer select-none ${
                  isSelected ? "text-[#FFD400]" : "text-[#8FA4C2] hover:text-[#F5F7FA]"
                }`}
                style={{ minHeight: "48px" }}
              >
                <Icon className={`w-5 h-5 transition-transform ${isSelected ? "text-[#FFD400] scale-110" : "text-[#8FA4C2]"}`} />
                <span className={`text-[10px] font-extrabold uppercase tracking-wider ${isSelected ? "text-[#FFD400]" : "text-[#8FA4C2]"}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
