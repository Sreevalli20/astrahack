// src/components/Navbar.tsx
import React from "react";
import { Sparkles, Flame, Coins, Presentation, FileText, ShieldAlert, AppWindow } from "lucide-react";

export type AppMode = "prototype" | "executive_report" | "pitch_deck" | "judge_arena";

interface NavbarProps {
  activeMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeMode,
  onSelectMode,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#050505]/95 backdrop-blur-md border-b border-[#F5F5F0]/15 text-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Editorial Metadata */}
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-md bg-[#F5F5F0]/10 border border-[#F5F5F0]/20 flex items-center justify-center text-[#00D1FF]">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-[#F5F5F0]/50">
                AstroHack 2026 / ID: 8824-A
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-serif italic tracking-tighter text-[#F5F5F0]">
                  AstroVerse™
                </span>
                <span className="text-[9px] font-mono tracking-widest uppercase px-1.5 py-0.5 rounded-sm bg-[#00D1FF]/10 text-[#00D1FF] border border-[#00D1FF]/30">
                  Series A Concept
                </span>
              </div>
            </div>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="hidden lg:flex items-center gap-1 bg-[#F5F5F0]/5 p-1 rounded-md border border-[#F5F5F0]/10">
            <button
              onClick={() => onSelectMode("prototype")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-xs font-medium uppercase tracking-wider transition-all ${
                activeMode === "prototype"
                  ? "bg-[#F5F5F0] text-[#050505] font-bold shadow-sm"
                  : "text-[#F5F5F0]/70 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/10"
              }`}
            >
              <AppWindow className="w-3.5 h-3.5 text-[#00D1FF]" />
              <span>App Prototype</span>
            </button>

            <button
              onClick={() => onSelectMode("executive_report")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-xs font-medium uppercase tracking-wider transition-all ${
                activeMode === "executive_report"
                  ? "bg-[#F5F5F0] text-[#050505] font-bold shadow-sm"
                  : "text-[#F5F5F0]/70 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/10"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#00D1FF]" />
              <span>Executive Report</span>
            </button>

            <button
              onClick={() => onSelectMode("pitch_deck")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-xs font-medium uppercase tracking-wider transition-all ${
                activeMode === "pitch_deck"
                  ? "bg-[#F5F5F0] text-[#050505] font-bold shadow-sm"
                  : "text-[#F5F5F0]/70 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/10"
              }`}
            >
              <Presentation className="w-3.5 h-3.5 text-[#00D1FF]" />
              <span>5-Min Pitch</span>
            </button>

            <button
              onClick={() => onSelectMode("judge_arena")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-xs font-medium uppercase tracking-wider transition-all ${
                activeMode === "judge_arena"
                  ? "bg-[#F5F5F0] text-[#050505] font-bold shadow-sm"
                  : "text-[#F5F5F0]/70 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/10"
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#00D1FF]" />
              <span>Judge Defense</span>
            </button>
          </div>

          {/* Editorial Badges */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 bg-[#F5F5F0]/5 px-3 py-1.5 rounded-sm border border-[#F5F5F0]/10 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-[#00D1FF]" title="Daily Cosmic Streak">
                <Flame className="w-3.5 h-3.5 fill-[#00D1FF]" />
                <span>14D STREAK</span>
              </div>
              <span className="text-[#F5F5F0]/20">/</span>
              <div className="flex items-center gap-1.5 text-[#F5F5F0]" title="Karma Points">
                <Coins className="w-3.5 h-3.5 text-[#00D1FF]" />
                <span>1,250 KP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile View Mode Switcher */}
        <div className="lg:hidden flex overflow-x-auto gap-1 py-2 border-t border-[#F5F5F0]/10 text-xs font-mono uppercase tracking-wider">
          <button
            onClick={() => onSelectMode("prototype")}
            className={`px-3 py-1 rounded-sm shrink-0 font-medium ${
              activeMode === "prototype" ? "bg-[#00D1FF] text-black font-bold" : "text-[#F5F5F0]/70 bg-[#F5F5F0]/5"
            }`}
          >
            Prototype
          </button>
          <button
            onClick={() => onSelectMode("executive_report")}
            className={`px-3 py-1 rounded-sm shrink-0 font-medium ${
              activeMode === "executive_report" ? "bg-[#00D1FF] text-black font-bold" : "text-[#F5F5F0]/70 bg-[#F5F5F0]/5"
            }`}
          >
            Report
          </button>
          <button
            onClick={() => onSelectMode("pitch_deck")}
            className={`px-3 py-1 rounded-sm shrink-0 font-medium ${
              activeMode === "pitch_deck" ? "bg-[#00D1FF] text-black font-bold" : "text-[#F5F5F0]/70 bg-[#F5F5F0]/5"
            }`}
          >
            Pitch Deck
          </button>
          <button
            onClick={() => onSelectMode("judge_arena")}
            className={`px-3 py-1 rounded-sm shrink-0 font-medium ${
              activeMode === "judge_arena" ? "bg-[#00D1FF] text-black font-bold" : "text-[#F5F5F0]/70 bg-[#F5F5F0]/5"
            }`}
          >
            Judge Arena
          </button>
        </div>
      </div>
    </header>
  );
};
