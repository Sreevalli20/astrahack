// src/components/Sidebar.tsx
import React from "react";
import {
  Sparkles,
  Compass,
  HeartHandshake,
  Bot,
  Video,
  Users,
  Radio,
  Share2,
  Flame,
  Award,
  Crown,
  Briefcase,
  ShoppingBag,
  Bell,
  BarChart3,
  Settings,
  PhoneCall,
  UserCheck,
  ShieldCheck,
  Layers
} from "lucide-react";

export type PrototypeScreenId =
  | "landing"
  | "onboarding"
  | "dashboard"
  | "synastry"
  | "ai_orbit"
  | "astrologers"
  | "guilds"
  | "transit_stream"
  | "vibe_cards"
  | "gamification"
  | "creator_studio"
  | "user_profile"
  | "premium_tiers"
  | "business_astro"
  | "relationship_room"
  | "shop"
  | "live_call"
  | "notifications"
  | "analytics"
  | "settings";

interface SidebarProps {
  activeScreen: PrototypeScreenId;
  onSelectScreen: (screen: PrototypeScreenId) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeScreen, onSelectScreen }) => {
  const navGroups = [
    {
      title: "01. Core Experience",
      items: [
        { id: "landing", label: "AstroVerse Showcase", icon: Sparkles, badge: "Hero" },
        { id: "dashboard", label: "Daily Cosmic Dashboard", icon: Compass, badge: "Daily" },
        { id: "synastry", label: "Synastry Chemistry Radar", icon: HeartHandshake, badge: "Viral" },
        { id: "ai_orbit", label: "Gemini AI Orbit Companion", icon: Bot, badge: "AI 3.6" },
      ],
    },
    {
      title: "02. Community & Live",
      items: [
        { id: "astrologers", label: "Astrologers & Consults", icon: Video, badge: "Live" },
        { id: "guilds", label: "AstroVerse Audio Guilds", icon: Users, badge: "1-to-Many" },
        { id: "transit_stream", label: "Transit Vibe Stream", icon: Radio, badge: "Feed" },
        { id: "vibe_cards", label: "Aesthetic Vibe Cards", icon: Share2, badge: "Export" },
        { id: "gamification", label: "Karma Streaks & Badges", icon: Flame, badge: "Hook" },
      ],
    },
    {
      title: "03. Monetization & B2B",
      items: [
        { id: "creator_studio", label: "Astrologer Creator Studio", icon: Award, badge: "SaaS" },
        { id: "relationship_room", label: "Couple's Transit Room", icon: ShieldCheck, badge: "Pairs" },
        { id: "business_astro", label: "B2B Founder Synergies", icon: Briefcase, badge: "Enterprise" },
        { id: "premium_tiers", label: "AstroVerse Subscriptions", icon: Crown, badge: "Sub" },
        { id: "shop", label: "Verified Rituals & Gems", icon: ShoppingBag, badge: "Store" },
      ],
    },
    {
      title: "04. Tools & Analytics",
      items: [
        { id: "user_profile", label: "User Astro ID & Chart", icon: Layers, badge: "Kundli" },
        { id: "live_call", label: "1-on-1 Call Simulator", icon: PhoneCall, badge: "Call" },
        { id: "notifications", label: "Push Trigger Matrix", icon: Bell, badge: "Alerts" },
        { id: "analytics", label: "Investor Growth Metrics", icon: BarChart3, badge: "Metrics" },
        { id: "settings", label: "Settings & System", icon: Settings, badge: "Config" },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-[#050505] border-r border-[#F5F5F0]/15 shrink-0 flex flex-col h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      <div className="p-4 space-y-6">
        {navGroups.map((group, idx) => (
          <div key={idx} className="space-y-1.5">
            <h3 className="px-2 text-[10px] font-mono tracking-[0.2em] uppercase text-[#00D1FF] font-bold border-l-2 border-[#00D1FF] pl-2">
              {group.title}
            </h3>
            <div className="mt-1 space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeScreen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectScreen(item.id as PrototypeScreenId)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-xs transition-all ${
                      isActive
                        ? "bg-[#F5F5F0]/10 text-[#F5F5F0] border-l-2 border-[#00D1FF] font-medium"
                        : "text-[#F5F5F0]/60 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/5"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-[#00D1FF]" : "text-[#F5F5F0]/40"}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[9px] font-mono tracking-wider px-1.5 py-0.5 rounded-xs uppercase ${
                          isActive
                            ? "bg-[#00D1FF]/20 text-[#00D1FF] border border-[#00D1FF]/40 font-bold"
                            : "bg-[#F5F5F0]/5 text-[#F5F5F0]/40 border border-[#F5F5F0]/10"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};
