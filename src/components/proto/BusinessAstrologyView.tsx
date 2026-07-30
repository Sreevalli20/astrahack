// src/components/proto/BusinessAstrologyView.tsx
import React, { useState } from "react";
import { Briefcase, Sparkles, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";

export const BusinessAstrologyView: React.FC = () => {
  const [founder1, setFounder1] = useState("Rohan (CEO)");
  const [founder2, setFounder2] = useState("Vikram (CTO)");
  const [analyzed, setAnalyzed] = useState(true);

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold border border-amber-400/30">
            <Briefcase className="w-3.5 h-3.5" />
            <span>ENTERPRISE B2B ASTROLOGY • FOUNDER & TEAM SYNERGIES</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Founder & Executive Team Synergy</h2>
          <p className="text-xs text-slate-300">
            AstroVerse B2B analyzes Mercury, Saturn & Jupiter alignments across co-founders & leadership teams.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-purple-950 text-amber-300 border border-purple-700/50 text-xs font-bold">
          B2B SaaS Report: ₹24,999 / Team
        </span>
      </div>

      {/* Main Analysis Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950 border border-purple-800/40">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-purple-600 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-black text-amber-300 text-base">
                94%
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">{founder1} & {founder2}</h3>
              <p className="text-xs text-amber-300 font-semibold">Strategic Executive Execution Synergy</p>
            </div>
          </div>

          <button className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs hover:bg-purple-500 transition-all">
            Export B2B PDF Report
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-900/40 space-y-2">
            <span className="font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Operational Strengths
            </span>
            <ul className="space-y-1 text-slate-300">
              <li>• Saturn Sextile Mercury: Long-term operational discipline & clear decision making.</li>
              <li>• Jupiter Conjunction Midheaven: High investor luck during fundraising windows.</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-amber-900/40 space-y-2">
            <span className="font-bold text-amber-400 flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" /> Conflict Resolution Protocol
            </span>
            <p className="text-slate-300">
              Mercury square Mercury aspect requires written documentation during strategic roadmap pivots.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
