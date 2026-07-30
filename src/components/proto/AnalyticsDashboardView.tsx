// src/components/proto/AnalyticsDashboardView.tsx
import React from "react";
import { BarChart3, TrendingUp, Users, DollarSign, Share2, ShieldCheck, ArrowUpRight } from "lucide-react";

export const AnalyticsDashboardView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>INVESTOR & GROWTH METRICS DASHBOARD</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">AstroLive Growth & Unit Economics</h2>
          <p className="text-xs text-slate-300">
            Real-time projection model demonstrating how AstroVerse solves acquisition, retention & monetization bottlenecks.
          </p>
        </div>

        <span className="text-xs font-bold text-amber-300 bg-slate-950 p-3 rounded-2xl border border-purple-800/40">
          Target ARR: $14.2 Million (₹118 Cr)
        </span>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-900/40 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">D30 Retention Rate</span>
          <p className="text-2xl font-black text-amber-300">32.4%</p>
          <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-0.5">
            <ArrowUpRight className="w-3 h-3" /> Up from 8.2% baseline
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-900/40 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Viral K-Factor</span>
          <p className="text-2xl font-black text-purple-300">1.42</p>
          <span className="text-[10px] text-purple-300 font-semibold">Self-sustaining organic loop</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-900/40 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Customer LTV</span>
          <p className="text-2xl font-black text-indigo-300">₹4,250</p>
          <span className="text-[10px] text-emerald-400 font-semibold">4x LTV:CAC Ratio</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-900/40 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Astrologer Hourly ARPU</span>
          <p className="text-2xl font-black text-emerald-300">₹2,850/hr</p>
          <span className="text-[10px] text-emerald-400 font-semibold">5x via Guild Circles</span>
        </div>
      </div>

      {/* Projections Table */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-4 shadow-xl">
        <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-amber-400" />
          <span>6-Month vs 1-Year Financial Projections</span>
        </h3>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-purple-900/40 text-slate-400">
                <th className="py-2.5 px-3">Metric</th>
                <th className="py-2.5 px-3">Baseline AstroLive</th>
                <th className="py-2.5 px-3">AstroVerse Month 6</th>
                <th className="py-2.5 px-3 text-amber-300">AstroVerse Month 12</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950 text-slate-200">
              <tr>
                <td className="py-3 px-3 font-semibold">Monthly Active Users (MAU)</td>
                <td className="py-3 px-3 text-slate-400">180,000</td>
                <td className="py-3 px-3">850,000</td>
                <td className="py-3 px-3 font-bold text-amber-300">2,400,000</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold">D30 Retention</td>
                <td className="py-3 px-3 text-slate-400">8.2%</td>
                <td className="py-3 px-3">24.5%</td>
                <td className="py-3 px-3 font-bold text-amber-300">32.4%</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold">Paid Conversion Rate</td>
                <td className="py-3 px-3 text-slate-400">3.1%</td>
                <td className="py-3 px-3">7.8%</td>
                <td className="py-3 px-3 font-bold text-amber-300">11.2%</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold">Annual Run Rate (ARR)</td>
                <td className="py-3 px-3 text-slate-400">$1.8M</td>
                <td className="py-3 px-3">$5.4M</td>
                <td className="py-3 px-3 font-bold text-emerald-400">$14.2M (₹118 Cr)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
