// src/components/proto/DashboardView.tsx
import React, { useState } from "react";
import { Sparkles, Play, Pause, Volume2, Compass, HeartHandshake, Bot, Users, Flame, RefreshCw, AlertCircle, ArrowRight } from "lucide-react";
import { UserProfile } from "../../types";
import { sampleDailyTransits } from "../../data/astrologyData";
import { fetchDailyTransit } from "../../services/api";
import { PrototypeScreenId } from "../Sidebar";

interface DashboardViewProps {
  currentUser: UserProfile;
  onNavigate: (screen: PrototypeScreenId) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ currentUser, onNavigate }) => {
  const [transit, setTransit] = useState(sampleDailyTransits[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshTransit = async () => {
    setIsRefreshing(true);
    const data = await fetchDailyTransit(currentUser.sunSign);
    setTransit({
      id: "tr_live",
      date: "Live Ephemeris Reading",
      headline: data.headline || transit.headline,
      vibeRating: data.vibeRating || "9.5/10",
      audioDuration: "1:30",
      audioScript: data.audioScript || transit.audioScript,
      keyTransit: "Jupiter in Cancer Trine " + currentUser.sunSign + " Sun",
      moonPhase: "Waxing Moon (Virgo)",
      focusAreas: data.focusAreas || ["Career Growth", "Deep Synastry", "Intuitive Timing"],
      cautionNote: data.caution || "Rahu Kaal window: 4:30 PM - 5:15 PM"
    });
    setIsRefreshing(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              {transit.date}
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-purple-300 font-medium">Moon in Virgo ♍</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">
            Welcome back, {currentUser.name} ✨
          </h2>
          <p className="text-xs text-slate-300">
            Sun in <strong className="text-amber-300">{currentUser.sunSign}</strong> • Moon in{" "}
            <strong className="text-indigo-300">{currentUser.moonSign}</strong> • Ascendant in{" "}
            <strong className="text-purple-300">{currentUser.ascendantSign}</strong>
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-950/80 p-3 rounded-2xl border border-purple-800/40">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-400 to-purple-600 p-0.5 shadow-md">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-black text-amber-300 text-sm">
              {transit.vibeRating}
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Cosmic Vibe Score</span>
            <p className="text-xs font-bold text-slate-200">High Harmonious Momentum</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Daily Transit Loop & Interactive Ephemeris */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): Audio Transit Guidance */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-950 border border-purple-800 flex items-center justify-center text-amber-400">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-100 text-base">Daily Transit Audio Guidance</h3>
            </div>
            <button
              onClick={handleRefreshTransit}
              disabled={isRefreshing}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>Refresh AI Transit</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-purple-900/40 space-y-3">
            <h4 className="text-sm font-bold text-amber-300">{transit.headline}</h4>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              "{transit.audioScript}"
            </p>

            {/* Audio Player Controls */}
            <div className="pt-2 flex items-center gap-4 bg-purple-950/60 p-3 rounded-xl border border-purple-800/40">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 flex items-center justify-center font-bold hover:scale-105 transition-all shadow-md"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>

              <div className="flex-1 space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>{isPlaying ? "0:42" : "0:00"}</span>
                  <span className="flex items-center gap-1 text-purple-300">
                    <Volume2 className="w-3 h-3" />
                    <span>Gemini Audio Guidance ({transit.audioDuration})</span>
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r from-amber-400 to-purple-500 transition-all ${isPlaying ? "w-1/2" : "w-0"}`} />
                </div>
              </div>
            </div>
          </div>

          {/* Focus Areas & Cautions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-900/30 space-y-2">
              <span className="font-semibold text-emerald-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> High Energy Focus
              </span>
              <ul className="space-y-1 text-slate-300">
                {transit.focusAreas.map((f, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-900/30 space-y-2">
              <span className="font-semibold text-amber-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Planetary Caution
              </span>
              <p className="text-slate-300 text-xs leading-relaxed">{transit.cautionNote}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Planetary Transit Ephemeris & Shortcuts */}
        <div className="space-y-6">
          {/* Planetary Alignment Index Card */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-4 shadow-xl">
            <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Today's Planetary Positions</span>
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-300 font-medium">☉ Sun</span>
                <span className="text-amber-300 font-bold">Leo 07° 12'</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-300 font-medium">☽ Moon</span>
                <span className="text-indigo-300 font-bold">Virgo 18° 45'</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-300 font-medium">♃ Jupiter</span>
                <span className="text-emerald-300 font-bold">Cancer 14° 02'</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-300 font-medium">☿ Mercury</span>
                <span className="text-purple-300 font-bold">Leo 22° 10'</span>
              </div>
            </div>
          </div>

          {/* Quick Action Flywheel */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-3 shadow-xl">
            <h3 className="font-bold text-slate-100 text-sm">Quick Cosmic Actions</h3>

            <button
              onClick={() => onNavigate("synastry")}
              className="w-full p-3 rounded-xl bg-purple-950/80 hover:bg-purple-900/80 border border-purple-700/50 text-slate-100 text-xs font-semibold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-amber-400" />
                <span>Calculate Partner Synastry</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              onClick={() => onNavigate("ai_orbit")}
              className="w-full p-3 rounded-xl bg-purple-950/80 hover:bg-purple-900/80 border border-purple-700/50 text-slate-100 text-xs font-semibold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-purple-400" />
                <span>Ask Gemini AI Companion</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              onClick={() => onNavigate("guilds")}
              className="w-full p-3 rounded-xl bg-purple-950/80 hover:bg-purple-900/80 border border-purple-700/50 text-slate-100 text-xs font-semibold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-400" />
                <span>Join Live Audio Guild</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
