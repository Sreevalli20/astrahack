// src/components/proto/VibeCardsView.tsx
import React, { useState } from "react";
import { Share2, Sparkles, Download, Copy, CheckCircle2, HeartHandshake, Crown } from "lucide-react";
import { UserProfile } from "../../types";

interface VibeCardsViewProps {
  currentUser: UserProfile;
}

export const VibeCardsView: React.FC<VibeCardsViewProps> = ({ currentUser }) => {
  const [theme, setTheme] = useState<"obsidian" | "golden" | "nebula">("nebula");
  const [copied, setCopied] = useState(false);

  const themeStyles = {
    obsidian: "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-purple-900/60 text-slate-100",
    golden: "bg-gradient-to-br from-amber-950 via-slate-950 to-amber-900/60 border-amber-500/50 text-amber-100",
    nebula: "bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 border-purple-500/50 text-purple-100",
  };

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold border border-amber-400/30">
            <Share2 className="w-3.5 h-3.5" />
            <span>VIRAL GROWTH ENGINE #2 • AESTHETIC VIBE CARDS</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Cosmic Vibe Card Generator</h2>
          <p className="text-xs text-slate-300">
            Spotify Wrapped style aesthetic cards designed for Instagram Stories, TikTok & WhatsApp sharing.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Column: Controls & Theme Selection */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-6 shadow-xl">
          <h3 className="font-bold text-slate-100 text-sm">Customize Story Theme</h3>

          <div className="space-y-3">
            <label className="block text-xs font-medium text-slate-300">Select Aesthetic Palette</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setTheme("nebula")}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all text-center ${
                  theme === "nebula" ? "bg-purple-900/80 border-amber-400 text-amber-300" : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                Nebula Purple
              </button>
              <button
                onClick={() => setTheme("golden")}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all text-center ${
                  theme === "golden" ? "bg-amber-950/80 border-amber-400 text-amber-300" : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                Golden Dawn
              </button>
              <button
                onClick={() => setTheme("obsidian")}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all text-center ${
                  theme === "obsidian" ? "bg-slate-900 border-amber-400 text-amber-300" : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                Obsidian
              </button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-purple-900/30 text-xs space-y-2">
            <span className="font-bold text-amber-300 block">Viral Loop Mechanism</span>
            <p className="text-slate-300 leading-relaxed">
              When exported, every card includes a unique QR code and short link: <code className="text-purple-300 font-mono">astroverse.io/match/{currentUser.name.toLowerCase().replace(' ', '')}</code>. Friends scanning the link are taken directly to the Synastry Radar challenge!
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCopyLink}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              <Copy className="w-4 h-4 text-slate-950" />
              <span>{copied ? "Link Copied!" : "Copy Instagram Story Link"}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Instagram Story Card Canvas */}
        <div className="flex justify-center">
          <div className={`w-80 h-[520px] rounded-[36px] p-6 border shadow-2xl flex flex-col justify-between relative overflow-hidden transition-all ${themeStyles[theme]}`}>
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

            {/* Card Header */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="font-black text-xs tracking-wider uppercase">AstroVerse Daily Vibe</span>
              </div>
              <Crown className="w-4 h-4 text-amber-400" />
            </div>

            {/* Card Body */}
            <div className="space-y-4 z-10 my-auto text-center">
              <img
                src={currentUser.avatar}
                alt=""
                className="w-20 h-20 rounded-full object-cover mx-auto ring-4 ring-amber-400/60 shadow-xl"
              />
              <div>
                <h3 className="text-xl font-extrabold text-white">{currentUser.name}</h3>
                <p className="text-xs text-amber-300 font-semibold mt-0.5">
                  {currentUser.sunSign} Sun • {currentUser.moonSign} Moon
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-purple-500/30 backdrop-blur-md space-y-2 text-left">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">Today's Alignment</span>
                <p className="text-xs text-slate-200 leading-relaxed italic">
                  "Jupiter Trine Natal Sun brings peak magnetic energy for creative moves. 92% Synastry alignment with Water signs."
                </p>
              </div>
            </div>

            {/* Card Footer Viral Watermark */}
            <div className="pt-3 border-t border-purple-500/30 flex items-center justify-between text-[10px] z-10">
              <span className="font-bold text-slate-300">astroverse.io</span>
              <span className="font-bold text-amber-300">Scan to Compare Kundli</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
