// src/components/proto/PremiumUpgradeView.tsx
import React from "react";
import { Crown, CheckCircle2, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { UserProfile } from "../../types";

interface PremiumUpgradeViewProps {
  currentUser: UserProfile;
  onUpgrade: (tier: string) => void;
}

export const PremiumUpgradeView: React.FC<PremiumUpgradeViewProps> = ({ currentUser, onUpgrade }) => {
  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 text-center space-y-3 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold border border-amber-400/30">
          <Crown className="w-3.5 h-3.5" />
          <span>ASTROVERSE MEMBERSHIP TIERS</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white">Unlock Unlimited Synastry & Gemini AI Orbit</h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Upgrade your cosmic pass to access unlimited partner matching, daily audio transits & VIP guild priority.
        </p>
      </div>

      {/* Tier Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AstroVerse Gold */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-700/50 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                AstroVerse Gold
              </span>
              <span className="text-xs text-slate-400 font-medium">Most Popular</span>
            </div>

            <div className="space-y-1">
              <p className="text-3xl font-black text-white">₹499 <span className="text-xs font-medium text-slate-400">/ month</span></p>
              <p className="text-xs text-slate-300">Perfect for daily self-awareness & relationship synastry.</p>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Unlimited Synastry Compatibility Checks</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Daily Gemini 3.6 Audio Transit Guidance</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>500 Bonus Karma Points Every Month</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Aesthetic Vibe Cards Export (HD)</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => onUpgrade("AstroVerse Gold")}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-xs shadow-md hover:opacity-95 transition-all"
          >
            Upgrade to Gold (₹499/mo)
          </button>
        </div>

        {/* AstroVerse Cosmic Diamond */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950 border border-amber-400/60 space-y-6 shadow-2xl relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/40">
                Cosmic Diamond VIP
              </span>
              <span className="text-xs text-amber-300 font-extrabold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> VIP Status
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-3xl font-black text-white">₹1,299 <span className="text-xs font-medium text-slate-400">/ month</span></p>
              <p className="text-xs text-slate-300">Complete VIP experience with free 1:1 call credits.</p>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Everything in Gold + Unlimited Gemini AI Orbit</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>₹500 Monthly Astrologer 1-on-1 Call Credit</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>VIP Priority Stage Mic in AstroVerse Guilds</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>B2B Team Synergy & Founder Muhurat Access</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => onUpgrade("AstroVerse Cosmic Diamond")}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-purple-500 to-indigo-400 text-slate-950 font-bold text-xs shadow-lg hover:opacity-95 transition-all"
          >
            Upgrade to Cosmic Diamond VIP
          </button>
        </div>
      </div>
    </div>
  );
};
