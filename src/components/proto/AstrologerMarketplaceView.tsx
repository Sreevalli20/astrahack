// src/components/proto/AstrologerMarketplaceView.tsx
import React, { useState } from "react";
import { Video, Star, Phone, MessageSquare, ShieldCheck, Sparkles, Filter, CheckCircle2 } from "lucide-react";
import { sampleAstrologers } from "../../data/astrologyData";
import { PrototypeScreenId } from "../Sidebar";

interface AstrologerMarketplaceViewProps {
  onNavigate: (screen: PrototypeScreenId) => void;
  onSelectAstrologerForCall: (astro: any) => void;
}

export const AstrologerMarketplaceView: React.FC<AstrologerMarketplaceViewProps> = ({
  onNavigate,
  onSelectAstrologerForCall,
}) => {
  const [filter, setFilter] = useState("All");

  const filtered = sampleAstrologers.filter((a) => {
    if (filter === "Vedic") return a.specialities.some((s) => s.includes("Vedic"));
    if (filter === "Love") return a.specialities.some((s) => s.includes("Love") || s.includes("Tarot"));
    if (filter === "Live Now") return a.isLive;
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>VERIFIED ASTROLOGER DIRECTORY • 1-ON-1 CONSULTATIONS</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Connect with Top Astrologers</h2>
          <p className="text-xs text-slate-300">
            High-intent 1-on-1 audio/video consultations for complex birth chart rectification & remedies.
          </p>
        </div>

        <button
          onClick={() => onNavigate("guilds")}
          className="px-4 py-2.5 rounded-xl bg-purple-900/80 hover:bg-purple-800 text-amber-300 border border-purple-600/50 text-xs font-semibold transition-all flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>View 1-to-Many Live Guilds</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {["All", "Live Now", "Vedic", "Love"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              filter === tab
                ? "bg-purple-600 text-white shadow-md shadow-purple-900/30"
                : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Astrologers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((astro) => (
          <div
            key={astro.id}
            className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 hover:border-purple-600/60 transition-all space-y-4 shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={astro.avatar} alt={astro.name} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-purple-600/40" />
                    {astro.isLive && (
                      <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-[9px] font-extrabold text-slate-950 uppercase tracking-wider ring-2 ring-slate-950">
                        LIVE
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100 text-base flex items-center gap-1.5">
                      <span>{astro.name}</span>
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
                    </h3>
                    <p className="text-xs text-amber-300 font-medium">{astro.title}</p>
                    <p className="text-[11px] text-slate-400">{astro.experienceYears} Years Exp • {astro.languages.join(", ")}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 text-amber-400 font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{astro.rating}</span>
                    <span className="text-slate-500 font-normal">({astro.reviewsCount})</span>
                  </div>
                  <span className="text-xs font-black text-slate-200 block mt-1">₹{astro.perMinuteRate}/min</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                "{astro.bio}"
              </p>

              {/* Specialities Tags */}
              <div className="flex flex-wrap gap-1.5">
                {astro.specialities.map((s, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/50"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  onSelectAstrologerForCall(astro);
                  onNavigate("live_call");
                }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                <Video className="w-4 h-4 text-slate-950" />
                <span>Start Video / Audio Call</span>
              </button>

              <button
                onClick={() => {
                  onSelectAstrologerForCall(astro);
                  onNavigate("live_call");
                }}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-all flex items-center justify-center"
              >
                <MessageSquare className="w-4 h-4 text-purple-300" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
