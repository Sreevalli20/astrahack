// src/components/proto/LandingView.tsx
import React from "react";
import { Sparkles, HeartHandshake, Bot, Users, Flame, ArrowRight, Award } from "lucide-react";
import { PrototypeScreenId } from "../Sidebar";

interface LandingViewProps {
  onStartOnboarding: () => void;
  onExploreDemo: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStartOnboarding, onExploreDemo }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Showcase Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#F5F5F0]/[0.03] border border-[#F5F5F0]/15 p-8 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-[#00D1FF]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#00D1FF]/10 border border-[#00D1FF]/30 text-[#00D1FF] text-[10px] font-mono tracking-[0.2em] uppercase font-bold">
            <Award className="w-3.5 h-3.5 text-[#00D1FF]" />
            <span>AstroHack 2026 Grand Prize Concept</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-light italic tracking-tighter text-[#F5F5F0] leading-tight">
            Building the Next Universe for{" "}
            <span className="text-[#00D1FF] font-normal underline decoration-[#00D1FF]/30 underline-offset-8">
              AstroLive
            </span>
          </h1>

          <p className="text-[#F5F5F0]/70 text-base sm:text-lg leading-relaxed font-light italic">
            AstroVerse transforms AstroLive from a single-player call service into a{" "}
            <strong className="text-[#F5F5F0] font-medium not-italic">Daily Predictive Operating System & Social Network</strong>. Powered by
            Synastry Compatibility Radar, Gemini 3.6 Flash AI Orbit, and 1-to-Many Live Audio Guilds.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onStartOnboarding}
              className="px-6 py-3 rounded-sm bg-[#F5F5F0] text-[#050505] font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#00D1FF] transition-all flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-[#050505]" />
              <span>Initialize Astro ID</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreDemo}
              className="px-6 py-3 rounded-sm bg-[#F5F5F0]/5 hover:bg-[#F5F5F0]/10 text-[#F5F5F0] border border-[#F5F5F0]/20 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <HeartHandshake className="w-4 h-4 text-[#00D1FF]" />
              <span>Explore Prototype</span>
            </button>
          </div>
        </div>
      </div>

      {/* Strategic Value Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={onExploreDemo}
          className="p-5 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/10 hover:border-[#00D1FF]/50 transition-all cursor-pointer group space-y-3"
        >
          <div className="w-10 h-10 rounded-md bg-[#00D1FF]/10 border border-[#00D1FF]/30 flex items-center justify-center text-[#00D1FF] group-hover:scale-110 transition-transform">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif italic text-[#F5F5F0] text-base group-hover:text-[#00D1FF] transition-colors">
              Synastry Radar
            </h3>
            <p className="text-xs text-[#F5F5F0]/60 mt-1 leading-relaxed">
              Social matching engine for couples, friends & co-founders. Drives viral K-Factor = 1.42.
            </p>
          </div>
        </div>

        <div
          onClick={onExploreDemo}
          className="p-5 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/10 hover:border-[#00D1FF]/50 transition-all cursor-pointer group space-y-3"
        >
          <div className="w-10 h-10 rounded-md bg-[#00D1FF]/10 border border-[#00D1FF]/30 flex items-center justify-center text-[#00D1FF] group-hover:scale-110 transition-transform">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif italic text-[#F5F5F0] text-base group-hover:text-[#00D1FF] transition-colors">
              AstroVerse Guilds
            </h3>
            <p className="text-xs text-[#F5F5F0]/60 mt-1 leading-relaxed">
              1-to-many live audio circles hosted by astrologers, boosting hourly earnings by 5x.
            </p>
          </div>
        </div>

        <div
          onClick={onExploreDemo}
          className="p-5 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/10 hover:border-[#00D1FF]/50 transition-all cursor-pointer group space-y-3"
        >
          <div className="w-10 h-10 rounded-md bg-[#00D1FF]/10 border border-[#00D1FF]/30 flex items-center justify-center text-[#00D1FF] group-hover:scale-110 transition-transform">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif italic text-[#F5F5F0] text-base group-hover:text-[#00D1FF] transition-colors">
              Gemini 3.6 Flash
            </h3>
            <p className="text-xs text-[#F5F5F0]/60 mt-1 leading-relaxed">
              Server-side AI chart reader funneling high-intent seekers to 1-on-1 human astrologers.
            </p>
          </div>
        </div>

        <div
          onClick={onExploreDemo}
          className="p-5 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/10 hover:border-[#00D1FF]/50 transition-all cursor-pointer group space-y-3"
        >
          <div className="w-10 h-10 rounded-md bg-[#00D1FF]/10 border border-[#00D1FF]/30 flex items-center justify-center text-[#00D1FF] group-hover:scale-110 transition-transform">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif italic text-[#F5F5F0] text-base group-hover:text-[#00D1FF] transition-colors">
              Karma Streaks
            </h3>
            <p className="text-xs text-[#F5F5F0]/60 mt-1 leading-relaxed">
              Duolingo-style daily habit formation engine increasing D30 retention from 8% to 32%.
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="p-6 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
        <div>
          <p className="text-3xl font-serif italic text-[#F5F5F0]">32.4%</p>
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#F5F5F0]/50 mt-1">D30 Retention Target</p>
        </div>
        <div>
          <p className="text-3xl font-serif italic text-[#00D1FF]">1.42</p>
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#F5F5F0]/50 mt-1">Viral K-Factor</p>
        </div>
        <div>
          <p className="text-3xl font-serif italic text-[#F5F5F0]">5.0x</p>
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#F5F5F0]/50 mt-1">Astrologer Revenue Lift</p>
        </div>
        <div>
          <p className="text-3xl font-serif italic text-[#00D1FF]">$14.2M</p>
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#F5F5F0]/50 mt-1">Year 1 Projected ARR</p>
        </div>
      </div>
    </div>
  );
};
