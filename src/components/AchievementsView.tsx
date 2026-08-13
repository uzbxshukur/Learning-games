import React, { useState } from "react";
import { Award, CheckCircle, Lock, Star, Flame, Trophy, Target, Zap } from "lucide-react";
import { UserStats, Badge } from "../types";

interface AchievementsViewProps {
  playerStats: UserStats;
  badgesList: Badge[];
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  playerStats,
  badgesList,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const unlockedCount = playerStats.badges.length;
  const totalBadges = badgesList.length;
  const percentUnlocked = Math.round((unlockedCount / (totalBadges || 1)) * 100);

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6 md:gap-8">
      {/* Header Banner */}
      <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 bg-[#0D1D38] p-4 sm:p-6 md:p-8 rounded-2xl border border-[#122744] shadow-lg">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-display font-extrabold text-2xl md:text-3xl text-[#F5F7FA]">
              Achievements
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FFD400]/15 text-[#FFD400] border border-[#FFD400]/30">
              {unlockedCount}/{totalBadges} Badges
            </span>
          </div>
          <p className="text-sm font-semibold text-[#8FA4C2]">
            Records. Streaks. Milestones.
          </p>
        </div>

        {/* Your Glory Widget */}
        <div className="bg-[#122744] px-5 py-3.5 rounded-xl border border-[#122744] flex items-center gap-4 shrink-0 w-full md:w-auto justify-between sm:justify-start">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#FFD400]/20 border-2 border-[#FFD400] flex items-center justify-center text-xl md:text-2xl text-[#FFD400] shadow-[0_0_12px_rgba(255,212,0,0.25)]">
            🏆
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#8FA4C2]">
              Your Glory
            </p>
            <p className="text-base md:text-lg font-extrabold text-[#FFD400]">
              {percentUnlocked}% Complete
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 w-full">
        {[
          { id: "all", label: "MILESTONES & RECORDS" },
          { id: "milestones", label: "MILESTONES" },
          { id: "records", label: "RECORDS" },
          { id: "streaks", label: "STREAKS" },
          { id: "challenges", label: "CHALLENGES" },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
              activeCategory === cat.id
                ? "bg-[#FFD400] text-[#071426] shadow-[0_4px_12px_rgba(255,212,0,0.25)]"
                : "bg-[#0D1D38] text-[#8FA4C2] hover:text-[#F5F7FA] hover:bg-[#122744] border border-[#122744]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 4 Core Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Milestones Card */}
        <div className="bg-[#0D1D38] rounded-2xl border border-[#122744] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-extrabold text-[#F5F7FA] flex items-center gap-2">
                <Target className="w-4 h-4 text-[#FFD400]" /> Milestones
              </span>
              <span className="text-[10px] text-[#45D98B] font-bold">2 / 4 Done</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#F5F7FA]">First Game</span>
                <CheckCircle className="w-4 h-4 text-[#45D98B]" />
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#F5F7FA]">10 Games Played</span>
                <CheckCircle className="w-4 h-4 text-[#45D98B]" />
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#122744]/30 opacity-60">
                <span className="text-[#8FA4C2]">50 Games Played</span>
                <Lock className="w-3.5 h-3.5 text-[#8FA4C2]" />
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#122744]/30 opacity-60">
                <span className="text-[#8FA4C2]">100 Games Mastered</span>
                <Lock className="w-3.5 h-3.5 text-[#8FA4C2]" />
              </div>
            </div>
          </div>
        </div>

        {/* Records Card */}
        <div className="bg-[#0D1D38] rounded-2xl border border-[#122744] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-extrabold text-[#F5F7FA] flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#36A9FF]" /> Personal Best
              </span>
              <span className="text-[10px] text-[#36A9FF] font-bold">High Scores</span>
            </div>
            <div className="flex flex-col gap-2 font-mono text-xs">
              <div className="flex justify-between p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#8FA4C2]">Best Spelling</span>
                <span className="text-[#45D98B] font-bold">98%</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#8FA4C2]">Highest XP Session</span>
                <span className="text-[#FFD400] font-bold">85 XP</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#8FA4C2]">Longest Session</span>
                <span className="text-[#36A9FF] font-bold">47 min</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#8FA4C2]">Most Correct Answers</span>
                <span className="text-[#F5F7FA] font-bold">38</span>
              </div>
            </div>
          </div>
        </div>

        {/* Streaks Card */}
        <div className="bg-[#0D1D38] rounded-2xl border border-[#122744] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-extrabold text-[#F5F7FA] flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" /> Streaks
              </span>
              <span className="text-[10px] text-orange-400 font-bold">Streak Record</span>
            </div>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex justify-between p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#8FA4C2]">Current Streak</span>
                <span className="text-orange-400 font-bold">{playerStats.streak} Days</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#8FA4C2]">Longest Streak</span>
                <span className="text-[#FFD400] font-bold">12 Days</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-[#122744]/50">
                <span className="text-[#8FA4C2]">Most Active Week</span>
                <span className="text-[#45D98B] font-bold">7 Days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Challenges Card */}
        <div className="bg-[#0D1D38] rounded-2xl border border-[#122744] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-extrabold text-[#F5F7FA] flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#FFD400]" /> Challenges
              </span>
              <span className="text-[10px] text-[#FFD400] font-bold">Special</span>
            </div>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-[#122744]/50">
                <span>🌪️</span>
                <span className="text-[#F5F7FA] font-bold">Word Storm Pro</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-[#122744]/50">
                <span>🩺</span>
                <span className="text-[#F5F7FA] font-bold">Sentence Master</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-[#122744]/50">
                <span>⚡</span>
                <span className="text-[#F5F7FA] font-bold">Speed Reader</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Records Row */}
      <div className="bg-[#0D1D38] rounded-2xl border border-[#122744] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#122744] border border-[#122744] flex items-center justify-center text-lg">
            📊
          </div>
          <div>
            <p className="text-xs font-bold text-[#F5F7FA]">Detailed Session Metrics</p>
            <p className="text-[10px] text-[#8FA4C2]">Track your lowest accuracy, mistakes, and historical trends</p>
          </div>
        </div>
        <div className="flex items-center gap-6 text-xs font-mono">
          <div>
            <span className="text-[#8FA4C2]">Lowest Accuracy: </span>
            <span className="text-[#FF5575] font-bold">42%</span>
          </div>
          <div>
            <span className="text-[#8FA4C2]">Most Mistakes: </span>
            <span className="text-[#FF5575] font-bold">17</span>
          </div>
          <div>
            <span className="text-[#8FA4C2]">Longest Break: </span>
            <span className="text-[#8FA4C2] font-bold">9 days</span>
          </div>
        </div>
      </div>

      {/* Badges Cabinet Section */}
      <div className="bg-[#0D1D38] rounded-2xl border border-[#122744] p-6">
        <h3 className="font-display font-extrabold text-lg text-[#F5F7FA] mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#FFD400]" /> Trophy Cabinet
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {badgesList.map((badge) => {
            const isUnlocked = playerStats.badges.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border text-center flex flex-col items-center justify-between transition-all duration-300 ${
                  isUnlocked
                    ? "bg-[#122744] border-[#FFD400]/40 shadow-[0_4px_16px_rgba(255,212,0,0.15)]"
                    : "bg-[#071426]/50 border-[#122744] opacity-50"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3 ${
                    isUnlocked
                      ? "bg-[#FFD400]/20 border-2 border-[#FFD400] text-[#FFD400]"
                      : "bg-[#122744] border border-[#122744] text-[#8FA4C2]"
                  }`}
                >
                  {isUnlocked ? "🏆" : "🔒"}
                </div>

                <h4 className="text-xs font-bold text-[#F5F7FA] mb-1 leading-tight">
                  {badge.title}
                </h4>
                <p className="text-[10px] text-[#8FA4C2] line-clamp-2">
                  {badge.description}
                </p>

                <div className="mt-3 pt-2 border-t border-[#122744] w-full">
                  <span
                    className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded ${
                      isUnlocked
                        ? "bg-[#45D98B]/20 text-[#45D98B]"
                        : "bg-[#071426] text-[#8FA4C2]"
                    }`}
                  >
                    {isUnlocked ? "Unlocked" : "Locked"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
