// src/components/proto/RelationshipRoomView.tsx
import React from "react";
import { ShieldCheck, Heart, AlertCircle, Sparkles } from "lucide-react";

export const RelationshipRoomView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-400/20 text-red-300 text-xs font-semibold border border-red-400/30">
            <Heart className="w-3.5 h-3.5 fill-red-400 text-red-400" />
            <span>COUPLE'S HARMONY ROOM • TRANSIT WARNING SYSTEM</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Ananya & Karan's Cosmic Room</h2>
          <p className="text-xs text-slate-300">
            Shared sanctuary for couples to track real-time Venus transits & prevent communication friction.
          </p>
        </div>

        <span className="text-xs font-extrabold text-emerald-300 bg-slate-950 p-3 rounded-2xl border border-purple-800/40">
          Current Harmony: 92% (High Resonance)
        </span>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-4 shadow-xl">
        <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-400" />
          <span>Active Transit Warning & Communication Guidance</span>
        </h3>

        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 space-y-2 text-xs">
          <span className="font-bold text-amber-300 uppercase tracking-wider block">Upcoming Transit Alert: Mercury Square Mars (Tomorrow)</span>
          <p className="text-slate-200 leading-relaxed">
            Tomorrow Mercury squares Karan's natal Mars at 3:15 PM. Expect brief impulsiveness in verbal replies. Actionable protocol: Avoid discussing financial budgets or vacation scheduling during this 3-hour window!
          </p>
        </div>
      </div>
    </div>
  );
};
