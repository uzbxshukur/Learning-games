import React, { useState } from "react";
import {
  Sparkles,
  Shield,
  Zap,
  CheckCircle2,
  Lock,
  Eye,
  Info,
  Clock,
  RotateCcw,
  BookOpen,
  Award,
  Layers,
  ShoppingBag,
  Coins,
  ArrowRight,
  Flame,
  Check,
  X
} from "lucide-react";
import { UserStats } from "../types";

export interface ShopItem {
  id: string;
  name: string;
  category: "background" | "powerup" | "upgrade" | "special";
  subCategory?: string;
  description: string;
  price: number;
  icon: string;
  effectReason: string;
  maxCapacity?: number;
  level?: number;
  bgGradient?: string;
  previewImage?: string;
}

const BACKGROUND_ITEMS: ShopItem[] = [
  {
    id: "default",
    name: "Default Canvas",
    category: "background",
    subCategory: "Modern",
    description: "Standard deep navy educational grid canvas.",
    price: 0,
    icon: "🌌",
    effectReason: "Clean, eye-safe midnight theme designed for optimal focus.",
    bgGradient: "linear-gradient(135deg, #071426 0%, #0D1D38 100%)"
  },
  {
    id: "deep_space",
    name: "Deep Space",
    category: "background",
    subCategory: "Space",
    description: "Cosmic dark backdrop with distant stars & glowing nebulas.",
    price: 150,
    icon: "🪐",
    effectReason: "Creates a relaxing cosmic atmosphere for late-night study.",
    bgGradient: "linear-gradient(135deg, #0B001A 0%, #1A0B2E 50%, #071426 100%)"
  },
  {
    id: "cyber_city",
    name: "Cyber City",
    category: "background",
    subCategory: "Modern",
    description: "Futuristic neon grid with cyan and violet highlights.",
    price: 150,
    icon: "🏙️",
    effectReason: "High-tech energetic theme to boost adrenaline while learning.",
    bgGradient: "linear-gradient(135deg, #051A2E 0%, #0F2D4A 50%, #1A0B2E 100%)"
  },
  {
    id: "ocean_depths",
    name: "Ocean Depths",
    category: "background",
    subCategory: "Nature",
    description: "Submarine aquatic trench with calm deep sea tones.",
    price: 150,
    icon: "🌊",
    effectReason: "Calming blue wavelengths reduce cognitive stress.",
    bgGradient: "linear-gradient(135deg, #021B2B 0%, #083344 50%, #051D2D 100%)"
  },
  {
    id: "forest",
    name: "Forest Canopy",
    category: "background",
    subCategory: "Nature",
    description: "Serene woodland twilight with subtle emerald accents.",
    price: 150,
    icon: "🌲",
    effectReason: "Organic green hues enhance focus and visual memory.",
    bgGradient: "linear-gradient(135deg, #022018 0%, #063A2B 50%, #071426 100%)"
  },
  {
    id: "volcanic",
    name: "Volcanic Realm",
    category: "background",
    subCategory: "Fantasy",
    description: "Charcoal obsidian rock with warm ambient magma glow.",
    price: 200,
    icon: "🌋",
    effectReason: "Dynamic warm contrast for intense competitive sessions.",
    bgGradient: "linear-gradient(135deg, #1C0A00 0%, #381400 50%, #071426 100%)"
  },
  {
    id: "arctic",
    name: "Arctic Frost",
    category: "background",
    subCategory: "Nature",
    description: "Glacial ice caverns with frosty sky-blue highlights.",
    price: 200,
    icon: "❄️",
    effectReason: "Crisp light tones maintain alertness during long reviews.",
    bgGradient: "linear-gradient(135deg, #052238 0%, #0C3C5E 50%, #071426 100%)"
  },
  {
    id: "galactic_cloud",
    name: "Galactic Cloud",
    category: "background",
    subCategory: "Space",
    description: "Deep space magenta cloud with sparkling stardust.",
    price: 200,
    icon: "✨",
    effectReason: "Inspiring ambient backdrop for creative vocabulary tasks.",
    bgGradient: "linear-gradient(135deg, #240029 0%, #470052 50%, #071426 100%)"
  },
  {
    id: "digital_library",
    name: "Digital Library",
    category: "background",
    subCategory: "Modern",
    description: "Academic study sanctuary with mahogany bookshelf warm lights.",
    price: 200,
    icon: "📚",
    effectReason: "Immersive sanctuary environment for serious grammar study.",
    bgGradient: "linear-gradient(135deg, #1F1100 0%, #3B2200 50%, #071426 100%)"
  },
  {
    id: "laboratory",
    name: "Laboratory",
    category: "background",
    subCategory: "Special",
    description: "Futuristic linguistic research lab with blueprint grid lines.",
    price: 200,
    icon: "🔬",
    effectReason: "Analytical aesthetic designed for precision error hunting.",
    bgGradient: "linear-gradient(135deg, #001A1F 0%, #003642 50%, #071426 100%)"
  }
];

const POWERUP_ITEMS: ShopItem[] = [
  {
    id: "streak_freeze",
    name: "Streak Freeze",
    category: "powerup",
    subCategory: "Protection",
    description: "Protects your streak for one missed day.",
    price: 200,
    icon: "❄️",
    effectReason: "Prevents life interruptions from breaking long-term motivation.",
    maxCapacity: 3
  },
  {
    id: "xp_booster",
    name: "XP Booster",
    category: "powerup",
    subCategory: "Boosters",
    description: "+25% XP for your next game session.",
    price: 150,
    icon: "⚡",
    effectReason: "Rewards committing to a high-focus study session.",
    maxCapacity: 5
  },
  {
    id: "hint_token",
    name: "Hint Token",
    category: "powerup",
    subCategory: "Assistance",
    description: "Reveals a helpful hint in tough situations.",
    price: 120,
    icon: "💡",
    effectReason: "Guides learning without giving away the full answer.",
    maxCapacity: 10
  },
  {
    id: "retry_token",
    name: "Retry Token",
    category: "powerup",
    subCategory: "Utility",
    description: "Allows you to retry a failed challenge.",
    price: 150,
    icon: "🔄",
    effectReason: "Encourages learning from mistakes rather than harsh failure.",
    maxCapacity: 5
  },
  {
    id: "time_extension",
    name: "Time Extension",
    category: "powerup",
    subCategory: "Assistance",
    description: "Adds extra time in timed challenges.",
    price: 120,
    icon: "⏳",
    effectReason: "Accommodates learners who need additional reading time.",
    maxCapacity: 5
  },
  {
    id: "focus_token",
    name: "Focus Token",
    category: "powerup",
    subCategory: "Utility",
    description: "Reduces distractions for a focused session.",
    price: 150,
    icon: "🎯",
    effectReason: "Allows intentional optimization of the study environment.",
    maxCapacity: 5
  },
  {
    id: "accuracy_shield",
    name: "Accuracy Shield",
    category: "powerup",
    subCategory: "Protection",
    description: "Protects one mistake from affecting challenge score.",
    price: 200,
    icon: "🛡️",
    effectReason: "Protects challenge records while true stats remain exact.",
    maxCapacity: 3
  }
];

const UPGRADE_ITEMS: ShopItem[] = [
  {
    id: "learning_lab",
    name: "Learning Lab",
    category: "upgrade",
    subCategory: "Learning Lab",
    description: "Unlocks advanced learning statistics and sub-topic breakdown.",
    price: 300,
    icon: "🧪",
    effectReason: "Provides diagnostic analysis of spelling & grammar mechanics.",
    level: 1
  },
  {
    id: "archive",
    name: "Archive",
    category: "upgrade",
    subCategory: "Analytics",
    description: "Stores your mistakes and weak words up to 50 items.",
    price: 250,
    icon: "📦",
    effectReason: "Creates a permanent history bank of personal challenge words.",
    level: 1
  },
  {
    id: "practice_room",
    name: "Practice Room",
    category: "upgrade",
    subCategory: "Practice",
    description: "Replay and practice difficult questions in Mistake Bank.",
    price: 300,
    icon: "📖",
    effectReason: "Enables deliberate repetition of personal error items.",
    level: 1
  },
  {
    id: "research_desk",
    name: "Research Desk",
    category: "upgrade",
    subCategory: "Analytics",
    description: "Get deeper insights into accuracy trends over time.",
    price: 250,
    icon: "🔍",
    effectReason: "Calculates weekly retention rates and proficiency curves.",
    level: 1
  },
  {
    id: "workshop",
    name: "Workshop",
    category: "upgrade",
    subCategory: "Collection",
    description: "Unlocks theme customization and accent highlights.",
    price: 250,
    icon: "🛠️",
    effectReason: "Gives structural control over layout styling and card borders.",
    level: 1
  },
  {
    id: "coin_storage",
    name: "Coin Storage",
    category: "upgrade",
    subCategory: "Collection",
    description: "Increases coin limit by +500 coins.",
    price: 200,
    icon: "👛",
    effectReason: "Raises maximum wallet capacity for dedicated learners.",
    level: 1
  },
  {
    id: "streak_vault",
    name: "Streak Vault",
    category: "upgrade",
    subCategory: "Practice",
    description: "Increases streak protection capacity up to 3 freezes.",
    price: 300,
    icon: "🏰",
    effectReason: "Provides extra resilience for busy academic weeks.",
    level: 1
  },
  {
    id: "challenge_board",
    name: "Challenge Board",
    category: "upgrade",
    subCategory: "Learning Lab",
    description: "Unlocks advanced daily & weekly challenges.",
    price: 250,
    icon: "📋",
    effectReason: "Provides structured daily learning targets for extra coins.",
    level: 1
  }
];

interface RewardsShopProps {
  playerStats: UserStats;
  onUpdateStats: (newStats: UserStats) => void;
  onOpenRoadmap: () => void;
}

export const RewardsShop: React.FC<RewardsShopProps> = ({
  playerStats,
  onUpdateStats,
  onOpenRoadmap
}) => {
  const [activeCategory, setActiveCategory] = useState<"all" | "background" | "powerup" | "upgrade" | "special">("all");
  const [subFilter, setSubFilter] = useState<string>("All");
  const [previewBg, setPreviewBg] = useState<ShopItem | null>(null);
  const [confirmPurchaseItem, setConfirmPurchaseItem] = useState<ShopItem | null>(null);
  const [isMaintenanceMode, setIsMaintenanceMode] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showEarnGuide, setShowEarnGuide] = useState<boolean>(false);

  const coins = playerStats.coins ?? 375;
  const equippedBgId = playerStats.equippedBackground ?? "default";
  const ownedBgIds = playerStats.ownedBackgrounds ?? ["default"];
  const ownedPowerUps = playerStats.powerUps ?? { streak_freeze: playerStats.streakFreezes ?? 1 };
  const ownedUpgrades = playerStats.upgrades ?? {};

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Handle Buy / Equip action
  const handleItemAction = (item: ShopItem) => {
    if (item.category === "background") {
      const isOwned = ownedBgIds.includes(item.id);
      if (isOwned) {
        // Equip
        onUpdateStats({
          ...playerStats,
          equippedBackground: item.id
        });
        showToast(`Equipped "${item.name}" background! 🌌`);
      } else {
        // Confirm Buy
        setConfirmPurchaseItem(item);
      }
    } else if (item.category === "powerup") {
      setConfirmPurchaseItem(item);
    } else if (item.category === "upgrade") {
      setConfirmPurchaseItem(item);
    }
  };

  const executePurchase = (item: ShopItem) => {
    if (coins < item.price) {
      showToast("Insufficient coins! Complete games to earn more. 🪙");
      setConfirmPurchaseItem(null);
      return;
    }

    const updatedCoins = coins - item.price;

    if (item.category === "background") {
      const updatedOwnedBgs = [...ownedBgIds, item.id];
      onUpdateStats({
        ...playerStats,
        coins: updatedCoins,
        ownedBackgrounds: updatedOwnedBgs,
        equippedBackground: item.id
      });
      showToast(`Purchased and equipped "${item.name}"! 🎉`);
    } else if (item.category === "powerup") {
      const currentQty = ownedPowerUps[item.id] || 0;
      const updatedPowerUps = {
        ...ownedPowerUps,
        [item.id]: currentQty + 1
      };
      let updatedStreakFreezes = playerStats.streakFreezes ?? 1;
      if (item.id === "streak_freeze") {
        updatedStreakFreezes += 1;
      }
      onUpdateStats({
        ...playerStats,
        coins: updatedCoins,
        streakFreezes: updatedStreakFreezes,
        powerUps: updatedPowerUps
      });
      showToast(`Acquired 1x ${item.name}! ⚡`);
    } else if (item.category === "upgrade") {
      const currentLvl = ownedUpgrades[item.id] || 0;
      const updatedUpgrades = {
        ...ownedUpgrades,
        [item.id]: currentLvl + 1
      };
      onUpdateStats({
        ...playerStats,
        coins: updatedCoins,
        upgrades: updatedUpgrades
      });
      showToast(`Unlocked ${item.name} Lv.${currentLvl + 1}! 🔓`);
    }

    setConfirmPurchaseItem(null);
  };

  // Filter items
  const getAllItems = (): ShopItem[] => {
    if (activeCategory === "background") return BACKGROUND_ITEMS;
    if (activeCategory === "powerup") return POWERUP_ITEMS;
    if (activeCategory === "upgrade") return UPGRADE_ITEMS;
    return [...BACKGROUND_ITEMS, ...POWERUP_ITEMS, ...UPGRADE_ITEMS];
  };

  const itemsToDisplay = getAllItems().filter((item) => {
    if (subFilter === "All") return true;
    return item.subCategory === subFilter;
  });

  // Dynamic Sub-filters
  const getSubFilters = () => {
    if (activeCategory === "background") return ["All", "Space", "Nature", "Modern", "Fantasy", "Special"];
    if (activeCategory === "powerup") return ["All", "Boosters", "Protection", "Assistance", "Utility"];
    if (activeCategory === "upgrade") return ["All", "Learning Lab", "Practice", "Analytics", "Collection"];
    return ["All"];
  };

  return (
    <div className="w-full flex flex-col gap-6 text-[#F5F7FA]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#FFD400] text-[#071426] px-5 py-3 rounded-xl font-bold shadow-[0_8px_24px_rgba(255,212,0,0.3)] border border-yellow-200 flex items-center gap-2 animate-bounce">
          <span>✨</span> {toastMessage}
        </div>
      )}

      {/* Header Bar */}
      <div className="w-full bg-[#0D1D38] p-6 md:p-8 rounded-2xl border border-[#122744] shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD400]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🛒</span>
            <h1 className="font-display font-extrabold text-2xl md:text-3xl text-[#F5F7FA]">
              REWARDS SHOP
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FFD400]/15 text-[#FFD400] border border-[#FFD400]/30">
              v2.0 Economy
            </span>
          </div>
          <p className="text-sm text-[#8892b0]">
            Spend your earned coins to personalize your learning journey and unlock study utilities.
          </p>
        </div>

        {/* Coin Balance Banner */}
        <div className="flex items-center gap-3">
          <div className="bg-[#122744] px-5 py-3 rounded-xl border border-[#FFD400]/30 flex items-center gap-3 shadow-[0_0_16px_rgba(255,212,0,0.1)]">
            <div className="w-10 h-10 rounded-full bg-[#FFD400]/20 border border-[#FFD400] flex items-center justify-center text-xl shrink-0">
              🪙
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-[#8FA4C2]">Coin Balance</p>
              <p className="text-xl font-extrabold text-[#FFD400] font-mono">{coins} COINS</p>
            </div>
            <button
              onClick={() => setShowEarnGuide(true)}
              className="ml-2 w-8 h-8 rounded-lg bg-[#FFD400] hover:bg-yellow-300 text-[#071426] font-extrabold text-lg flex items-center justify-center transition-all cursor-pointer"
              title="How to earn coins"
            >
              +
            </button>
          </div>

          <button
            onClick={() => setIsMaintenanceMode(!isMaintenanceMode)}
            className="px-3 py-2 rounded-xl text-xs font-bold bg-[#122744] hover:bg-[#1b3459] text-[#8FA4C2] border border-[#122744] transition-colors cursor-pointer"
            title="Toggle Maintenance Preview"
          >
            {isMaintenanceMode ? "🛠️ Preview Mode" : "⚡ Active Shop"}
          </button>
        </div>
      </div>

      {/* Maintenance Mode State Banner (Matches Section 11 of spec) */}
      {isMaintenanceMode ? (
        <div className="bg-[#0D1D38] rounded-2xl border border-[#FFD400]/30 p-8 text-center flex flex-col items-center justify-center space-y-4 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-[#FFD400]/15 border-2 border-[#FFD400]/40 flex items-center justify-center text-3xl text-[#FFD400]">
            🔒
          </div>
          <h2 className="text-2xl font-extrabold text-[#FFD400] font-display">
            SHOP UNDER MAINTENANCE
          </h2>
          <p className="text-sm text-[#8892b0] max-w-xl leading-relaxed">
            We're preparing something great for you! The Rewards Shop architecture is currently being finalized to support non-predatory educational unlocks in the next update.
          </p>

          <button
            onClick={onOpenRoadmap}
            className="mt-2 px-6 py-3 rounded-xl bg-[#FFD400] hover:bg-yellow-300 text-[#071426] font-bold text-sm shadow-[0_4px_0_0_#b8860b] hover:translate-y-[1px] transition-all cursor-pointer flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" /> View Update Roadmap
          </button>

          {/* Preview Category Cards */}
          <div className="pt-8 w-full border-t border-[#122744]">
            <p className="text-xs font-mono uppercase text-[#8FA4C2] mb-4">Preview of Upcoming Items</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "Backgrounds", desc: "Personalize your world", icon: "🌌", cat: "background" },
                { title: "Power-Ups", desc: "Boost your performance", icon: "⚡", cat: "powerup" },
                { title: "Upgrades", desc: "Unlock new features", icon: "🛠️", cat: "upgrade" },
                { title: "Special", desc: "Exclusive collectibles", icon: "⭐", cat: "special" }
              ].map((p, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setIsMaintenanceMode(false);
                    setActiveCategory(p.cat as any);
                  }}
                  className="bg-[#122744] p-4 rounded-xl border border-[#122744] hover:border-[#FFD400]/40 transition-all cursor-pointer text-center group"
                >
                  <span className="text-3xl block mb-2">{p.icon}</span>
                  <h4 className="font-bold text-sm text-[#F5F7FA] group-hover:text-[#FFD400]">{p.title}</h4>
                  <p className="text-[11px] text-[#8FA4C2] mt-1">{p.desc}</p>
                  <span className="mt-3 inline-block px-3 py-1 bg-[#071426] text-[#36A9FF] font-bold text-xs rounded-lg group-hover:bg-[#36A9FF] group-hover:text-white transition-colors">
                    View Catalog
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* ACTIVE FUNCTIONAL SHOP CONTENT */
        <div className="space-y-6">
          
          {/* Main Category Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#122744] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: "All Items", icon: "🛒" },
                { id: "background", label: "Backgrounds", icon: "🌌" },
                { id: "powerup", label: "Power-Ups", icon: "⚡" },
                { id: "upgrade", label: "Upgrades", icon: "🧪" }
              ].map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveCategory(tab.id as any);
                      setSubFilter("All");
                    }}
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

            {/* Sub Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {getSubFilters().map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSubFilter(filter)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    subFilter === filter
                      ? "bg-[#36A9FF] text-white font-bold"
                      : "bg-[#122744] text-[#8FA4C2] hover:text-[#F5F7FA]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* SHOP ITEMS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itemsToDisplay.map((item) => {
              const isBackground = item.category === "background";
              const isOwnedBg = isBackground && ownedBgIds.includes(item.id);
              const isEquippedBg = isBackground && equippedBgId === item.id;
              
              const powerUpQty = !isBackground ? (ownedPowerUps[item.id] || 0) : 0;
              const upgradeLvl = item.category === "upgrade" ? (ownedUpgrades[item.id] || 0) : 0;
              const canAfford = coins >= item.price;

              return (
                <div
                  key={item.id}
                  className={`bg-[#0D1D38] rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
                    isEquippedBg
                      ? "border-[#45D98B] shadow-[0_0_20px_rgba(69,217,139,0.15)]"
                      : isOwnedBg
                      ? "border-[#36A9FF]/50"
                      : "border-[#122744] hover:border-[#FFD400]/40 hover:shadow-lg"
                  }`}
                >
                  {/* Background Color Glow / Visual Thumbnail */}
                  {isBackground && (
                    <div
                      className="w-full h-24 rounded-xl mb-4 border border-white/10 flex items-center justify-center relative overflow-hidden shadow-inner"
                      style={{ background: item.bgGradient || "#071426" }}
                    >
                      <span className="text-4xl drop-shadow-md select-none">{item.icon}</span>
                      
                      {/* Preview Button */}
                      <button
                        onClick={() => setPreviewBg(item)}
                        className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/60 hover:bg-black/80 text-white text-[10px] font-bold flex items-center gap-1 border border-white/20 transition-all cursor-pointer"
                      >
                        <Eye className="w-3 h-3 text-[#36A9FF]" /> Preview
                      </button>

                      {isEquippedBg && (
                        <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-[#45D98B] text-[#071426] text-[10px] font-extrabold flex items-center gap-1">
                          <Check className="w-3 h-3" /> EQUIPPED
                        </span>
                      )}
                    </div>
                  )}

                  {!isBackground && (
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#122744] border border-[#122744] flex items-center justify-center text-2xl shrink-0">
                        {item.icon}
                      </div>
                      <div className="text-right">
                        <span className="px-2.5 py-1 rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/20 text-[#FFD400] text-xs font-extrabold font-mono inline-flex items-center gap-1">
                          🪙 {item.price}
                        </span>
                        {item.category === "powerup" && powerUpQty > 0 && (
                          <p className="text-[10px] font-mono text-[#36A9FF] font-bold mt-1">
                            {powerUpQty} Owned
                          </p>
                        )}
                        {item.category === "upgrade" && upgradeLvl > 0 && (
                          <p className="text-[10px] font-mono text-[#45D98B] font-bold mt-1">
                            Level {upgradeLvl}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-display font-bold text-base text-[#F5F7FA] group-hover:text-[#FFD400] transition-colors">
                        {item.name}
                      </h3>
                      {isBackground && (
                        <span className="text-xs font-mono font-bold text-[#FFD400] bg-[#FFD400]/10 px-2 py-0.5 rounded border border-[#FFD400]/20">
                          🪙 {item.price}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-[#8892b0] mb-3 leading-relaxed min-h-[36px]">
                      {item.description}
                    </p>

                    {/* Educational rationale callout */}
                    <div className="bg-[#122744]/60 p-2.5 rounded-xl border border-[#122744] mb-4 text-[11px] text-slate-300 flex items-start gap-2">
                      <Info className="w-3.5 h-3.5 text-[#36A9FF] shrink-0 mt-0.5" />
                      <span>{item.effectReason}</span>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="mt-auto pt-2">
                    {isBackground ? (
                      isEquippedBg ? (
                        <button
                          disabled
                          className="w-full h-11 bg-[#45D98B]/20 text-[#45D98B] border border-[#45D98B]/40 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-default"
                        >
                          <Check className="w-4 h-4" /> EQUIPPED ✓
                        </button>
                      ) : isOwnedBg ? (
                        <button
                          onClick={() => handleItemAction(item)}
                          className="w-full h-11 bg-[#36A9FF] hover:bg-sky-400 text-white font-bold rounded-xl text-xs shadow-[0_3px_0_0_#0284c7] hover:translate-y-[1px] active:translate-y-[3px] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          EQUIP BACKGROUND
                        </button>
                      ) : (
                        <button
                          onClick={() => handleItemAction(item)}
                          className={`w-full h-11 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            canAfford
                              ? "bg-[#FFD400] text-[#071426] shadow-[0_3px_0_0_#b8860b] hover:translate-y-[1px] active:translate-y-[3px]"
                              : "bg-[#122744] text-[#8892b0] border border-[#122744]"
                          }`}
                        >
                          {canAfford ? `BUY (🪙 ${item.price})` : `NEED 🪙 ${item.price - coins} MORE`}
                        </button>
                      )
                    ) : item.category === "powerup" ? (
                      <button
                        onClick={() => handleItemAction(item)}
                        className={`w-full h-11 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          canAfford
                            ? "bg-[#FFD400] text-[#071426] shadow-[0_3px_0_0_#b8860b] hover:translate-y-[1px] active:translate-y-[3px]"
                            : "bg-[#122744] text-[#8892b0] border border-[#122744]"
                        }`}
                      >
                        {powerUpQty > 0 ? `BUY +1 (🪙 ${item.price})` : canAfford ? `BUY (🪙 ${item.price})` : `NEED 🪙 ${item.price - coins} MORE`}
                      </button>
                    ) : (
                      <button
                        onClick={() => handleItemAction(item)}
                        className={`w-full h-11 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          upgradeLvl > 0
                            ? "bg-[#36A9FF] text-white shadow-[0_3px_0_0_#0284c7]"
                            : canAfford
                            ? "bg-[#FFD400] text-[#071426] shadow-[0_3px_0_0_#b8860b]"
                            : "bg-[#122744] text-[#8892b0] border border-[#122744]"
                        }`}
                      >
                        {upgradeLvl > 0 ? `UPGRADE TO LV.${upgradeLvl + 1} (🪙 ${item.price})` : canAfford ? `UNLOCK (🪙 ${item.price})` : `NEED 🪙 ${item.price - coins} MORE`}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PREVIEW BACKDROP MODAL */}
      {previewBg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div
            className="w-full max-w-2xl rounded-3xl p-8 border-2 border-[#FFD400]/50 text-center relative overflow-hidden shadow-2xl"
            style={{ background: previewBg.bgGradient || "#071426" }}
          >
            <button
              onClick={() => setPreviewBg(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-6xl block mb-4 animate-bounce">{previewBg.icon}</span>
            <h2 className="text-3xl font-extrabold text-white font-display mb-2">{previewBg.name}</h2>
            <p className="text-sm text-slate-200 max-w-md mx-auto mb-6">{previewBg.description}</p>

            <div className="bg-black/40 p-4 rounded-2xl border border-white/10 text-xs text-slate-300 max-w-md mx-auto mb-6">
              💡 <span className="font-semibold">{previewBg.effectReason}</span>
            </div>

            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setPreviewBg(null)}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm cursor-pointer"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  const bgItem = previewBg;
                  setPreviewBg(null);
                  handleItemAction(bgItem);
                }}
                className="px-6 py-3 rounded-xl bg-[#FFD400] text-[#071426] font-extrabold text-sm shadow-lg cursor-pointer"
              >
                {ownedBgIds.includes(previewBg.id) ? "Equip Now" : `Purchase for 🪙 ${previewBg.price}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PURCHASE CONFIRMATION MODAL */}
      {confirmPurchaseItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#0D1D38] border-2 border-[#FFD400]/40 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-[#FFD400]/20 border border-[#FFD400] flex items-center justify-center text-3xl mx-auto text-[#FFD400]">
              {confirmPurchaseItem.icon}
            </div>

            <h3 className="text-xl font-extrabold text-[#F5F7FA] font-display">
              Confirm Purchase
            </h3>

            <p className="text-xs text-[#8892b0] leading-relaxed">
              Are you sure you want to purchase <span className="text-[#FFD400] font-bold">"{confirmPurchaseItem.name}"</span> for <span className="text-[#FFD400] font-bold">🪙 {confirmPurchaseItem.price} Coins</span>?
            </p>

            <div className="bg-[#122744] p-3 rounded-xl text-xs text-[#8FA4C2] font-mono flex items-center justify-between">
              <span>Remaining Coins:</span>
              <span className="text-[#FFD400] font-bold">🪙 {coins - confirmPurchaseItem.price}</span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setConfirmPurchaseItem(null)}
                className="flex-1 py-3 rounded-xl bg-[#122744] hover:bg-[#1c375c] text-[#8FA4C2] font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => executePurchase(confirmPurchaseItem)}
                className="flex-1 py-3 rounded-xl bg-[#FFD400] hover:bg-yellow-300 text-[#071426] font-bold text-xs shadow-[0_3px_0_0_#b8860b] cursor-pointer"
              >
                Confirm Purchase
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HOW TO EARN COINS GUIDE MODAL */}
      {showEarnGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#0D1D38] border border-[#122744] rounded-3xl p-6 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setShowEarnGuide(false)}
              className="absolute top-4 right-4 text-[#8FA4C2] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-[#122744] pb-3">
              <span className="text-2xl">🪙</span>
              <h3 className="text-lg font-bold text-[#F5F7FA] font-display">How to Earn Coins</h3>
            </div>

            <p className="text-xs text-[#8892b0] leading-relaxed">
              Coins are earned purely through actual English learning achievement. You cannot buy coins with real money.
            </p>

            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {[
                { action: "Complete Game Session", reward: "+10 Coins", desc: "Finish all question rounds in any mini-game." },
                { action: "First-Time Game Victory", reward: "+50 Coins", desc: "Complete a game mode for the very first time." },
                { action: "High Accuracy (80%+)", reward: "+15 Coins", desc: "Maintain precision during quiz answers." },
                { action: "Perfect Round (100%)", reward: "+30 Coins", desc: "Zero mistakes in an entire game session." },
                { action: "Daily Streak Maintenance", reward: "+20 Coins", desc: "Log in and play at least 1 game daily." },
                { action: "Daily Challenge Complete", reward: "+50 Coins", desc: "Achieve the structured daily target." },
                { action: "Mistake Bank Mastery", reward: "+5 Coins / word", desc: "Practice and master items in Mistake Bank." }
              ].map((item, i) => (
                <div key={i} className="bg-[#122744] p-3 rounded-xl border border-[#122744] flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-[#F5F7FA]">{item.action}</p>
                    <p className="text-[10px] text-[#8FA4C2]">{item.desc}</p>
                  </div>
                  <span className="font-bold font-mono text-[#FFD400] shrink-0">{item.reward}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowEarnGuide(false)}
              className="w-full py-3 bg-[#FFD400] text-[#071426] font-bold text-xs rounded-xl cursor-pointer"
            >
              Got it, back to shop!
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
