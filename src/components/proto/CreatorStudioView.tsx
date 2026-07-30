// src/components/proto/CreatorStudioView.tsx
import React from "react";
import { Award, DollarSign, Users, Radio, TrendingUp, BarChart3, Plus, Sparkles } from "lucide-react";

export const CreatorStudioView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/80 border border-purple-500/40 text-amber-300 text-xs font-semibold">
            <Award className="w-3.5 h-3.5" />
            <span>ASTROLOGER CREATOR ECONOMY • MONETIZATION HUB</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Astrologer Creator Studio</h2>
          <p className="text-xs text-slate-300">
            Empowering astrologers with Substack-style recurring subscriptions, live audio guilds & report sales.
          </p>
        </div>

        <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center gap-2">
          <Plus className="w-4 h-4 text-slate-950" />
          <span>Host New Guild Circle</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-900/40 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Monthly Revenue</span>
          <p className="text-2xl font-black text-amber-300">₹1,84,500</p>
          <span className="text-[10px] text-emerald-400 font-semibold">+38% vs last month</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-900/40 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Guild Subscribers</span>
          <p className="text-2xl font-black text-purple-300">2,410</p>
          <span className="text-[10px] text-purple-400 font-semibold">Active Guild Members</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-900/40 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">1:1 Call Earnings</span>
          <p className="text-2xl font-black text-indigo-300">₹62,000</p>
          <span className="text-[10px] text-slate-400 font-semibold">22 Consult Hours</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-900/40 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Guild Tipping</span>
          <p className="text-2xl font-black text-emerald-300">₹42,500</p>
          <span className="text-[10px] text-emerald-400 font-semibold">From Live Audio Rooms</span>
        </div>
      </div>

      {/* Creator Tools & Content Publishing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-4 shadow-xl">
          <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
            <Radio className="w-4 h-4 text-amber-400" />
            <span>Schedule Guild Live Circle</span>
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Guild Topic Title</label>
              <input
                type="text"
                defaultValue="Venus Transit in 7th House: Twin Flame Synastry Q&A"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-medium mb-1">Entry Ticket Price</label>
              <select className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100">
                <option>Free for Guild Members (Micro-tipping Enabled)</option>
                <option>₹99 Special Event Ticket</option>
              </select>
            </div>
            <button className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold transition-all">
              Broadcast Guild Notification
            </button>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-4 shadow-xl">
          <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span>Monetization Stream Breakdown</span>
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
              <span>Guild Monthly Subscriptions</span>
              <span className="font-bold text-amber-300">48% of Income</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
              <span>1:1 Video Consultations</span>
              <span className="font-bold text-purple-300">32% of Income</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
              <span>Paid Kundli Chart Reports</span>
              <span className="font-bold text-indigo-300">20% of Income</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
