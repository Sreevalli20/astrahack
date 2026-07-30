// src/components/proto/SettingsView.tsx
import React, { useState } from "react";
import { Settings, ShieldCheck, Cpu, Bell, CheckCircle2 } from "lucide-react";

export const SettingsView: React.FC = () => {
  const [ephemeris, setEphemeris] = useState("Lahiri Sidereal (Vedic)");
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/80 border border-purple-500/40 text-purple-300 text-xs font-semibold">
            <Settings className="w-3.5 h-3.5 text-amber-400" />
            <span>EPHEMERIS & SYSTEM PREFERENCES</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">AstroVerse Settings</h2>
          <p className="text-xs text-slate-300">
            Configure astrological calculation engines, AI models & security protocols.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-6 shadow-xl">
        {/* Ephemeris Mode */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-200">Ayanamsa Calculation Engine</label>
          <select
            value={ephemeris}
            onChange={(e) => setEphemeris(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-xs"
          >
            <option>Lahiri Chitrapaksha Sidereal (Vedic Jyotish Standard)</option>
            <option>Western Tropical Placidus (Modern Astro Standard)</option>
            <option>Raman Ayanamsa</option>
            <option>KP System (Krishnamurti Padhdhati)</option>
          </select>
        </div>

        {/* Server AI Status */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-purple-900/40 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-purple-400" /> Server-side AI Status
            </span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Gemini 3.6 Flash Active
            </span>
          </div>
          <p className="text-slate-400 text-[11px]">
            API Key securely hidden on server-side Express API. Client-side key leakage prevented.
          </p>
        </div>

        {/* Push Notifications Toggle */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-purple-900/40 text-xs">
          <div>
            <span className="font-bold text-slate-200 block">Daily Transit Push Alerts</span>
            <span className="text-slate-400 text-[11px]">Receive daily audio transit alerts at 8:00 AM</span>
          </div>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5 accent-purple-600 rounded cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
