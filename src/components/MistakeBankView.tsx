import React, { useState } from "react";
import { BookOpen, CheckCircle2, RotateCcw, Award, Sparkles, X, ArrowRight, ShieldAlert } from "lucide-react";
import { MistakeItem, UserStats } from "../types";

interface MistakeBankViewProps {
  playerStats: UserStats;
  onUpdateStats: (newStats: UserStats) => void;
}

const DEFAULT_MISTAKES: MistakeItem[] = [
  {
    id: "m1",
    word: "accommodation",
    category: "Spelling",
    failedAttempts: 3,
    lastAttempted: "2d ago",
    masteryPercentage: 33,
    options: ["accommodation", "accommodaton", "acommodation"],
    correctAnswer: "accommodation",
    explanation: "Remember: 2 Cs and 2 Ms ('double C, double M')."
  },
  {
    id: "m2",
    word: "separate",
    category: "Spelling",
    failedAttempts: 2,
    lastAttempted: "1d ago",
    masteryPercentage: 66,
    options: ["separate", "seperate", "seperat"],
    correctAnswer: "separate",
    explanation: "There is 'a rat' in sepARATe."
  },
  {
    id: "m3",
    word: "necessary",
    category: "Spelling",
    failedAttempts: 4,
    lastAttempted: "3d ago",
    masteryPercentage: 0,
    options: ["necessary", "neccessary", "necesary"],
    correctAnswer: "necessary",
    explanation: "1 Collar, 2 Sleeves (1 C, 2 Ss)."
  },
  {
    id: "m4",
    word: "embarrassment",
    category: "Spelling",
    failedAttempts: 2,
    lastAttempted: "5h ago",
    masteryPercentage: 66,
    options: ["embarrassment", "embarasment", "embarrasment"],
    correctAnswer: "embarrassment",
    explanation: "Double R and double S."
  },
  {
    id: "m5",
    word: "Subject-Verb Agreement",
    category: "Grammar",
    failedAttempts: 3,
    lastAttempted: "1d ago",
    masteryPercentage: 33,
    options: ["The list of items is long.", "The list of items are long.", "The list of items were long."],
    correctAnswer: "The list of items is long.",
    explanation: "Subject 'list' is singular, so it takes 'is'."
  }
];

export const MistakeBankView: React.FC<MistakeBankViewProps> = ({
  playerStats,
  onUpdateStats
}) => {
  const mistakes = playerStats.mistakeBank && playerStats.mistakeBank.length > 0
    ? playerStats.mistakeBank
    : DEFAULT_MISTAKES;

  const [activeSession, setActiveSession] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [sessionCompleted, setSessionCompleted] = useState<boolean>(false);
  const [earnedCoins, setEarnedCoins] = useState<number>(0);

  const currentItem = mistakes[currentIndex];

  const handleSelectAnswer = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const isCorrect = option === currentItem.correctAnswer;
    if (isCorrect) {
      setEarnedCoins((prev) => prev + 5);
    }
  };

  const handleNext = () => {
    if (currentIndex < mistakes.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Complete Session
      setSessionCompleted(true);
      const updatedCoins = (playerStats.coins ?? 375) + earnedCoins;
      // Boost mastery for practiced items
      const updatedMistakes = mistakes.map((m) => ({
        ...m,
        masteryPercentage: Math.min(100, m.masteryPercentage + 34),
        lastAttempted: "Just now"
      }));

      onUpdateStats({
        ...playerStats,
        coins: updatedCoins,
        mistakeBank: updatedMistakes
      });
    }
  };

  const startPracticeSession = () => {
    setActiveSession(true);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setSessionCompleted(false);
    setEarnedCoins(0);
  };

  return (
    <div className="w-full bg-[#0D1D38] p-6 md:p-8 rounded-2xl border border-[#122744] shadow-xl text-[#F5F7FA]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#122744] pb-6 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-2xl">📥</span>
            <h2 className="font-display font-extrabold text-xl md:text-2xl text-[#F5F7FA]">
              MISTAKE BANK
            </h2>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FF5575]/15 text-[#FF5575] border border-[#FF5575]/30">
              {mistakes.length} Items Need Practice
            </span>
          </div>
          <p className="text-xs text-[#8892b0]">
            Core Educational Engine: Practice failed words to remove them and earn +5 coins per mastered word. Access is 100% free!
          </p>
        </div>

        <button
          onClick={startPracticeSession}
          className="px-5 py-3 rounded-xl bg-[#FFD400] hover:bg-yellow-300 text-[#071426] font-extrabold text-xs shadow-[0_4px_0_0_#b8860b] hover:translate-y-[1px] cursor-pointer flex items-center justify-center gap-2 shrink-0"
        >
          <BookOpen className="w-4 h-4" /> Enter Focused Practice Session (FREE)
        </button>
      </div>

      {/* List Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#122744] text-[#8FA4C2] font-mono uppercase">
              <th className="pb-3 font-semibold">Word / Phrase</th>
              <th className="pb-3 font-semibold">Category</th>
              <th className="pb-3 font-semibold">Failed Attempts</th>
              <th className="pb-3 font-semibold">Last Attempt</th>
              <th className="pb-3 font-semibold text-right">Mastery Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#122744]">
            {mistakes.map((item) => (
              <tr key={item.id} className="hover:bg-[#122744]/40 transition-colors">
                <td className="py-3.5 font-bold text-[#F5F7FA] font-mono">{item.word}</td>
                <td className="py-3.5">
                  <span className="px-2.5 py-1 rounded-md bg-[#36A9FF]/10 text-[#36A9FF] border border-[#36A9FF]/20 font-semibold text-[11px]">
                    {item.category}
                  </span>
                </td>
                <td className="py-3.5 text-[#FF5575] font-bold font-mono">x{item.failedAttempts}</td>
                <td className="py-3.5 text-[#8FA4C2]">{item.lastAttempted}</td>
                <td className="py-3.5 text-right">
                  <div className="inline-flex items-center gap-2">
                    <div className="w-20 bg-[#071426] h-2 rounded-full overflow-hidden border border-[#122744]">
                      <div
                        className="bg-[#45D98B] h-full rounded-full transition-all duration-500"
                        style={{ width: `${item.masteryPercentage}%` }}
                      />
                    </div>
                    <span className="font-mono font-bold text-[#45D98B] min-w-[32px]">
                      {item.masteryPercentage}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PRACTICE SESSION MODAL */}
      {activeSession && currentItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl bg-[#0D1D38] border-2 border-[#36A9FF]/50 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setActiveSession(false)}
              className="absolute top-4 right-4 text-[#8FA4C2] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!sessionCompleted ? (
              <>
                <div className="flex items-center justify-between border-b border-[#122744] pb-3">
                  <span className="text-xs font-mono font-bold text-[#36A9FF] uppercase tracking-wider">
                    Mistake Practice ({currentIndex + 1} / {mistakes.length})
                  </span>
                  <span className="text-xs font-bold font-mono text-[#FFD400]">
                    Earned: +{earnedCoins} 🪙
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8FA4C2] block mb-1">
                    {currentItem.category} Challenge
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#F5F7FA] font-display">
                    "{currentItem.word}"
                  </h3>
                  <p className="text-xs text-[#8892b0] mt-1">
                    Select the correct spelling / grammar form below:
                  </p>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  {(currentItem.options || [currentItem.word]).map((opt, i) => {
                    const isSelected = selectedOption === opt;
                    const isCorrect = opt === currentItem.correctAnswer;
                    let btnStyle = "bg-[#122744] border-[#122744] text-[#F5F7FA] hover:border-[#36A9FF]";

                    if (isAnswered) {
                      if (isCorrect) btnStyle = "bg-[#45D98B]/20 border-[#45D98B] text-[#45D98B] font-bold";
                      else if (isSelected) btnStyle = "bg-[#FF5575]/20 border-[#FF5575] text-[#FF5575]";
                    }

                    return (
                      <button
                        key={i}
                        disabled={isAnswered}
                        onClick={() => handleSelectAnswer(opt)}
                        className={`w-full p-4 rounded-xl border text-left text-sm transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-[#45D98B]" />}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation */}
                {isAnswered && (
                  <div className="bg-[#071426] p-4 rounded-xl border border-[#122744] text-xs text-[#8FA4C2] space-y-1">
                    <p className="font-bold text-[#FFD400]">💡 Explanation Tip:</p>
                    <p>{currentItem.explanation}</p>
                  </div>
                )}

                {/* Footer Controls */}
                <div className="flex justify-end pt-2">
                  <button
                    disabled={!isAnswered}
                    onClick={handleNext}
                    className={`px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer transition-all ${
                      isAnswered
                        ? "bg-[#FFD400] text-[#071426] shadow-[0_3px_0_0_#b8860b]"
                        : "bg-[#122744] text-[#8FA4C2] cursor-not-allowed"
                    }`}
                  >
                    <span>{currentIndex < mistakes.length - 1 ? "Next Mistake" : "Finish Practice"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              /* COMPLETED PRACTICE SESSION SUMMARY */
              <div className="text-center space-y-4 py-4">
                <div className="w-16 h-16 rounded-full bg-[#45D98B]/20 border-2 border-[#45D98B] flex items-center justify-center text-3xl mx-auto text-[#45D98B] animate-bounce">
                  🎉
                </div>
                <h3 className="text-2xl font-extrabold text-[#F5F7FA] font-display">
                  Practice Session Completed!
                </h3>
                <p className="text-xs text-[#8892b0] max-w-sm mx-auto">
                  Great job reviewing your weak words! You boosted your mastery and earned rewards.
                </p>

                <div className="bg-[#122744] p-4 rounded-2xl border border-[#122744] inline-block font-mono text-lg font-extrabold text-[#FFD400]">
                  🪙 +{earnedCoins} Coins Earned!
                </div>

                <div>
                  <button
                    onClick={() => setActiveSession(false)}
                    className="px-8 py-3 rounded-xl bg-[#FFD400] text-[#071426] font-extrabold text-xs shadow-lg cursor-pointer"
                  >
                    Return to Game World
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
