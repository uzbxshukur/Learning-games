import React from "react";
import { Check, X, Sparkles, BookOpen } from "lucide-react";

interface RoadmapModalProps {
  onClose: () => void;
}

export const RoadmapModal: React.FC<RoadmapModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-2xl bg-[#0D1D38] border-2 border-[#FFD400]/40 rounded-3xl p-6 md:p-8 text-[#F5F7FA] space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8FA4C2] hover:text-white cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 border-b border-[#122744] pb-4">
          <span className="text-3xl">📜</span>
          <div>
            <h2 className="text-2xl font-extrabold text-[#F5F7FA] font-display">
              PRODUCT UPDATE ROADMAP
            </h2>
            <p className="text-xs text-[#8892b0]">
              Learning Games — Release milestones & upcoming rewards economy features
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* v1.0 */}
          <div className="bg-[#122744]/60 p-5 rounded-2xl border border-[#122744]">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#45D98B]/20 text-[#45D98B] border border-[#45D98B]/30 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> v1.0 — INITIAL RELEASE
              </span>
              <span className="text-xs text-[#8FA4C2] font-mono">Released</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#45D98B]" /> 8 Core Educational Mini-Games (Word Fixer, Sentence Surgeon, etc.)</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#45D98B]" /> XP & Level Progression Engine (Apprentice to Master)</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#45D98B]" /> Achievements & Badge Cabinet</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#45D98B]" /> Local Storage State Persistence</li>
            </ul>
          </div>

          {/* v1.1 */}
          <div className="bg-[#122744]/60 p-5 rounded-2xl border border-[#122744]">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#45D98B]/20 text-[#45D98B] border border-[#45D98B]/30 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> v1.1 — MAJOR FIX & STABILITY
              </span>
              <span className="text-xs text-[#8FA4C2] font-mono">Released</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#45D98B]" /> Word Fixer Question & Explanation Alignment</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#45D98B]" /> Word Storm Dictionary & AI Grader Expansion</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#45D98B]" /> Streak Protection Logic & Responsive UI Fixes</li>
            </ul>
          </div>

          {/* v2.0 */}
          <div className="bg-[#122744] p-5 rounded-2xl border border-[#36A9FF]/50 shadow-[0_0_16px_rgba(54,169,255,0.1)]">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#36A9FF]/20 text-[#36A9FF] border border-[#36A9FF]/40 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#36A9FF]" /> v2.0 — VISUAL REDESIGN (CURRENT)
              </span>
              <span className="text-xs text-[#36A9FF] font-bold font-mono">Active</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-200">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#36A9FF]" /> Deep Navy (#071426) & Gold Design System Architecture</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#36A9FF]" /> Game Arena Redesign & Game World Architecture</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#36A9FF]" /> Rewards Shop Catalog, Preview & Item Purchase Engine</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#36A9FF]" /> Achievements Cabinet & Personalization Settings Hub</li>
            </ul>
          </div>

          {/* FUTURE */}
          <div className="bg-[#071426] p-5 rounded-2xl border border-[#FFD400]/40">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#FFD400]/20 text-[#FFD400] border border-[#FFD400]/30 flex items-center gap-1">
                ⭐ FUTURE RELEASE — REWARDS UPDATE
              </span>
              <span className="text-xs text-[#FFD400] font-mono font-bold">Planned</span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#8892b0]">
              <li className="flex items-center gap-2"><span className="text-[#FFD400]">○</span> Soft Currency (Coins) Earning Loop & Challenge Rewards</li>
              <li className="flex items-center gap-2"><span className="text-[#FFD400]">○</span> Background Theme Unlocks & Dynamic Backdrop Switching</li>
              <li className="flex items-center gap-2"><span className="text-[#FFD400]">○</span> Consumable Power-Ups (Streak Freeze, XP Boosters, Hint Tokens)</li>
              <li className="flex items-center gap-2"><span className="text-[#FFD400]">○</span> Permanent Infrastructure Upgrades (Learning Lab, Practice Room)</li>
              <li className="flex items-center gap-2"><span className="text-[#FFD400]">○</span> Mistake Bank Practice Engine for Failed Questions</li>
              <li className="flex items-center gap-2"><span className="text-[#FFD400]">○</span> Daily Learning Challenges & Streak Protection Vaults</li>
            </ul>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-[#FFD400] text-[#071426] font-extrabold text-xs rounded-xl shadow-lg cursor-pointer"
        >
          Close Roadmap
        </button>
      </div>
    </div>
  );
};
