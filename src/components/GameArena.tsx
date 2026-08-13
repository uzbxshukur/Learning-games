import React from "react";
import { Play } from "lucide-react";
import { UserStats } from "../types";

interface GameArenaProps {
  gamesList: Array<{
    id: string;
    title: string;
    category: string;
    description: string;
    pointsText: string;
    difficulty: string;
    iconEmoji: string;
    skillsKey: keyof UserStats["skills"];
  }>;
  playerStats: UserStats;
  onStartGame: (gameId: string) => void;
}

export const GameArena: React.FC<GameArenaProps> = ({
  gamesList,
  playerStats,
  onStartGame,
}) => {
  // Calculate average accuracy
  const skills = playerStats.skills;
  const skillValues = Object.values(skills) as number[];
  const avgAccuracy = Math.round(
    skillValues.reduce((a, b) => a + b, 0) / (skillValues.length || 1)
  );

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6 md:gap-8">
      {/* Header Banner */}
      <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 bg-[#0D1D38] p-4 sm:p-6 md:p-8 rounded-2xl border border-[#122744] shadow-lg">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-display font-extrabold text-2xl md:text-3xl text-[#F5F7FA]">
              Game Arena
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FFD400]/15 text-[#FFD400] border border-[#FFD400]/30">
              8 Games
            </span>
          </div>
          <p className="text-sm font-semibold text-[#FFD400] mb-1">
            Your learning playground
          </p>
          <p className="text-xs text-[#8FA4C2]">
            Choose your challenge to build spelling, grammar, and vocabulary skills
          </p>
        </div>

        {/* Your Progress Widget */}
        <div className="bg-[#122744] p-4 rounded-xl border border-[#122744] flex items-center justify-between sm:justify-start gap-4 shrink-0 w-full md:w-auto">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center shrink-0">
              <svg className="w-12 h-12 md:w-14 md:h-14 transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="19"
                  stroke="#0D1D38"
                  strokeWidth="4"
                  fill="transparent"
                  className="md:hidden"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  stroke="#0D1D38"
                  strokeWidth="5"
                  fill="transparent"
                  className="hidden md:block"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="19"
                  stroke="#36A9FF"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={119}
                  strokeDashoffset={119 - (119 * avgAccuracy) / 100}
                  strokeLinecap="round"
                  className="md:hidden"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  stroke="#36A9FF"
                  strokeWidth="5"
                  fill="transparent"
                  strokeDasharray={138}
                  strokeDashoffset={138 - (138 * avgAccuracy) / 100}
                  strokeLinecap="round"
                  className="hidden md:block"
                />
              </svg>
              <span className="absolute text-xs font-extrabold text-[#F5F7FA]">
                {avgAccuracy}%
              </span>
            </div>
            <div>
              <p className="text-xs font-bold text-[#F5F7FA]">
                {playerStats.totalGamesCompleted || 6} Games Completed
              </p>
              <p className="text-xs font-bold text-[#FFD400] mt-0.5">
                {playerStats.points || 375} XP Earned
              </p>
              <p className="text-[10px] text-[#8FA4C2] mt-0.5">
                Overall Proficiency
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Game Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full">
        {gamesList.map((game) => {
          const proficiency = playerStats.skills[game.skillsKey] || 80;

          const getDifficultyPill = (diff: string) => {
            if (diff === "Easy") {
              return (
                <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#45D98B]/15 text-[#45D98B] border border-[#45D98B]/30">
                  Easy
                </span>
              );
            }
            if (diff === "Medium") {
              return (
                <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#FFD400]/15 text-[#FFD400] border border-[#FFD400]/30">
                  Medium
                </span>
              );
            }
            return (
              <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#FF5575]/15 text-[#FF5575] border border-[#FF5575]/30">
                Hard
              </span>
            );
          };

          return (
            <div
              key={game.id}
              className="bg-[#0D1D38] rounded-2xl border border-[#122744] p-4 sm:p-5 md:p-6 flex flex-col justify-between hover:border-[#36A9FF]/50 hover:shadow-[0_8px_24px_rgba(54,169,255,0.1)] transition-all duration-300 group relative overflow-hidden"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3 md:mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#122744] border border-[#122744] flex items-center justify-center text-xl md:text-2xl group-hover:scale-110 transition-transform">
                    {game.iconEmoji}
                  </div>
                  <div className="flex items-center gap-2">
                    {getDifficultyPill(game.difficulty)}
                    <span className="text-xs font-bold text-[#FFD400] bg-[#FFD400]/10 px-2 py-0.5 md:px-2.5 md:py-1 rounded-lg border border-[#FFD400]/20">
                      {game.pointsText}
                    </span>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-base md:text-lg text-[#F5F7FA] group-hover:text-[#FFD400] transition-colors mb-1">
                  {game.title}
                </h3>
                <p className="text-xs text-[#8FA4C2] mb-3 md:mb-4 leading-relaxed line-clamp-2 md:line-clamp-none">
                  {game.description}
                </p>

                <div className="mb-4 md:mb-6 bg-[#122744]/50 p-2.5 md:p-3 rounded-xl border border-[#122744]">
                  <div className="flex justify-between items-center text-xs mb-1 font-mono">
                    <span className="text-[#8FA4C2]">Accuracy</span>
                    <span className="text-[#45D98B] font-bold">
                      {proficiency}%
                    </span>
                  </div>
                  <div className="w-full bg-[#071426] h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#36A9FF] rounded-full transition-all duration-500"
                      style={{ width: `${proficiency}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => onStartGame(game.id)}
                className="w-full h-12 bg-[#FFD400] hover:bg-[#ffe033] text-[#071426] font-extrabold rounded-xl shadow-[0_4px_0_0_#b8860b] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#b8860b] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer text-sm uppercase tracking-wider"
              >
                <Play className="w-4 h-4 fill-[#071426]" /> PLAY GAME
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
