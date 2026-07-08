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
  Share2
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
  // 'games' | 'dashboard' | 'about' | 'privacy' | 'contact' | 'active-game'
  const [activeTab, setActiveTab] = useState<string>("games");
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  // Player Stats State (persisted in localStorage)
  const [playerStats, setPlayerStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("learning_games_player_stats");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          return {
            ...parsed,
            streakFreezes: parsed.streakFreezes !== undefined ? parsed.streakFreezes : 1
          };
        }
      } catch (e) {
        // Fallback
      }
    }
    // Default stats with realistic starter values so dashboard is instantly beautiful and engaging
    return {
      points: 250,
      streak: 3, // Starter streak for immediate 🔥 pulse styling
      lastPlayedDate: new Date().toISOString().split("T")[0],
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
      streakFreezes: 1
    };
  });

  // Save Stats to localStorage on update
  useEffect(() => {
    localStorage.setItem("learning_games_player_stats", JSON.stringify(playerStats));
  }, [playerStats]);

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
    const { timeTheming, seasonalTheming, decorativeElements, darkMode } = settings;
    
    // Default standard dark theme (Night / default)
    const defaultDarkTheme = {
      isLight: false,
      mode: "dark",
      time: "night",
      season: "summer", // default season if none
      bgClass: "bg-[#0a192f]",
      bgHex: "#0a192f",
      cardClass: "bg-[#112240]",
      cardHex: "#112240",
      borderClass: "border-[#1d2d44]",
      borderHex: "#1d2d44",
      primaryTextClass: "text-white",
      primaryTextHex: "#ffffff",
      secondaryTextClass: "text-[#8892b0]",
      secondaryTextHex: "#8892b0",
      accentClass: "text-[#ffd700]",
      accentHex: "#ffd700",
      borderColor: "#1d2d44",
      showDecorations: decorativeElements && !darkMode
    };

    if (darkMode) {
      return { ...defaultDarkTheme, showDecorations: false };
    }

    let activeTime = "night";
    let activeSeason = "summer"; // defaults to current month (July = Month 6)

    // Detect current system month & hour
    const now = new Date();
    const month = now.getMonth(); // 0 = Jan, 11 = Dec
    const hour = now.getHours();

    if (month >= 2 && month <= 4) activeSeason = "spring";
    else if (month >= 5 && month <= 7) activeSeason = "summer";
    else if (month >= 8 && month <= 10) activeSeason = "autumn";
    else activeSeason = "winter";

    if (hour >= 6 && hour < 12) activeTime = "morning";
    else if (hour >= 12 && hour < 18) activeTime = "afternoon";
    else activeTime = "night";

    // Build computed theme values
    // Case 1: Both disabled -> standard dark
    if (!timeTheming && !seasonalTheming) {
      return defaultDarkTheme;
    }

    // Case 2: Time-based theming takes priority for base colors if active
    if (timeTheming) {
      if (activeTime === "morning") {
        return {
          isLight: true,
          mode: "light",
          time: "morning",
          season: seasonalTheming ? activeSeason : "summer",
          bgClass: "bg-[#fef3c7]",
          bgHex: "#fef3c7",
          cardClass: "bg-white",
          cardHex: "#ffffff",
          borderClass: "border-amber-200",
          borderHex: "#fde68a",
          primaryTextClass: "text-amber-950",
          primaryTextHex: "#451a03",
          secondaryTextClass: "text-amber-800",
          secondaryTextHex: "#92400e",
          accentClass: "text-amber-600",
          accentHex: "#d97706",
          borderColor: "#fde68a",
          showDecorations: decorativeElements
        };
      } else if (activeTime === "afternoon") {
        return {
          isLight: true,
          mode: "light",
          time: "afternoon",
          season: seasonalTheming ? activeSeason : "summer",
          bgClass: "bg-[#eff6ff]",
          bgHex: "#eff6ff",
          cardClass: "bg-white",
          cardHex: "#ffffff",
          borderClass: "border-blue-200",
          borderHex: "#bfdbfe",
          primaryTextClass: "text-slate-900",
          primaryTextHex: "#0f172a",
          secondaryTextClass: "text-slate-600",
          secondaryTextHex: "#475569",
          accentClass: "text-blue-600",
          accentHex: "#2563eb",
          borderColor: "#bfdbfe",
          showDecorations: decorativeElements
        };
      } else {
        // Night
        return {
          ...defaultDarkTheme,
          season: seasonalTheming ? activeSeason : "summer",
          showDecorations: decorativeElements
        };
      }
    }

    // Case 3: Only Seasonal is enabled (Time is OFF)
    if (seasonalTheming) {
      if (activeSeason === "spring") {
        return {
          isLight: true,
          mode: "light",
          time: "",
          season: "spring",
          bgClass: "bg-[#f0fdf4]",
          bgHex: "#f0fdf4",
          cardClass: "bg-white",
          cardHex: "#ffffff",
          borderClass: "border-emerald-200",
          borderHex: "#bbf7d0",
          primaryTextClass: "text-emerald-950",
          primaryTextHex: "#022c22",
          secondaryTextClass: "text-emerald-800",
          secondaryTextHex: "#065f46",
          accentClass: "text-emerald-600",
          accentHex: "#16a34a",
          borderColor: "#bbf7d0",
          showDecorations: decorativeElements
        };
      } else if (activeSeason === "summer") {
        return {
          isLight: true,
          mode: "light",
          time: "",
          season: "summer",
          bgClass: "bg-[#fef3c7]",
          bgHex: "#fef3c7",
          cardClass: "bg-white",
          cardHex: "#ffffff",
          borderClass: "border-amber-200",
          borderHex: "#fde68a",
          primaryTextClass: "text-amber-950",
          primaryTextHex: "#451a03",
          secondaryTextClass: "text-amber-800",
          secondaryTextHex: "#92400e",
          accentClass: "text-amber-600",
          accentHex: "#d97706",
          borderColor: "#fde68a",
          showDecorations: decorativeElements
        };
      } else if (activeSeason === "autumn") {
        return {
          isLight: true,
          mode: "light",
          time: "",
          season: "autumn",
          bgClass: "bg-[#fffbeb]",
          bgHex: "#fffbeb",
          cardClass: "bg-white",
          cardHex: "#ffffff",
          borderClass: "border-orange-200",
          borderHex: "#ffedd5",
          primaryTextClass: "text-orange-950",
          primaryTextHex: "#431407",
          secondaryTextClass: "text-orange-800",
          secondaryTextHex: "#9a3412",
          accentClass: "text-orange-600",
          accentHex: "#ea580c",
          borderColor: "#ffedd5",
          showDecorations: decorativeElements
        };
      } else {
        // winter
        return {
          isLight: true,
          mode: "light",
          time: "",
          season: "winter",
          bgClass: "bg-[#f0f9ff]",
          bgHex: "#f0f9ff",
          cardClass: "bg-white",
          cardHex: "#ffffff",
          borderClass: "border-sky-200",
          borderHex: "#bae6fd",
          primaryTextClass: "text-sky-950",
          primaryTextHex: "#082f49",
          secondaryTextClass: "text-sky-800",
          secondaryTextHex: "#0369a1",
          accentClass: "text-sky-600",
          accentHex: "#0284c7",
          borderColor: "#bae6fd",
          showDecorations: decorativeElements
        };
      }
    }

    return defaultDarkTheme;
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

  // Retrieve a completely randomized set of 10 questions, avoiding repeating previous ones
  const getFreshQuestions = (gameId: string): any[] => {
    const fullPool = getQuestionsPool(gameId);
    if (fullPool.length === 0) return [];

    const getQId = (q: any) => q.correct || q.sentence || q.word || "";

    // Retrieve already used questions for this game
    const usedIds = usedQuestionsMap[gameId] || [];

    // Filter to find unused ones
    let available = fullPool.filter((q) => !usedIds.includes(getQId(q)));

    // If available questions are fewer than 10, reset used questions for this game
    if (available.length < 10) {
      available = fullPool;
      setUsedQuestionsMap((prev) => ({
        ...prev,
        [gameId]: []
      }));
    }

    // Shuffle the available pool
    const shuffled = shuffleArray(available);

    // Select 10 questions and shuffle multiple choice options for each question
    const selected = shuffled.slice(0, 10).map((q) => {
      const qAny = q as any;
      if (qAny.options && Array.isArray(qAny.options)) {
        return {
          ...qAny,
          options: shuffleArray(qAny.options)
        };
      }
      return q;
    });

    // Track the newly selected questions
    const selectedIds = selected.map(getQId);
    setUsedQuestionsMap((prev) => ({
      ...prev,
      [gameId]: [...(prev[gameId] || []), ...selectedIds]
    }));

    return selected;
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

      return {
        ...prev,
        points: newPoints + streakBonus,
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

  return (
    <div className={`min-h-screen font-sans flex flex-col selection:bg-[#ffd700] selection:text-[#0a192f] transition-all duration-700 relative overflow-x-hidden ${currTheme.bgClass} ${currTheme.isLight ? "text-slate-900" : "text-white"}`}>
      <SeasonalDecorations currTheme={currTheme} />
      
      {/* HEADER SECTION */}
      <header className={`border-b shadow-lg sticky top-0 z-50 px-4 py-4 lg:px-8 transition-all duration-700 ${currTheme.isLight ? "bg-white/85 backdrop-blur-md border-slate-200" : "bg-[#0a192f]/90 backdrop-blur-md border-[#1d2d44]"}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo & App Name (32-40px bold gold) */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#ffd700] rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(255,215,0,0.25)] shrink-0">
              <span className="text-[#0a192f] font-extrabold text-2xl">L</span>
            </div>
            <span className="text-[32px] font-extrabold tracking-tight uppercase text-[#ffd700] leading-none">
              Learning<span className="text-white">Games</span>
            </span>
          </div>

          {/* Player Mini Stats */}
          <div className="flex items-center space-x-4 md:space-x-8">
            <div className="flex items-center space-x-2">
              <span className="text-orange-500 text-xl animate-pulse">🔥</span>
              <span className={`font-semibold transition-colors duration-300 text-sm ${currTheme.isLight ? "text-slate-600" : "text-[#8892b0]"}`}><span className={currTheme.isLight ? "text-slate-900 font-bold" : "text-white"}>{playerStats.streak}</span> Day Streak</span>
            </div>
            <div className={`flex items-center space-x-2 border-l pl-4 md:pl-8 transition-colors duration-300 ${currTheme.isLight ? "border-slate-200" : "border-[#1d2d44]"}`}>
              <div className="text-right">
                <p className={`text-[10px] uppercase tracking-widest leading-none font-bold transition-colors duration-300 ${currTheme.isLight ? "text-slate-500" : "text-[#8892b0]"}`}>Level {levelInfo.level}</p>
                <p className="text-sm font-bold text-[#ffd700]">{levelInfo.title}</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-[#ffd700] p-0.5 shadow-[0_0_8px_rgba(255,215,0,0.15)]">
                <div className={`w-full h-full rounded-full flex items-center justify-center transition-colors duration-300 ${currTheme.isLight ? "bg-slate-100" : "bg-[#112240]"}`}>
                  <span className="text-xs font-bold text-[#ffd700]">{playerStats.points}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Desktop/Tablet Only) */}
        <div className={`max-w-7xl mx-auto mt-4 hidden md:flex items-center justify-start overflow-x-auto gap-2 no-scrollbar border-t pt-3 transition-colors duration-300 ${currTheme.isLight ? "border-slate-200" : "border-[#1d2d44]"}`}>
          {[
            { id: "games", label: "Games Arena", icon: Compass },
            { id: "dashboard", label: "Progress Dashboard", icon: BarChart2 },
            { id: "badges", label: "Badges Cabinet", icon: Award },
            { id: "settings", label: "Settings", icon: Settings },
            { id: "about", label: "About", icon: Info },
            { id: "privacy", label: "Privacy Policy", icon: BookMarked },
            { id: "contact", label: "Contact", icon: Mail }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id || (tab.id === "games" && activeTab === "active-game");
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== "games") setActiveGameId(null);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs md:text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? "bg-[#ffd700] text-[#0a192f] font-bold shadow-[0_4px_0_0_#b8860b]"
                    : currTheme.isLight
                      ? "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      : "text-[#8892b0] hover:text-white hover:bg-[#112240]"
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
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col items-center justify-start">
        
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
          <div className="w-full bg-[#112240] rounded-xl border border-[#1d2d44] p-4 mb-6 md:mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#8892b0] font-mono">
                  Level {levelInfo.level} Progress ({playerStats.points} pts)
                </span>
                <span className="text-xs font-bold text-[#ffd700]">
                  {levelInfo.nextPointsNeeded > 0 ? `${levelInfo.nextPointsNeeded} more pts to Level ${levelInfo.level + 1}` : "MAX LEVEL REACHED 🏆"}
                </span>
              </div>
              <div className="w-full bg-[#0a192f] h-3 rounded-full overflow-hidden border border-[#1d2d44]">
                <motion.div
                  className="bg-[#ffd700] h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${levelInfo.progress}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
            <div className="text-left md:text-right bg-[#0a192f]/40 px-3 py-2 rounded-lg border border-[#1d2d44]/30">
              <p className="text-[10px] text-[#8892b0] font-mono">Streak Starter Bonus</p>
              <p className="text-xs text-orange-500 font-semibold flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-orange-500" />
                3 days: +50 pts • 7 days: +100 pts
              </p>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* GAMES ARENA TAB */}
          {activeTab === "games" && (
            <motion.div
              key="games-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full"
            >
              <div className="mb-8">
                <h2 className="font-display font-extrabold text-[28px] tracking-tight text-white mb-2">
                  Interactive Learning Games
                </h2>
                <p className="text-base text-[#8892b0]">
                  Select from 8 mini-games below to hone spelling, correct grammars, or test pronunciation. Complete games to unlock rewards!
                </p>
              </div>

              {/* Games Grid - Responsive Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gamesList.map((game) => {
                  const isPerfect = playerStats.skills[game.skillsKey] >= 90;
                  const proficiency = playerStats.skills[game.skillsKey] || 0;

                  // Difficulty badge rendering
                  const getDifficultyBadge = (difficulty: string) => {
                    switch (difficulty) {
                      case "Easy":
                        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#4ade80]/15 text-[#4ade80] border border-[#4ade80]/30">Easy 🟢</span>;
                      case "Medium":
                        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#fbbf24]/15 text-[#fbbf24] border border-[#fbbf24]/30">Medium 🟡</span>;
                      case "Hard":
                        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#f87171]/15 text-[#f87171] border border-[#f87171]/30">Hard 🔴</span>;
                      case "Advanced":
                        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#a78bfa]/15 text-[#a78bfa] border border-[#a78bfa]/30">Advanced 🟣</span>;
                      default:
                        return null;
                    }
                  };

                  return (
                    <div
                      key={game.id}
                      className="group bg-[#112240] rounded-xl border border-[#1d2d44] p-6 flex flex-col justify-between shadow-[0_4px_6px_rgba(0,0,0,0.2)] hover:scale-[1.02] hover:border-[#ffd700] hover:shadow-[0_8px_24px_rgba(255,215,0,0.05)] transition-all duration-300 relative overflow-hidden"
                    >
                      <div>
                        {/* Title & Points row */}
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2.5">
                            <span className="text-2xl shrink-0 select-none">{game.iconEmoji}</span>
                            <h3 className="font-display font-bold text-xl text-white group-hover:text-[#ffd700] transition-colors duration-300">
                              {game.title}
                            </h3>
                          </div>
                          <span className="text-sm font-bold text-[#ffd700] whitespace-nowrap bg-[#ffd700]/10 px-2.5 py-1 rounded-lg border border-[#ffd700]/20 flex items-center gap-1">
                            ⭐ {game.pointsText}
                          </span>
                        </div>

                        {/* Difficulty rating row */}
                        <div className="mb-4 flex items-center justify-between">
                          {getDifficultyBadge(game.difficulty)}
                          {isPerfect && (
                            <span className="text-[10px] bg-[#ffd700]/15 text-[#ffd700] font-bold px-2.5 py-1 rounded-full border border-[#ffd700]/30 flex items-center gap-0.5 animate-pulse">
                              🏆 Perfect
                            </span>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-[15px] text-[#8892b0] mb-5 leading-relaxed min-h-[44px]">
                          {game.description}
                        </p>

                        {/* Progress Bar (Visual) */}
                        <div className="mb-6">
                          <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
                            <span className="text-[#8892b0]">{game.category} Accuracy</span>
                            <span className="text-white font-bold">{proficiency}%</span>
                          </div>
                          <div className="w-full bg-[#0a192f] h-2.5 rounded-full overflow-hidden border border-[#1d2d44]">
                            <div
                              className="h-full bg-[#ffd700] rounded-full transition-all duration-500"
                              style={{ width: `${proficiency}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Big, highly touchable gold button (min 48px / h-12) */}
                      <button
                        onClick={() => handleStartGame(game.id)}
                        className="w-full h-12 bg-[#ffd700] text-[#0a192f] font-bold rounded-lg shadow-[0_4px_0_0_#b8860b] hover:scale-105 hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:scale-95 active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-1.5 cursor-pointer text-base"
                      >
                        ▶ Play Now
                      </button>

                      {/* Ambient Glow */}
                      <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-yellow-400/5 rounded-full blur-2xl group-hover:bg-yellow-400/10 transition-colors duration-300 pointer-events-none" />
                    </div>
                  );
                })}
              </div>
            </motion.div>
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

          {/* PROGRESS DASHBOARD TAB */}
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full space-y-8"
            >
              {/* PRIMARY VISUAL DASHBOARD PANEL */}
              <div className="bg-[#112240] p-6 md:p-8 rounded-[2rem] border border-[#1d2d44] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffd700]/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  {/* Left: Level Details & Progress */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">🏆</span>
                      <div>
                        <h3 className="text-2xl font-extrabold text-white font-display">
                          Level {levelInfo.level} - "{levelInfo.title}"
                        </h3>
                        <p className="text-xs text-[#8892b0] uppercase tracking-wider font-mono">
                          Linguistic Rank Status
                        </p>
                      </div>
                    </div>

                    {/* Progress bar matching mockup */}
                    <div className="space-y-1.5">
                      <div className="w-full bg-[#0a192f] h-4 rounded-full overflow-hidden border border-[#1d2d44]">
                        <div
                          className="bg-[#ffd700] h-full rounded-full transition-all duration-1000"
                          style={{ width: `${levelInfo.progress}%` }}
                        />
                      </div>
                      <div className="flex justify-between items-center text-sm font-mono text-white font-bold">
                        <span>{levelInfo.progress}% Completed</span>
                        <span className="text-[#ffd700]">
                          {playerStats.points} / {levelInfo.maxPoints} pts
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Streak status & Streak Freeze */}
                  <div className="flex flex-col sm:flex-row md:flex-col gap-4">
                    <div className="bg-[#0a192f] p-5 rounded-2xl border border-[#1d2d44] text-center shrink-0 flex flex-col items-center justify-center min-w-[220px]">
                      <span className="text-4xl animate-bounce mb-1">🔥</span>
                      <h4 className="text-lg font-bold text-white font-display">
                        {playerStats.streak}-Day Streak!
                      </h4>
                      <p className="text-xs text-orange-400 font-semibold mt-1 font-mono">
                        +50 streak bonus pts active
                      </p>
                    </div>

                    <div className="bg-[#0a192f] p-5 rounded-2xl border border-[#1d2d44] text-center shrink-0 flex flex-col items-center justify-center min-w-[220px] relative overflow-hidden">
                      <div className="absolute top-[-20%] right-[-10%] text-6xl opacity-10 select-none pointer-events-none text-sky-400">❄️</div>
                      <span className="text-4xl mb-1">❄️</span>
                      <h4 className="text-base font-bold text-white font-display">
                        Streak Freeze
                      </h4>
                      <p className="text-xs text-sky-400 font-extrabold mt-1 font-mono">
                        Available Freezes: {playerStats.streakFreezes || 0}
                      </p>
                      
                      {purchaseFeedback ? (
                        <p className={`text-[10px] mt-3 font-bold px-2.5 py-1.5 rounded-lg w-full text-center ${
                          purchaseFeedback.includes("Successfully") ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                        }`}>
                          {purchaseFeedback}
                        </p>
                      ) : (
                        <button
                          onClick={handleBuyStreakFreeze}
                          className="mt-3 w-full py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer shadow-[0_3px_0_0_#0284c7] hover:translate-y-[1px] hover:shadow-[0_2px_0_0_#0284c7] active:translate-y-[3px] active:shadow-none"
                        >
                          Buy 1 ❄️ (200 pts)
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Overview Counters */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Points Earned", val: `${playerStats.points} pts`, desc: "Total XP across all tracks", icon: Trophy, color: "text-[#ffd700]" },
                  { label: "Learning Streak", val: `${playerStats.streak} Days`, desc: "Daily streak active", icon: Flame, color: "text-orange-500" },
                  { label: "Games Completed", val: playerStats.totalGamesCompleted, desc: "Successfully completed quizzes", icon: Compass, color: "text-blue-400" },
                  { label: "Time Dedicated", val: `${playerStats.timeSpentHours} Hours`, desc: "Total practice duration", icon: Clock, color: "text-emerald-400" }
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="bg-[#112240] p-5 rounded-2xl border border-[#1d2d44] flex items-start gap-4">
                      <div className="p-2.5 bg-[#0a192f] rounded-xl border border-[#1d2d44] shrink-0">
                        <Icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-[#8892b0] text-[10px] font-mono uppercase tracking-wider">{stat.label}</p>
                        <p className="text-lg font-bold text-white mt-0.5 font-display">{stat.val}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{stat.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Skills Tracking & Academic Evaluation */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Horizontal progress graphs */}
                <div className="lg:col-span-2 bg-[#112240] p-6 rounded-2xl border border-[#1d2d44]">
                  <h3 className="font-display font-bold text-lg text-white mb-5 flex items-center gap-2">
                    <BarChart2 className="w-5 h-5 text-[#ffd700]" /> 📊 Skill Proficiency
                  </h3>
                  
                  <div className="space-y-4">
                    {[
                      { label: "Spelling Accuracy", val: playerStats.skills.spelling, game: "Word Fixer", color: "bg-[#4ade80]" },
                      { label: "Grammar Accuracy", val: playerStats.skills.grammar, game: "Sentence Surgeon", color: "bg-[#4ade80]" },
                      { label: "Vocabulary Accuracy", val: playerStats.skills.vocabulary, game: "Word Builder", color: "bg-[#4ade80]" },
                      { label: "Word Order Structure", val: playerStats.skills.wordOrder, game: "Mix & Match", color: "bg-[#4ade80]" },
                      { label: "Error Detection Proficiency", val: playerStats.skills.errorDetection, game: "Error Hunter", color: "bg-[#4ade80]" },
                      { label: "Pronunciation & Phonetics", val: playerStats.skills.pronunciation, game: "Word Mispronunciation", color: "bg-[#4ade80]" },
                      { label: "Topic Storm Vocabulary", val: playerStats.skills.topicVocabulary, game: "Word Storm", color: "bg-[#4ade80]" },
                      { label: "Deep Semantic Vocabulary", val: playerStats.skills.deepVocabulary, game: "Word Master", color: "bg-[#4ade80]" }
                    ].map((skill, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-slate-200">{skill.label} <span className="text-[10px] text-[#8892b0] font-normal">({skill.game})</span></span>
                          <span className="text-white font-mono font-bold">{skill.val}%</span>
                        </div>
                        <div className="w-full bg-[#0a192f] h-2.5 rounded-full overflow-hidden border border-[#1d2d44]">
                          <motion.div
                             className={`${skill.color} h-full rounded-full`}
                             initial={{ width: 0 }}
                             animate={{ width: `${skill.val}%` }}
                             transition={{ duration: 1, delay: i * 0.05 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strengths & Weaknesses Advice card */}
                <div className="bg-[#112240] p-6 rounded-2xl border border-[#1d2d44] flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white mb-5">
                      Academic Evaluation
                    </h3>

                    <div className="space-y-5">
                      {/* Strength Card */}
                      <div className="bg-[#0a192f]/50 p-4 rounded-xl border border-[#1d2d44]">
                        <span className="text-[10px] bg-emerald-500/15 text-emerald-400 font-bold px-2.5 py-1 rounded-full font-mono uppercase tracking-wider">
                          Key Strength
                        </span>
                        <h4 className="font-bold text-sm text-white mt-2.5 font-display">
                          {playerStats.skills.spelling >= 80 ? "Visual Spelling & Patterns" : "Collocational Context"}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                          Your visual pattern association makes learning spelling-rules and contextual word usage effortless!
                        </p>
                      </div>

                      {/* Weakness Card */}
                      <div className="bg-[#0a192f]/50 p-4 rounded-xl border border-[#1d2d44]">
                        <span className="text-[10px] bg-rose-500/15 text-rose-400 font-bold px-2.5 py-1 rounded-full font-mono uppercase tracking-wider">
                          Needs practice
                        </span>
                        <h4 className="font-bold text-sm text-white mt-2.5 font-display">
                          {playerStats.skills.grammar < 75 ? "Active Syntax & Subject Verbs" : "Deep Advanced Vocabulary"}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                          Analyzing structural sentence breakdowns or complex meanings requires closer attention. Play Sentence Surgeon!
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#1d2d44] pt-5">
                    <button 
                      onClick={() => {
                        setActiveTab("games");
                        setActiveGameId("Sentence Surgeon");
                      }}
                      className="text-sm text-[#ffd700] font-bold flex items-center gap-1.5 hover:underline cursor-pointer"
                    >
                      Recommended next activity <ArrowRight className="w-4 h-4 text-[#ffd700]" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* BADGES CABINET TAB */}
          {activeTab === "badges" && (
            <motion.div
              key="badges-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full space-y-8"
            >
              <div className="mb-6">
                <h2 className="font-display font-extrabold text-[28px] tracking-tight text-white mb-2">
                  🏅 Achievements & Badges
                </h2>
                <p className="text-base text-[#8892b0]">
                  Track your milestones. Complete mini-games with 80%+ accuracy, sustain your streak, or master vocabulary lists to unlock exclusive badges.
                </p>
              </div>

              {/* 3-Column Grid for Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {badgesList.map((badge) => {
                  const isUnlocked = playerStats.badges.includes(badge.id);
                  
                  // Map badge ID to emoji icon
                  const getBadgeEmoji = (id: string) => {
                    switch (id) {
                      case "first_steps": return "🏅";
                      case "spelling_star": return "⭐";
                      case "grammar_guru": return "🎯";
                      case "vocabulary_victor": return "📚";
                      case "word_order_wizard": return "🧩";
                      case "error_hunter": return "🔍";
                      case "pronunciation_pro": return "🗣️";
                      case "word_master_badge": return "👑";
                      case "word_storm_badge": return "🌪️";
                      case "streak_starter": return "🔥";
                      case "streak_pro": return "⚡";
                      case "streak_legend": return "🏆";
                      case "all_games_badge": return "🏅";
                      default: return "🏅";
                    }
                  };

                  return (
                    <div
                      key={badge.id}
                      className={`p-6 rounded-2xl border text-center flex flex-col items-center justify-between transition-all duration-300 relative group overflow-hidden ${
                        isUnlocked
                          ? "bg-[#112240] border-[#ffd700]/30 text-white shadow-lg hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(255,215,0,0.04)]"
                          : "bg-[#0a192f]/40 border-[#1d2d44] text-slate-500 opacity-40 grayscale"
                      }`}
                      style={{ minHeight: "190px" }}
                    >
                      <div className="mb-4">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 text-3xl border ${
                          isUnlocked
                            ? "bg-[#ffd700]/15 border-[#ffd700]/40 text-[#ffd700]"
                            : "bg-slate-800/40 border-[#1d2d44] text-slate-600"
                        }`}>
                          {getBadgeEmoji(badge.id)}
                        </div>
                        <h4 className={`text-lg font-bold font-display ${isUnlocked ? "text-[#ffd700]" : "text-slate-400"}`}>
                          {badge.title}
                        </h4>
                      </div>
                      <div>
                        <p className="text-sm text-slate-300 leading-relaxed font-sans">
                          {isUnlocked ? badge.description : `Unlock: ${badge.requirement}`}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ABOUT PAGE TAB */}
          {activeTab === "about" && (
            <motion.div
              key="about-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full max-w-3xl text-left bg-[#112240] rounded-[2rem] border border-[#1d2d44] p-8 md:p-12 space-y-6 shadow-2xl"
            >
              <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white border-b border-[#1d2d44] pb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#ffd700]" /> About Learning Games App
              </h2>

              <div className="space-y-4 text-[#8892b0] leading-relaxed text-sm">
                <div>
                  <h3 className="text-white font-semibold font-display mb-1 text-base">What is this?</h3>
                  <p>
                    Learning Games App is an offline-first, highly educational ecosystem centering on 8 bespoke English mini-games. This playground was designed to challenge spelling accuracy, identify and operate on grammar faults, expand structural vocabulary, and fine-tune syllable breakdowns.
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-semibold font-display mb-1 text-base">Why was it built?</h3>
                  <p>
                    Traditional grammar reviews are dry and uninspiring. By combining gamification rules (experience milestones, diagnostic badges, learning streaks) with Gemini AI's dynamic explanation system, users receive constructive, fun reasoning instantly after making spelling or syntax errors.
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-semibold font-display mb-1 text-base">Who built it?</h3>
                  <p>
                    Created by <span className="text-[#ffd700] font-bold font-mono">Abdushukur</span> — an innovative developer and educator who believes in breaking geographical and mechanical barriers to high-quality learning, making English mastery accessible to everyone.
                  </p>
                </div>

                <div className="bg-[#0a192f] rounded-2xl p-6 border border-[#1d2d44] grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-[#ffd700] block mb-1 uppercase tracking-widest">Architecture</span>
                    React 19 • Express • Node.js
                  </div>
                  <div>
                    <span className="text-[#ffd700] block mb-1 uppercase tracking-widest">AI Engine</span>
                    Gemini 3.5 Flash (via SDK)
                  </div>
                  <div>
                    <span className="text-[#ffd700] block mb-1 uppercase tracking-widest">Release Version</span>
                    v1.0 (July 2026)
                  </div>
                  <div>
                    <span className="text-[#ffd700] block mb-1 uppercase tracking-widest">Developer</span>
                    © 2026 Abdushukur
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* PRIVACY POLICY TAB */}
          {activeTab === "privacy" && (
            <motion.div
              key="privacy-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full max-w-3xl text-left bg-[#112240] rounded-[2rem] border border-[#1d2d44] p-8 md:p-12 space-y-6 shadow-2xl"
            >
              <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white border-b border-[#1d2d44] pb-4">
                Privacy Policy
              </h2>

              <div className="space-y-4 text-[#8892b0] leading-relaxed text-sm">
                <div>
                  <h3 className="text-white font-semibold font-display mb-1 text-base">What Data We Process</h3>
                  <p>
                    We value security above all. We do NOT collect, harvest, or sell personal identifiers or metadata. Game session progress, high scores, earned badges, and custom streak tallies are stored strictly inside your local web browser's storage cache (localStorage) and never leave your machine.
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-semibold font-display mb-1 text-base">How We Use Your Data</h3>
                  <p>
                    To generate the grammar explanations, spelling tips, and Word Storm grading, spelling inputs or sentential rewrites are transmitted securely to our server which proxies them to Gemini AI. The AI reviews context structure to generate feedback but does not permanently save, memorize, or distribute your queries.
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-semibold font-display mb-1 text-base">Your Data Rights</h3>
                  <p>
                    Because we do not store personal profiles, there are no databases containing your details. You can erase all stats, high-scores, and badges instantly by clearing your browser cache.
                  </p>
                </div>

                <div className="border-t border-[#1d2d44] pt-4 mt-4 text-xs font-mono text-slate-400">
                  <p>Contact Officer: <span className="text-[#ffd700]">abdushukur@email.com</span></p>
                  <p className="mt-1">Last Updated: July 2026</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* CONTACT PAGE TAB */}
          {activeTab === "contact" && (
            <motion.div
              key="contact-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full max-w-3xl text-left bg-[#112240] rounded-[2rem] border border-[#1d2d44] p-8 md:p-12 shadow-2xl"
            >
              <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white border-b border-[#1d2d44] pb-4 mb-6">
                Contact & Support
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Contact information details */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-semibold font-display mb-2 text-base">Get in Touch</h3>
                    <p className="text-sm text-[#8892b0] leading-relaxed">
                      Have educational feedback, found a grammatical edgecase, or want to integrate more gamified modules? We would love to hear from you!
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-[#8892b0]">
                      <Mail className="w-5 h-5 text-[#ffd700]" />
                      <div>
                        <p className="text-slate-400 text-xs font-mono">Email Address</p>
                        <a href="mailto:abdushukur@email.com" className="text-white font-semibold hover:text-[#ffd700]">
                          abdushukur@email.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-[#8892b0]">
                      <Github className="w-5 h-5 text-[#ffd700]" />
                      <div>
                        <p className="text-slate-400 text-xs font-mono">Open Source</p>
                        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-white font-semibold hover:text-[#ffd700]">
                          github.com/abdushukur
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-[#8892b0]">
                      <Linkedin className="w-5 h-5 text-[#ffd700]" />
                      <div>
                        <p className="text-slate-400 text-xs font-mono">Professional Network</p>
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-white font-semibold hover:text-[#ffd700]">
                          linkedin.com/in/abdushukur
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#0a192f] p-4 rounded-xl border border-[#1d2d44] text-xs text-[#8892b0] leading-relaxed">
                    <span className="text-[#ffd700] font-bold block mb-1">⚡ Expected Response</span>
                    We usually respond to feedback and collaborative requests within 24 to 48 hours.
                  </div>
                </div>

                {/* Interactive Feedback Form */}
                <div className="bg-[#0a192f] p-6 rounded-2xl border border-[#1d2d44]">
                  <h3 className="font-display font-semibold text-white mb-4 text-sm flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#ffd700]" /> Submit feedback
                  </h3>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs text-slate-400 font-mono block mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        value={contactMessage.name}
                        onChange={(e) => setContactMessage({ ...contactMessage, name: e.target.value })}
                        placeholder="Abdushukur"
                        className="w-full bg-[#112240] border border-[#1d2d44] rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:border-[#ffd700] text-white placeholder-slate-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 font-mono block mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        value={contactMessage.email}
                        onChange={(e) => setContactMessage({ ...contactMessage, email: e.target.value })}
                        placeholder="example@mail.com"
                        className="w-full bg-[#112240] border border-[#1d2d44] rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:border-[#ffd700] text-white placeholder-slate-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 font-mono block mb-1.5">Detailed Message</label>
                      <textarea
                        required
                        rows={4}
                        value={contactMessage.msg}
                        onChange={(e) => setContactMessage({ ...contactMessage, msg: e.target.value })}
                        placeholder="I found a spell rule edge case in Word Fixer..."
                        className="w-full bg-[#112240] border border-[#1d2d44] rounded-lg p-3 text-xs focus:outline-none focus:border-[#ffd700] text-white placeholder-slate-500 resize-none font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#ffd700] hover:bg-[#ffe033] text-[#0a192f] font-bold py-3.5 rounded-xl text-sm transition-all cursor-pointer shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none"
                    >
                      Submit To Developer
                    </button>
                  </form>

                  <AnimatePresence>
                    {contactSubmitted && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs text-center"
                      >
                        Message sent successfully to Abdushukur! Thank you! 💌
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </motion.div>
          )}

          {/* SETTINGS PAGE TAB */}
          {activeTab === "settings" && (
            <motion.div
              key="settings-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className={`w-full max-w-3xl text-left rounded-[2rem] border p-8 md:p-12 space-y-8 shadow-2xl transition-all duration-500 ${currTheme.cardClass} ${currTheme.borderClass}`}
            >
              <h2 className={`font-display font-bold text-2xl md:text-3xl tracking-tight border-b pb-4 flex items-center gap-3 transition-colors duration-300 ${currTheme.primaryTextClass} ${currTheme.isLight ? "border-slate-200" : "border-[#1d2d44]"}`}>
                <Settings className="w-6 h-6 text-[#ffd700] animate-spin" style={{ animationDuration: '6s' }} />
                Theming & Personalization
              </h2>

              <p className={`text-sm leading-relaxed ${currTheme.secondaryTextClass}`}>
                Customize your educational environment. Dynamic Time and Seasonal theming adjust the background, accent highlights, and decorative elements to harmonize with your current environment, creating an inspiring and stress-free space.
              </p>

              {/* Toggles List */}
              <div className="space-y-6">
                
                {/* Switch 1: Time-Based Theming */}
                <div className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${currTheme.isLight ? "bg-slate-50/50 border-slate-100" : "bg-[#0a192f]/40 border-[#1d2d44]/50"}`}>
                  <div className="space-y-1 pr-4">
                    <h3 className={`text-sm font-semibold font-display flex items-center gap-2 ${currTheme.primaryTextClass}`}>
                      <span>🌓</span> Time-Based Colors
                    </h3>
                    <p className={`text-xs ${currTheme.secondaryTextClass}`}>
                      Changes theme background and accents to soft colors corresponding to Morning (6 AM - 12 PM), Afternoon (12 PM - 6 PM), and Night (6 PM - 6 AM).
                    </p>
                  </div>
                  <button
                    id="toggle-time-theming"
                    onClick={() => setSettings((p: any) => ({ ...p, timeTheming: !p.timeTheming }))}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${settings.timeTheming ? "bg-[#ffd700]" : currTheme.isLight ? "bg-slate-200" : "bg-slate-700"}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${settings.timeTheming ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* Switch 2: Seasonal Theming */}
                <div className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${currTheme.isLight ? "bg-slate-50/50 border-slate-100" : "bg-[#0a192f]/40 border-[#1d2d44]/50"}`}>
                  <div className="space-y-1 pr-4">
                    <h3 className={`text-sm font-semibold font-display flex items-center gap-2 ${currTheme.primaryTextClass}`}>
                      <span>🌸</span> Seasonal Environment
                    </h3>
                    <p className={`text-xs ${currTheme.secondaryTextClass}`}>
                      Synchronizes background tones with Spring (emerald), Summer (golden amber), Autumn (warm rust), and Winter (frosty sky-blue).
                    </p>
                  </div>
                  <button
                    id="toggle-seasonal-theming"
                    onClick={() => setSettings((p: any) => ({ ...p, seasonalTheming: !p.seasonalTheming }))}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${settings.seasonalTheming ? "bg-[#ffd700]" : currTheme.isLight ? "bg-slate-200" : "bg-slate-700"}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${settings.seasonalTheming ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* Switch 3: Decorative Particles */}
                <div className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${currTheme.isLight ? "bg-slate-50/50 border-slate-100" : "bg-[#0a192f]/40 border-[#1d2d44]/50"}`}>
                  <div className="space-y-1 pr-4">
                    <h3 className={`text-sm font-semibold font-display flex items-center gap-2 ${currTheme.primaryTextClass}`}>
                      <span>✨</span> Ambient Particle Animations
                    </h3>
                    <p className={`text-xs ${currTheme.secondaryTextClass}`}>
                      Enable lightweight decorative elements (falling cherry blossoms, sunrays, rustling autumn leaves, or floating snowflakes). All animations are performance-optimized, non-interactive, and run at low opacity.
                    </p>
                  </div>
                  <button
                    id="toggle-decorative-elements"
                    onClick={() => setSettings((p: any) => ({ ...p, decorativeElements: !p.decorativeElements }))}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${settings.decorativeElements ? "bg-[#ffd700]" : currTheme.isLight ? "bg-slate-200" : "bg-slate-700"}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${settings.decorativeElements ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* Switch 4: Force Classic Dark Mode */}
                <div className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${currTheme.isLight ? "bg-slate-50/50 border-slate-100" : "bg-[#0a192f]/40 border-[#1d2d44]/50"}`}>
                  <div className="space-y-1 pr-4">
                    <h3 className={`text-sm font-semibold font-display flex items-center gap-2 ${currTheme.primaryTextClass}`}>
                      <span>🌌</span> Force Classic Midnight Dark
                    </h3>
                    <p className={`text-xs ${currTheme.secondaryTextClass}`}>
                      Bypasses both Time-Based and Seasonal features, restoring the app to its original, highly focused dark blue & gold theme. Best for late-night intensive learning or high-contrast lovers.
                    </p>
                  </div>
                  <button
                    id="toggle-dark-mode"
                    onClick={() => setSettings((p: any) => ({ ...p, darkMode: !p.darkMode }))}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${settings.darkMode ? "bg-[#ffd700]" : currTheme.isLight ? "bg-slate-200" : "bg-slate-700"}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${settings.darkMode ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

              </div>

              {/* Status & Diagnostic Panel */}
              <div className={`p-6 rounded-2xl border text-xs space-y-3 transition-colors duration-300 ${currTheme.isLight ? "bg-slate-50 border-slate-200" : "bg-[#0a192f] border-[#1d2d44]"}`}>
                <h4 className={`font-mono uppercase tracking-widest font-bold flex items-center gap-2 ${currTheme.isLight ? "text-slate-800" : "text-white"}`}>
                  <span>⚙️</span> Environmental Diagnostic Panel
                </h4>
                
                <div className="grid grid-cols-2 gap-4 font-mono">
                  <div>
                    <span className={`block text-[10px] uppercase ${currTheme.secondaryTextClass}`}>Detected Season</span>
                    <span className={`font-semibold capitalize flex items-center gap-1.5 mt-0.5 ${currTheme.isLight ? "text-slate-800" : "text-white"}`}>
                      {currTheme.season === "spring" && "🌸 Spring (Emerald)"}
                      {currTheme.season === "summer" && "☀️ Summer (Golden)"}
                      {currTheme.season === "autumn" && "🍁 Autumn (Warm rust)"}
                      {currTheme.season === "winter" && "❄️ Winter (Frosty)"}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[10px] uppercase ${currTheme.secondaryTextClass}`}>Detected Time</span>
                    <span className={`font-semibold capitalize flex items-center gap-1.5 mt-0.5 ${currTheme.isLight ? "text-slate-800" : "text-white"}`}>
                      {currTheme.time === "morning" && "🌅 Morning (Soft gold)"}
                      {currTheme.time === "afternoon" && "☀️ Afternoon (Sky blue)"}
                      {currTheme.time === "night" && "🌙 Night (Midnight Navy)"}
                      {!currTheme.time && "✨ Custom season only"}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[10px] uppercase ${currTheme.secondaryTextClass}`}>Aesthetic Mode</span>
                    <span className={`font-semibold capitalize mt-0.5 block ${currTheme.isLight ? "text-slate-800" : "text-white"}`}>
                      {currTheme.isLight ? "🌞 Soft Light Mode" : "🌙 Deep Dark Mode"}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[10px] uppercase ${currTheme.secondaryTextClass}`}>Active Background</span>
                    <span className={`font-semibold mt-0.5 block font-mono ${currTheme.isLight ? "text-slate-800" : "text-white"}`}>
                      {currTheme.bgHex}
                    </span>
                  </div>
                </div>

                <div className={`border-t pt-3 mt-1 flex items-center justify-between text-[11px] ${currTheme.isLight ? "border-slate-200" : "border-[#1d2d44]/60"}`}>
                  <span className={`${currTheme.secondaryTextClass}`}>
                    All selections are instantly saved to your browser's Local Storage cache.
                  </span>
                  <span className="text-[#ffd700] font-bold font-mono">
                    STATUS: OK
                  </span>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className={`border-t py-6 px-4 text-center mt-12 transition-all duration-700 ${currTheme.isLight ? "border-slate-200 bg-white/40" : "border-[#112240] bg-[#0a192f]/50"} ${activeTab !== "active-game" ? "mb-16 md:mb-0" : ""}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          {/* Quick links */}
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setActiveTab("about")} className={`hover:text-yellow-500 transition-colors ${currTheme.isLight ? "text-slate-600 font-medium" : "text-[#8892b0]"}`}>About</button>
            <span className={currTheme.isLight ? "text-slate-300" : "text-[#112240]"}>•</span>
            <button onClick={() => setActiveTab("privacy")} className={`hover:text-yellow-500 transition-colors ${currTheme.isLight ? "text-slate-600 font-medium" : "text-[#8892b0]"}`}>Privacy Policy</button>
            <span className={currTheme.isLight ? "text-slate-300" : "text-[#112240]"}>•</span>
            <button onClick={() => setActiveTab("contact")} className={`hover:text-yellow-500 transition-colors ${currTheme.isLight ? "text-slate-600 font-medium" : "text-[#8892b0]"}`}>Contact Support</button>
          </div>

          <div className={`font-mono ${currTheme.isLight ? "text-slate-500" : "text-[#8892b0]"}`}>
            © 2026 Abdushukur • Designed with pride in React & Gemini AI
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM FIXED NAVIGATION BAR */}
      {activeTab !== "active-game" && (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#112240] border-t border-[#1d2d44] z-50 flex md:hidden items-center justify-around px-2 shadow-[0_-8px_24px_rgba(0,0,0,0.4)]">
          {[
            { id: "games", label: "Games", icon: "🏠" },
            { id: "dashboard", label: "Progress", icon: "📊" },
            { id: "badges", label: "Badges", icon: "🏅" },
            { id: "settings", label: "Settings", icon: "⚙️" }
          ].map((tab) => {
            const isActive = activeTab === tab.id || (tab.id === "games" && activeTab === "active-game");
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== "games") setActiveGameId(null);
                }}
                className={`flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all duration-300 gap-1 cursor-pointer ${
                  isActive ? "text-[#ffd700] scale-105" : "text-[#8892b0] hover:text-white"
                }`}
                style={{ minHeight: "48px" }}
              >
                <span className="text-xl leading-none">{tab.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
