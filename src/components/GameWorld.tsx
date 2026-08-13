import React, { useState } from "react";
import {
  Lock,
  Zap,
  Shield,
  Sparkles,
  Trophy,
  Clock,
  Target,
  Flame,
  ShoppingBag,
  BarChart2,
  Calendar,
  BookOpen,
  CheckCircle2,
  Coins,
  ArrowRight,
  Award,
  Crown,
  ChevronRight,
  Star
} from "lucide-react";
import { UserStats, RankTier } from "../types";
import { RANK_PROGRESSION } from "../data";
import { RewardsShop } from "./RewardsShop";
import { MistakeBankView } from "./MistakeBankView";
import { RoadmapModal } from "./RoadmapModal";

interface GameWorldProps {
  playerStats: UserStats;
  levelInfo: {
    level: number;
    title: string;
    tag?: string;
    identity?: string;
    pointsInLevel: number;
    pointsNeeded: number;
    maxPoints: number;
    coinReward?: number;
    milestone?: string;
    icon?: string;
    color?: string;
    allRanks?: RankTier[];
  };
  onUpdateStats?: (newStats: UserStats) => void;
  initialSubTab?: "overview" | "stats" | "shop" | "mistakes" | "daily" | "ranks" | "roadmap";
}

export const GameWorld: React.FC<GameWorldProps> = ({
  playerStats,
  levelInfo,
  onUpdateStats = (_s: UserStats) => {},
  initialSubTab = "overview"
}) => {
  const [activeSubView, setActiveSubView] = useState<"overview" | "stats" | "shop" | "mistakes" | "daily" | "ranks">(
    initialSubTab === "shop"
      ? "shop"
      : initialSubTab === "mistakes"
      ? "mistakes"
      : initialSubTab === "daily"
      ? "daily"
      : initialSubTab === "ranks"
      ? "ranks"
      : initialSubTab === "stats"
      ? "stats"
      : "overview"
  );
  const [showRoadmapModal, setShowRoadmapModal] = useState<boolean>(initialSubTab === "roadmap");

  // Persistent claimed state directly backed by UserStats
  const claimedMissions = playerStats.claimedMissions || [];
  const claimedRankRewards = playerStats.claimedRankRewards || [];

  const coins = playerStats.coins ?? 250;
  const percentToNextLevel = Math.min(
    100,
    Math.round((levelInfo.pointsInLevel / Math.max(1, levelInfo.pointsNeeded)) * 100)
  );

  const allRanksList = levelInfo.allRanks || RANK_PROGRESSION;

  // Idempotent Daily Mission Claim Handler
  const handleClaimChallenge = (id: string, coinReward: number) => {
    if (claimedMissions.includes(id)) return; // IDEMPOTENCY SAFETY GUARD
    const updatedMissions = [...claimedMissions, id];
    onUpdateStats({
      ...playerStats,
      coins: coins + coinReward,
      claimedMissions: updatedMissions
    });
  };

  // Idempotent Rank Level Reward Claim Handler
  const handleClaimRankReward = (rankLevel: number, coinReward: number) => {
    if (claimedRankRewards.includes(rankLevel)) return; // IDEMPOTENCY SAFETY GUARD
    const updatedRankRewards = [...claimedRankRewards, rankLevel];
    onUpdateStats({
      ...playerStats,
      coins: coins + coinReward,
      claimedRankRewards: updatedRankRewards
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6 text-[#F5F7FA]">
      
      {/* HEADER BANNER WITH COIN BALANCE & CURRENT RANK */}
      <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#0D1D38] p-6 md:p-8 rounded-2xl border border-[#122744] shadow-lg">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h1 className="font-display font-extrabold text-2xl md:text-3xl text-[#F5F7FA]">
              Game World Hub
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#36A9FF]/15 text-[#36A9FF] border border-[#36A9FF]/30 flex items-center gap-1.5">
              <span>{levelInfo.icon || "👑"}</span>
              <span>Level {levelInfo.level} • {levelInfo.title}</span>
            </span>
            {levelInfo.tag && (
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-[#FFD400]/10 text-[#FFD400] border border-[#FFD400]/20">
                "{levelInfo.tag}"
              </span>
            )}
          </div>
          <p className="text-sm font-semibold text-[#8FA4C2]">
            {levelInfo.identity || "Track progress, practice mistakes, and claim rank milestone rewards."}
          </p>
        </div>

        {/* Coin & Level Badges */}
        <div className="flex items-center gap-3 shrink-0 flex-wrap sm:flex-nowrap">
          <div className="bg-[#122744] px-5 py-3 rounded-xl border border-[#FFD400]/30 flex items-center gap-3 shadow-[0_0_12px_rgba(255,212,0,0.15)]">
            <div className="w-10 h-10 rounded-full bg-[#FFD400]/20 border border-[#FFD400] flex items-center justify-center text-xl shrink-0">
              🪙
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-[#8FA4C2]">Wallet Balance</p>
              <p className="text-xl font-extrabold text-[#FFD400] font-mono">{coins} COINS</p>
            </div>
          </div>

          <div
            onClick={() => setActiveSubView("ranks")}
            className="bg-[#122744] hover:bg-[#183259] px-4 py-3 rounded-xl border border-[#122744] hover:border-[#FFD400]/40 flex items-center gap-3 cursor-pointer transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-[#FFD400]/20 border border-[#FFD400] flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
              {levelInfo.icon || "👑"}
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-[#8FA4C2]">Current Rank</p>
              <p className="text-sm font-extrabold text-[#FFD400] flex items-center gap-1">
                {levelInfo.title} <ChevronRight className="w-3.5 h-3.5 text-[#8FA4C2] group-hover:translate-x-0.5 transition-transform" />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SUB NAVIGATION TABS */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#122744] pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "overview", label: "Overview", icon: "🏠" },
            { id: "ranks", label: "Rank Progression (12 Ranks)", icon: "👑" },
            { id: "stats", label: "Statistics", icon: "📊" },
            { id: "shop", label: "Rewards Shop", icon: "🛒" },
            { id: "mistakes", label: "Mistake Bank", icon: "📥" },
            { id: "daily", label: "Daily Challenge", icon: "📋" }
          ].map((tab) => {
            const isActive = activeSubView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubView(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-[#FFD400] text-[#071426] shadow-[0_0_12px_rgba(255,212,0,0.3)]"
                    : "bg-[#0D1D38] text-[#8FA4C2] hover:text-[#F5F7FA] border border-[#122744]"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setShowRoadmapModal(true)}
          className="px-4 py-2.5 rounded-xl bg-[#122744] hover:bg-[#1b365d] text-[#36A9FF] border border-[#36A9FF]/30 font-bold text-xs transition-all cursor-pointer flex items-center gap-2"
        >
          <BookOpen className="w-4 h-4" /> Update Roadmap
        </button>
      </div>

      {/* OVERVIEW TAB */}
      {activeSubView === "overview" && (
        <div className="space-y-6">
          {/* Top Progression Banner & Stats Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Level Progress Banner */}
            <div className="lg:col-span-2 bg-[#0D1D38] rounded-2xl border border-[#122744] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-[#FFD400]" />
                    <span className="text-sm font-extrabold text-[#F5F7FA]">
                      Level {levelInfo.level} • {levelInfo.title}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-[#FFD400]/15 text-[#FFD400] font-bold">
                      Tag: "{levelInfo.tag}"
                    </span>
                  </div>
                  <span className="text-xs font-bold font-mono text-[#36A9FF]">
                    {levelInfo.pointsInLevel} / {levelInfo.pointsNeeded} XP
                  </span>
                </div>

                <div className="w-full bg-[#071426] h-3 rounded-full overflow-hidden mb-3 border border-[#122744]">
                  <div
                    className="h-full bg-gradient-to-r from-[#FFD400] to-[#36A9FF] rounded-full transition-all duration-700"
                    style={{ width: `${percentToNextLevel}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-[#8FA4C2]">
                  <span>Identity: {levelInfo.identity}</span>
                  {levelInfo.level < 12 ? (
                    <span className="text-[#FFD400] font-bold">
                      ⚡ {levelInfo.pointsNeeded - levelInfo.pointsInLevel} XP to Level {levelInfo.level + 1}
                    </span>
                  ) : (
                    <span className="text-[#FFD400] font-bold">👑 Max Rank Achieved!</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#122744]">
                <div className="bg-[#122744] p-3 rounded-xl border border-[#122744]/50">
                  <p className="text-[10px] text-[#8FA4C2] uppercase font-bold mb-1">Total XP</p>
                  <p className="text-lg font-extrabold text-[#FFD400]">{playerStats.points}</p>
                </div>
                <div className="bg-[#122744] p-3 rounded-xl border border-[#122744]/50">
                  <p className="text-[10px] text-[#8FA4C2] uppercase font-bold mb-1">Games Played</p>
                  <p className="text-lg font-extrabold text-[#F5F7FA]">{playerStats.totalGamesCompleted || 4}</p>
                </div>
                <div className="bg-[#122744] p-3 rounded-xl border border-[#122744]/50">
                  <p className="text-[10px] text-[#8FA4C2] uppercase font-bold mb-1">Accuracy</p>
                  <p className="text-lg font-extrabold text-[#45D98B]">85%</p>
                </div>
                <div className="bg-[#122744] p-3 rounded-xl border border-[#122744]/50">
                  <p className="text-[10px] text-[#8FA4C2] uppercase font-bold mb-1">Time Spent</p>
                  <p className="text-lg font-extrabold text-[#36A9FF]">{playerStats.timeSpentHours || 1.5}h</p>
                </div>
              </div>
            </div>

            {/* Streak Box */}
            <div className="bg-[#0D1D38] rounded-2xl border border-[#122744] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-extrabold text-base text-[#F5F7FA]">
                    Streak Status
                  </h3>
                  <span className="text-xs text-[#8FA4C2] font-mono">Daily Target</span>
                </div>

                <div className="bg-[#122744] p-5 rounded-2xl border border-[#122744] flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-3xl animate-pulse">
                    🔥
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#F5F7FA]">
                      {playerStats.streak} <span className="text-sm font-semibold text-[#8FA4C2]">Days</span>
                    </p>
                    <p className="text-xs text-[#8FA4C2] mt-0.5">
                      Streak Bonus: <span className="text-[#FFD400] font-bold">+50 XP active</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#071426] p-3.5 rounded-xl border border-[#122744] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#36A9FF]" />
                  <span className="text-xs text-[#8FA4C2]">Streak Freezes:</span>
                </div>
                <span className="text-xs text-[#FFD400] font-bold font-mono">
                  {playerStats.streakFreezes ?? 1} Available
                </span>
              </div>
            </div>
          </div>

          {/* Rank Progression Path Banner */}
          <div
            onClick={() => setActiveSubView("ranks")}
            className="bg-gradient-to-r from-[#0D1D38] via-[#122744] to-[#0D1D38] p-6 rounded-2xl border border-[#FFD400]/30 hover:border-[#FFD400] transition-all cursor-pointer group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FFD400]/20 border border-[#FFD400]/50 flex items-center justify-center text-3xl shrink-0 group-hover:scale-110 transition-transform">
                👑
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-extrabold text-lg text-[#F5F7FA] group-hover:text-[#FFD400] transition-colors">
                    12-Level Rank Progression System
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#36A9FF]/20 text-[#36A9FF]">
                    VIEW MAP
                  </span>
                </div>
                <p className="text-xs text-[#8FA4C2] mt-1">
                  Explore ranks from Novice (Lvl 1) to Apex (Lvl 12). Claim coin rewards & unlock milestone perks!
                </p>
              </div>
            </div>

            <button className="px-4 py-2 rounded-xl bg-[#FFD400] text-[#071426] font-extrabold text-xs flex items-center gap-2 shrink-0 group-hover:bg-yellow-300 transition-colors">
              <span>View 12 Ranks</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Quick Access Grid to Shop & Mistake Bank */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              onClick={() => setActiveSubView("shop")}
              className="bg-[#0D1D38] p-6 rounded-2xl border border-[#122744] hover:border-[#FFD400]/50 transition-all cursor-pointer group flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FFD400]/15 border border-[#FFD400]/30 flex items-center justify-center text-3xl shrink-0">
                  🛒
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg text-[#F5F7FA] group-hover:text-[#FFD400]">
                    Rewards Shop
                  </h3>
                  <p className="text-xs text-[#8892b0] mt-1">
                    Spend coins on backgrounds, streak freezes, & permanent upgrades.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#FFD400] group-hover:translate-x-1 transition-transform" />
            </div>

            <div
              onClick={() => setActiveSubView("mistakes")}
              className="bg-[#0D1D38] p-6 rounded-2xl border border-[#122744] hover:border-[#36A9FF]/50 transition-all cursor-pointer group flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#36A9FF]/15 border border-[#36A9FF]/30 flex items-center justify-center text-3xl shrink-0">
                  📥
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg text-[#F5F7FA] group-hover:text-[#36A9FF]">
                    Mistake Bank
                  </h3>
                  <p className="text-xs text-[#8892b0] mt-1">
                    Practice weak words and earn +5 coins per mastered item.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#36A9FF] group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      )}

      {/* RANK PROGRESSION MAP TAB (12-LEVEL EXPANDED RANK SYSTEM) */}
      {activeSubView === "ranks" && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-[#0D1D38] p-6 md:p-8 rounded-2xl border border-[#122744] space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Crown className="w-6 h-6 text-[#FFD400]" />
                  <h2 className="font-display font-bold text-xl md:text-2xl text-[#F5F7FA]">
                    12-Level Long-Term Rank Progression Path
                  </h2>
                </div>
                <p className="text-xs md:text-sm text-[#8FA4C2]">
                  Every rank features a unique tag, visual identity, XP threshold, coin reward, and milestone unlock.
                </p>
              </div>

              <div className="bg-[#122744] px-4 py-3 rounded-xl border border-[#FFD400]/30 shrink-0">
                <p className="text-[10px] uppercase font-bold text-[#8FA4C2]">Your Current Status</p>
                <p className="text-base font-extrabold text-[#FFD400]">
                  Level {levelInfo.level} • {levelInfo.title} ({playerStats.points} XP)
                </p>
              </div>
            </div>

            {/* Overall Progress Tracker */}
            <div className="bg-[#071426] p-4 rounded-xl border border-[#122744] space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#8FA4C2]">
                  Progression to Level 12 (Apex Master)
                </span>
                <span className="text-[#FFD400] font-mono">
                  {playerStats.points} / 5,001 XP
                </span>
              </div>
              <div className="w-full bg-[#0D1D38] h-3 rounded-full overflow-hidden border border-[#122744]">
                <div
                  className="h-full bg-gradient-to-r from-[#36A9FF] via-purple-500 to-[#FFD400] rounded-full transition-all duration-700"
                  style={{ width: `${Math.min(100, Math.round((playerStats.points / 5001) * 100))}%` }}
                />
              </div>
            </div>
          </div>

          {/* 12-Level Visual Path Map */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 relative">
            {allRanksList.map((rank) => {
              const isCurrentRank = rank.level === levelInfo.level;
              const isUnlocked = playerStats.points >= rank.minPoints;
              const isRewardClaimed = claimedRankRewards.includes(rank.level);

              return (
                <div
                  key={rank.level}
                  className={`relative p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                    isCurrentRank
                      ? "bg-[#0D1D38] border-[#FFD400] shadow-[0_0_20px_rgba(255,212,0,0.25)] ring-2 ring-[#FFD400]/40"
                      : isUnlocked
                      ? "bg-[#0D1D38] border-[#36A9FF]/40 hover:border-[#36A9FF]"
                      : "bg-[#071426]/80 border-[#122744] opacity-80"
                  }`}
                >
                  {/* Badge & Level Indicator */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border ${
                            isCurrentRank
                              ? "bg-[#FFD400]/20 border-[#FFD400]"
                              : isUnlocked
                              ? "bg-[#36A9FF]/20 border-[#36A9FF]"
                              : "bg-[#122744] border-[#122744]"
                          }`}
                        >
                          {rank.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#122744] text-[#36A9FF] font-mono">
                              LVL {rank.level}
                            </span>
                            {isCurrentRank && (
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#FFD400] text-[#071426]">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <h3 className="font-display font-extrabold text-lg text-[#F5F7FA]">
                            {rank.title}
                          </h3>
                        </div>
                      </div>

                      {isUnlocked ? (
                        <span className="w-8 h-8 rounded-full bg-[#45D98B]/20 border border-[#45D98B] flex items-center justify-center text-[#45D98B] text-xs font-bold shrink-0">
                          ✓
                        </span>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#122744] border border-[#122744] flex items-center justify-center text-[#8FA4C2] shrink-0">
                          <Lock className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    {/* Tag & Identity Description */}
                    <div className="space-y-1.5 mb-3">
                      <p className="text-xs font-bold text-[#FFD400] italic">
                        "{rank.tag}"
                      </p>
                      <p className="text-xs text-[#8FA4C2] leading-relaxed">
                        {rank.identity}
                      </p>
                    </div>

                    {/* Requirement & Rewards Box */}
                    <div className="bg-[#071426] p-3 rounded-xl border border-[#122744] space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-[#8FA4C2]">
                        <span>XP Threshold:</span>
                        <span className="font-bold text-[#F5F7FA] font-mono">
                          {rank.minPoints} - {rank.maxPoints >= 99999 ? "∞" : rank.maxPoints} XP
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#FFD400]">
                        <span>Coin Bonus:</span>
                        <span className="font-extrabold font-mono">+🪙 {rank.coinReward} Coins</span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#36A9FF]">
                        <span>Milestone Unlock:</span>
                        <span className="font-bold">{rank.milestone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action / Claim Button */}
                  <div className="pt-2 border-t border-[#122744]">
                    {isUnlocked ? (
                      <button
                        disabled={isRewardClaimed}
                        onClick={() => handleClaimRankReward(rank.level, rank.coinReward)}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                          isRewardClaimed
                            ? "bg-[#071426] text-[#8FA4C2] border border-[#122744] cursor-default"
                            : "bg-[#FFD400] text-[#071426] hover:bg-yellow-300 shadow-[0_0_12px_rgba(255,212,0,0.25)]"
                        }`}
                      >
                        {isRewardClaimed ? (
                          <><span>RANK UNLOCKED & CLAIMED</span> <span>✓</span></>
                        ) : (
                          <><span>CLAIM RANK BONUS (+🪙 {rank.coinReward})</span> <Sparkles className="w-3.5 h-3.5" /></>
                        )}
                      </button>
                    ) : (
                      <div className="text-center py-2 text-xs font-bold text-[#8FA4C2]">
                        <span>Requires {rank.minPoints} XP</span>
                        <span className="block text-[10px] text-[#8FA4C2]/70 font-normal mt-0.5">
                          ({rank.minPoints - playerStats.points} XP remaining)
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STATISTICS TAB */}
      {activeSubView === "stats" && (
        <div className="bg-[#0D1D38] p-6 rounded-2xl border border-[#122744] space-y-6">
          <h2 className="font-display font-bold text-xl text-[#F5F7FA] flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-[#FFD400]" /> Detailed Skill Proficiency
          </h2>

          <div className="space-y-4">
            {[
              { label: "Spelling Accuracy", val: playerStats.skills.spelling, game: "Word Fixer" },
              { label: "Grammar Accuracy", val: playerStats.skills.grammar, game: "Sentence Surgeon" },
              { label: "Vocabulary Accuracy", val: playerStats.skills.vocabulary, game: "Word Builder" },
              { label: "Word Order Structure", val: playerStats.skills.wordOrder, game: "Mix & Match" },
              { label: "Error Detection Proficiency", val: playerStats.skills.errorDetection, game: "Error Hunter" },
              { label: "Pronunciation & Phonetics", val: playerStats.skills.pronunciation, game: "Word Mispronunciation" },
              { label: "Topic Vocabulary", val: playerStats.skills.topicVocabulary, game: "Word Storm" },
              { label: "Deep Vocabulary", val: playerStats.skills.deepVocabulary, game: "Word Master" }
            ].map((skill, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#F5F7FA]">{skill.label} <span className="text-[#8FA4C2] font-normal">({skill.game})</span></span>
                  <span className="text-[#36A9FF] font-mono font-bold">{skill.val}%</span>
                </div>
                <div className="w-full bg-[#071426] h-2.5 rounded-full overflow-hidden border border-[#122744]">
                  <div
                    className="bg-[#36A9FF] h-full rounded-full transition-all duration-500"
                    style={{ width: `${skill.val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REWARDS SHOP TAB */}
      {activeSubView === "shop" && (
        <RewardsShop
          playerStats={playerStats}
          onUpdateStats={onUpdateStats}
          onOpenRoadmap={() => setShowRoadmapModal(true)}
        />
      )}

      {/* MISTAKE BANK TAB */}
      {activeSubView === "mistakes" && (
        <MistakeBankView
          playerStats={playerStats}
          onUpdateStats={onUpdateStats}
        />
      )}

      {/* DAILY CHALLENGES TAB (Section 9 of spec - Fully Persisted) */}
      {activeSubView === "daily" && (
        <div className="bg-[#0D1D38] p-6 rounded-2xl border border-[#122744] space-y-6">
          <div className="flex items-center justify-between border-b border-[#122744] pb-4 flex-wrap gap-2">
            <div>
              <h2 className="font-display font-bold text-xl text-[#F5F7FA] flex items-center gap-2">
                📋 Daily Learning Challenges
              </h2>
              <p className="text-xs text-[#8FA4C2]">
                Complete daily learning tasks to build habits and earn extra coin rewards! (Claims are saved to account)
              </p>
            </div>
            <span className="px-3 py-1 bg-[#FFD400]/10 text-[#FFD400] border border-[#FFD400]/20 rounded-full text-xs font-bold font-mono">
              Resets daily
            </span>
          </div>

          <div className="space-y-4">
            {[
              { id: "c1", title: "Complete 1 Learning Game", desc: "Finish all question rounds in any mini-game.", reward: 50, xp: 25, isCompleted: true },
              { id: "c2", title: "Word of the Day: 'Quintessential'", desc: "Practice any vocabulary game mode.", reward: 20, xp: 10, isCompleted: true },
              { id: "c3", title: "Accuracy Target: Reach 90%+", desc: "Achieve 90%+ accuracy in a single session.", reward: 15, xp: 10, isCompleted: false },
              { id: "c4", title: "Maintain Today's Streak", desc: "Log in and play at least 1 game today.", reward: 25, xp: 15, isCompleted: true }
            ].map((c) => {
              const isClaimed = claimedMissions.includes(c.id);

              return (
                <div
                  key={c.id}
                  className="bg-[#122744] p-4 rounded-xl border border-[#122744] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-[#F5F7FA]">{c.title}</h4>
                      {c.isCompleted && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#45D98B]/20 text-[#45D98B]">
                          DONE ✓
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#8FA4C2] mt-0.5">{c.desc}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-bold font-mono text-[#FFD400] bg-[#071426] px-3 py-1.5 rounded-lg border border-[#122744]">
                      +🪙 {c.reward} Coins
                    </span>

                    {c.isCompleted ? (
                      <button
                        disabled={isClaimed}
                        onClick={() => handleClaimChallenge(c.id, c.reward)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isClaimed
                            ? "bg-[#071426] text-[#8FA4C2] border border-[#122744] cursor-default"
                            : "bg-[#FFD400] text-[#071426] hover:bg-yellow-300 shadow-[0_3px_0_0_#b8860b]"
                        }`}
                      >
                        {isClaimed ? "CLAIMED ✓" : "CLAIM REWARD"}
                      </button>
                    ) : (
                      <button
                        disabled
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-[#071426] text-[#8FA4C2] border border-[#122744]"
                      >
                        IN PROGRESS
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ROADMAP MODAL */}
      {showRoadmapModal && (
        <RoadmapModal onClose={() => setShowRoadmapModal(false)} />
      )}

    </div>
  );
};
