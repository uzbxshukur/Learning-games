import React, { useState } from "react";
import {
  Settings,
  Volume2,
  Sparkles,
  Globe,
  BookOpen,
  Database,
  Info,
  HelpCircle,
  Shield,
  Mail,
  RotateCcw,
  Download,
  CheckCircle2,
  Clock,
  Send,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

interface SettingsViewProps {
  settings: {
    timeTheming: boolean;
    seasonalTheming: boolean;
    decorativeElements: boolean;
    darkMode: boolean;
  };
  setSettings: React.Dispatch<React.SetStateAction<any>>;
  activeSubTab?: string;
  setActiveSubTab?: (tab: string) => void;
  onResetData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  setSettings,
  activeSubTab = "personalization",
  setActiveSubTab,
  onResetData,
}) => {
  const [currentTab, setCurrentTab] = useState<string>(activeSubTab);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [difficulty, setDifficulty] = useState<string>("adaptive");
  const [hintLevel, setHintLevel] = useState<string>("full");
  const [audioPronunciation, setAudioPronunciation] = useState<boolean>(true);
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);
  const [mobileDetailActive, setMobileDetailActive] = useState<boolean>(false);

  const selectedTab = setActiveSubTab ? activeSubTab : currentTab;
  const handleTabChange = (tab: string) => {
    if (setActiveSubTab) {
      setActiveSubTab(tab);
    } else {
      setCurrentTab(tab);
    }
  };

  const tabsList = [
    { id: "personalization", label: "Personalization", icon: Sparkles, desc: "Theme, appearance, and visuals" },
    { id: "learning", label: "Learning", icon: BookOpen, desc: "Difficulty, hints, and pronunciation" },
    { id: "data", label: "Data & Storage", icon: Database, desc: "Backup, export, and reset progress" },
    { id: "about", label: "About & Info", icon: Info, desc: "App version and technology" },
    { id: "faq", label: "FAQ", icon: HelpCircle, desc: "Frequently asked questions" },
    { id: "support", label: "Help & Support", icon: Mail, desc: "Get assistance and report issues" },
    { id: "privacy", label: "Privacy Policy", icon: Shield, desc: "Data protection & privacy rules" },
    { id: "contact", label: "Contact Us", icon: Mail, desc: "Reach out to the team" },
  ];

  const exportData = () => {
    const data = {
      playerStats: localStorage.getItem("learning_games_player_stats"),
      settings: localStorage.getItem("learning_games_settings"),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "learning_games_progress.json";
    a.click();
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-8">
      {/* Header Banner */}
      <div className="w-full bg-[#0D1D38] p-6 md:p-8 rounded-2xl border border-[#122744] shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-display font-extrabold text-2xl md:text-3xl text-[#F5F7FA]">
              Settings & Help
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#36A9FF]/15 text-[#36A9FF] border border-[#36A9FF]/30">
              Preferences
            </span>
          </div>
          <p className="text-sm font-semibold text-[#8FA4C2]">
            Personalization, learning preferences, data, and support
          </p>
        </div>
      </div>

      {/* MOBILE SETTINGS CATEGORIES MENU (Visible on mobile when detail is NOT active) */}
      {!mobileDetailActive && (
        <div className="flex lg:hidden flex-col gap-3 w-full">
          {tabsList.map((tab) => {
            const IconComp = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  handleTabChange(tab.id);
                  setMobileDetailActive(true);
                }}
                className="w-full bg-[#0D1D38] border border-[#122744] hover:border-[#FFD400]/40 p-4 rounded-xl flex items-center justify-between transition-all duration-300 cursor-pointer text-left active:scale-[0.99] shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#122744] flex items-center justify-center text-[#FFD400] shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-extrabold text-sm text-[#F5F7FA] block">{tab.label}</span>
                    <span className="text-xs text-[#8FA4C2] block mt-0.5">{tab.desc}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#8FA4C2] shrink-0" />
              </button>
            );
          })}
        </div>
      )}

      {/* DESKTOP SIDE-BY-SIDE GRID & MOBILE DETAIL VIEW */}
      <div className={`grid grid-cols-1 lg:grid-cols-4 gap-6 w-full ${!mobileDetailActive ? "hidden lg:grid" : "grid"}`}>
        {/* Left Navigation Sub-tabs (Desktop only) */}
        <div className="hidden lg:flex bg-[#0D1D38] rounded-2xl border border-[#122744] p-3 flex-col gap-2">
          {tabsList.map((tab) => {
            const IconComp = tab.icon;
            const isSelected = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 whitespace-nowrap cursor-pointer text-left ${
                  isSelected
                    ? "bg-[#FFD400] text-[#071426] shadow-[0_4px_12px_rgba(255,212,0,0.2)]"
                    : "text-[#8FA4C2] hover:text-[#F5F7FA] hover:bg-[#122744]"
                }`}
              >
                <IconComp className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Content Panel */}
        <div className="lg:col-span-3 bg-[#0D1D38] rounded-2xl border border-[#122744] p-4 sm:p-6 md:p-8">
          {/* Mobile Back Button */}
          <div className="lg:hidden mb-4 pb-3 border-b border-[#122744] flex items-center justify-between">
            <button
              onClick={() => setMobileDetailActive(false)}
              className="flex items-center gap-2 text-xs font-extrabold text-[#FFD400] bg-[#122744] px-3.5 py-2 rounded-xl border border-[#122744] hover:bg-[#1c375c] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Settings</span>
            </button>
            <span className="text-xs font-bold text-[#8FA4C2] uppercase font-mono">
              {tabsList.find((t) => t.id === selectedTab)?.label}
            </span>
          </div>
          {/* SubTab 1: Personalization */}
          {selectedTab === "personalization" && (
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-extrabold text-[#F5F7FA] border-b border-[#122744] pb-3">
                Personalization & Appearance
              </h2>

              <div className="flex items-center justify-between p-4 bg-[#122744] rounded-xl border border-[#122744]">
                <div>
                  <h3 className="text-sm font-bold text-[#F5F7FA]">
                    Visual System Theme
                  </h3>
                  <p className="text-xs text-[#8FA4C2] mt-0.5">
                    Premium Dark Canvas (#071426 / #0D1D38 / #122744)
                  </p>
                </div>
                <span className="px-3 py-1 bg-[#FFD400]/20 text-[#FFD400] text-xs font-extrabold rounded-lg border border-[#FFD400]/30">
                  Dark Mode (Active)
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#122744] rounded-xl border border-[#122744]">
                <div>
                  <h3 className="text-sm font-bold text-[#F5F7FA]">
                    Ambient Background Visual Effects
                  </h3>
                  <p className="text-xs text-[#8FA4C2] mt-0.5">
                    Subtle particle effects and seasonal decorations
                  </p>
                </div>
                <button
                  onClick={() =>
                    setSettings((prev: any) => ({
                      ...prev,
                      decorativeElements: !prev.decorativeElements,
                    }))
                  }
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    settings.decorativeElements
                      ? "bg-[#FFD400]"
                      : "bg-[#071426]"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-[#071426] absolute top-0.5 transition-transform ${
                      settings.decorativeElements
                        ? "left-6.5 bg-[#071426]"
                        : "left-0.5 bg-[#8FA4C2]"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#122744] rounded-xl border border-[#122744]">
                <div>
                  <h3 className="text-sm font-bold text-[#F5F7FA]">
                    Interface Sound Effects
                  </h3>
                  <p className="text-xs text-[#8FA4C2] mt-0.5">
                    Audio chimes for correct/incorrect responses
                  </p>
                </div>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    soundEnabled ? "bg-[#36A9FF]" : "bg-[#071426]"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                      soundEnabled ? "left-6.5" : "left-0.5 bg-[#8FA4C2]"
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* SubTab 2: Learning */}
          {selectedTab === "learning" && (
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-extrabold text-[#F5F7FA] border-b border-[#122744] pb-3">
                Learning Preferences
              </h2>

              <div className="p-4 bg-[#122744] rounded-xl border border-[#122744]">
                <h3 className="text-sm font-bold text-[#F5F7FA] mb-2">
                  Preferred Difficulty Level
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["adaptive", "easy", "medium", "hard"].map((diff) => (
                    <button
                      key={diff}
                      onClick={() => setDifficulty(diff)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold uppercase cursor-pointer border ${
                        difficulty === diff
                          ? "bg-[#FFD400] text-[#071426] border-[#FFD400]"
                          : "bg-[#071426] text-[#8FA4C2] border-[#122744]"
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#122744] rounded-xl border border-[#122744]">
                <div>
                  <h3 className="text-sm font-bold text-[#F5F7FA]">
                    Audio Pronunciation
                  </h3>
                  <p className="text-xs text-[#8FA4C2] mt-0.5">
                    Auto-speak words in Pronunciation & Vocabulary games
                  </p>
                </div>
                <button
                  onClick={() => setAudioPronunciation(!audioPronunciation)}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    audioPronunciation ? "bg-[#45D98B]" : "bg-[#071426]"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-[#071426] absolute top-0.5 transition-transform ${
                      audioPronunciation ? "left-6.5 bg-[#071426]" : "left-0.5 bg-[#8FA4C2]"
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* SubTab 3: Data & Storage */}
          {selectedTab === "data" && (
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-extrabold text-[#F5F7FA] border-b border-[#122744] pb-3">
                Data & Storage
              </h2>

              <div className="flex items-center justify-between p-4 bg-[#122744] rounded-xl border border-[#122744]">
                <div>
                  <h3 className="text-sm font-bold text-[#F5F7FA]">
                    Export Progress Data
                  </h3>
                  <p className="text-xs text-[#8FA4C2] mt-0.5">
                    Download a copy of your scores, badges, and settings as JSON
                  </p>
                </div>
                <button
                  onClick={exportData}
                  className="px-4 py-2 bg-[#36A9FF] hover:bg-[#2597ee] text-[#071426] font-extrabold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4" /> Export Data
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#122744] rounded-xl border border-[#122744]">
                <div>
                  <h3 className="text-sm font-bold text-[#FF5575]">
                    Reset Progress Statistics
                  </h3>
                  <p className="text-xs text-[#8FA4C2] mt-0.5">
                    Reset your XP points, game history, and badge unlocks
                  </p>
                </div>
                <button
                  onClick={onResetData}
                  className="px-4 py-2 bg-[#FF5575]/20 hover:bg-[#FF5575]/30 text-[#FF5575] font-extrabold text-xs rounded-xl border border-[#FF5575]/40 flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4" /> Reset Data
                </button>
              </div>
            </div>
          )}

          {/* SubTab 4: About & Roadmap */}
          {selectedTab === "about" && (
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#F5F7FA] mb-2">
                  About Learning Games
                </h2>
                <p className="text-xs text-[#8FA4C2] leading-relaxed">
                  Learning Games is an interactive educational playground designed to make English spelling, grammar, vocabulary, and pronunciation mastery engaging and effective.
                </p>
              </div>

              {/* Read-Only Update Roadmap */}
              <div className="border-t border-[#122744] pt-6">
                <h3 className="text-base font-extrabold text-[#FFD400] mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#FFD400]" /> Product Update Roadmap
                </h3>

                <div className="flex flex-col gap-4 relative border-l-2 border-[#122744] ml-3 pl-6">
                  {/* v1.0 */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#45D98B] border-2 border-[#0D1D38]" />
                    <span className="text-xs font-bold text-[#45D98B] font-mono">v1.0 — Initial Release</span>
                    <p className="text-xs text-[#8FA4C2] mt-1">✓ Core Educational Games Engine, Initial Question Pools, Local Storage Persistence</p>
                  </div>

                  {/* v1.1 */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#45D98B] border-2 border-[#0D1D38]" />
                    <span className="text-xs font-bold text-[#45D98B] font-mono">v1.1 — Game Fixes & Stability</span>
                    <p className="text-xs text-[#8FA4C2] mt-1">✓ Word Fixer question/answer pair sync, Word Storm dictionary expansion, Streak protection</p>
                  </div>

                  {/* v2.0 */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#FFD400] border-2 border-[#0D1D38]" />
                    <span className="text-xs font-bold text-[#FFD400] font-mono">v2.0 — Visual UI/UX Redesign</span>
                    <p className="text-xs text-[#8FA4C2] mt-1">◆ Complete #071426 Design System, Game Arena Library, Game World, Achievements Cabinet, Settings hub</p>
                  </div>

                  {/* Future */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#8FA4C2] border-2 border-[#0D1D38]" />
                    <span className="text-xs font-bold text-[#8FA4C2] font-mono">Future Releases</span>
                    <p className="text-xs text-[#8FA4C2] mt-1">○ Rewards Shop Expansion, Custom Wordlists, Multiplayer Challenges</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SubTab 5: FAQ */}
          {selectedTab === "faq" && (
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-extrabold text-[#F5F7FA] border-b border-[#122744] pb-3">
                Frequently Asked Questions
              </h2>
              {[
                {
                  q: "How are XP points calculated?",
                  a: "Each correct answer awards between 10 and 20 XP depending on the game difficulty. Additional streak bonuses are applied automatically.",
                },
                {
                  q: "How does the Word Fixer game check answers?",
                  a: "Each question strictly pairs a misspelled prompt with its exact correct spelling. When you type the correct spelling, it matches instantly.",
                },
                {
                  q: "Why is the Rewards Shop under maintenance?",
                  a: "We are updating the rewards catalog to introduce new theme customization fragments and power-ups. It is intentionally locked until the next update.",
                },
              ].map((faq, i) => (
                <div key={i} className="p-4 bg-[#122744] rounded-xl border border-[#122744]">
                  <h3 className="text-sm font-bold text-[#FFD400] mb-1">{faq.q}</h3>
                  <p className="text-xs text-[#8FA4C2] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          )}

          {/* SubTab 6: Help & Support */}
          {selectedTab === "support" && (
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-extrabold text-[#F5F7FA] border-b border-[#122744] pb-3">
                Help & Support
              </h2>
              <p className="text-xs text-[#8FA4C2]">
                Need assistance or have feedback about Learning Games? Our team is here to help!
              </p>
              <div className="p-4 bg-[#122744] rounded-xl border border-[#122744]">
                <h3 className="text-sm font-bold text-[#F5F7FA] mb-1">Email Support</h3>
                <p className="text-xs text-[#36A9FF] font-mono">support@learninggames.app</p>
              </div>
            </div>
          )}

          {/* SubTab 7: Privacy Policy */}
          {selectedTab === "privacy" && (
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-extrabold text-[#F5F7FA] border-b border-[#122744] pb-3">
                Privacy Policy
              </h2>
              <p className="text-xs text-[#8FA4C2] leading-relaxed">
                Your privacy is important to us. Learning Games operates locally in your browser. Progress metrics and preferences are stored securely in your browser's local storage. We do not transmit personal identifying information to external servers.
              </p>
            </div>
          )}

          {/* SubTab 8: Contact Us */}
          {selectedTab === "contact" && (
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-extrabold text-[#F5F7FA] border-b border-[#122744] pb-3">
                Contact Us
              </h2>
              {contactSubmitted ? (
                <div className="p-6 bg-[#45D98B]/15 border border-[#45D98B]/30 rounded-xl text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#45D98B] mx-auto mb-2" />
                  <h3 className="text-sm font-bold text-[#F5F7FA]">Message Sent!</h3>
                  <p className="text-xs text-[#8FA4C2] mt-1">Thank you for contacting us. We will get back to you shortly.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSubmitted(true);
                  }}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-[#8FA4C2] mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full bg-[#122744] border border-[#122744] rounded-xl px-4 py-2.5 text-xs text-[#F5F7FA] focus:outline-none focus:border-[#36A9FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#8FA4C2] mb-1">Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your message or feature request..."
                      className="w-full bg-[#122744] border border-[#122744] rounded-xl px-4 py-2.5 text-xs text-[#F5F7FA] focus:outline-none focus:border-[#36A9FF]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-11 bg-[#FFD400] hover:bg-[#ffe033] text-[#071426] font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors uppercase tracking-wider"
                  >
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer Secondary Links Bar */}
      <div className="w-full bg-[#0D1D38] border border-[#122744] p-4 rounded-2xl flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-[#8FA4C2]">
        <button
          onClick={() => handleTabChange("about")}
          className="hover:text-[#FFD400] cursor-pointer transition-colors flex items-center gap-1.5"
        >
          <span>ℹ️</span> About Learning Games
        </button>
        <span>•</span>
        <button
          onClick={() => handleTabChange("faq")}
          className="hover:text-[#FFD400] cursor-pointer transition-colors flex items-center gap-1.5"
        >
          <span>❓</span> FAQ
        </button>
        <span>•</span>
        <button
          onClick={() => handleTabChange("support")}
          className="hover:text-[#FFD400] cursor-pointer transition-colors flex items-center gap-1.5"
        >
          <span>🎧</span> Help & Support
        </button>
        <span>•</span>
        <button
          onClick={() => handleTabChange("privacy")}
          className="hover:text-[#FFD400] cursor-pointer transition-colors flex items-center gap-1.5"
        >
          <span>🛡️</span> Privacy Policy
        </button>
        <span>•</span>
        <button
          onClick={() => handleTabChange("contact")}
          className="hover:text-[#FFD400] cursor-pointer transition-colors flex items-center gap-1.5"
        >
          <span>✉️</span> Contact
        </button>
      </div>
    </div>
  );
};
