// src/components/proto/NotificationsView.tsx
import React from "react";
import { Bell, HeartHandshake, Sparkles, ShieldAlert, Radio } from "lucide-react";

export const NotificationsView: React.FC = () => {
  const notifications = [
    { title: "Synastry Match Alert", body: "Karan accepted your Synastry Challenge! You have a 92% Soulbound Water Trine.", time: "10 mins ago", icon: HeartHandshake, color: "text-amber-400" },
    { title: "Daily Audio Guidance Ready", body: "Jupiter Trine Natal Sun: Today brings high confidence for career moves.", time: "2 hours ago", icon: Sparkles, color: "text-purple-400" },
    { title: "AstroVerse Guild Going Live", body: "Dr. Sunita started 'Venus Synastry & Twin Flames Q&A'. 384 listening!", time: "4 hours ago", icon: Radio, color: "text-emerald-400" },
    { title: "Transit Warning", body: "Mercury Retrograde shadow phase begins in 48 hours. Review contracts.", time: "Yesterday", icon: ShieldAlert, color: "text-amber-500" }
  ];

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/80 border border-purple-500/40 text-purple-300 text-xs font-semibold">
            <Bell className="w-3.5 h-3.5 text-amber-400" />
            <span>SMART PUSH NOTIFICATION ENGINE</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Cosmic Alert Center</h2>
          <p className="text-xs text-slate-300">
            Personalized push notifications triggered by real-time planetary ephemeris transits.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-3 shadow-xl">
        {notifications.map((n, idx) => {
          const Icon = n.icon;
          return (
            <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-purple-900/30 flex items-start gap-3.5 text-xs">
              <div className="w-9 h-9 rounded-xl bg-purple-950 border border-purple-800/60 flex items-center justify-center shrink-0">
                <Icon className={`w-4 h-4 ${n.color}`} />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-100">{n.title}</h4>
                  <span className="text-[10px] text-slate-500">{n.time}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{n.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
