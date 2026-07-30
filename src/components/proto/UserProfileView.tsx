// src/components/proto/UserProfileView.tsx
import React, { useState } from "react";
import { Layers, Crown, Sparkles, MapPin, Calendar, Clock, Flame, Coins, Radio, BookOpen, CheckCircle2, Star, Send, Loader2 } from "lucide-react";
import { UserProfile } from "../../types";

interface UserProfileViewProps {
  currentUser: UserProfile;
}

interface PlanetaryPlacement {
  id: string;
  planet: string;
  symbol: string;
  sign: string;
  degree: string;
  house: string;
  element: "Fire" | "Earth" | "Air" | "Water";
  dignity: string;
  note: string;
  interpretation: string;
  transitActive: string;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({ currentUser }) => {
  const [activePlacementId, setActivePlacementId] = useState<string>("sun");
  const [transitOverlayMode, setTransitOverlayMode] = useState<"natal" | "daily" | "weekly" | "monthly">("daily");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);

  // Experience Reflection Journal State
  const [journalText, setJournalText] = useState("");
  const [journalRating, setJournalRating] = useState(5);
  const [journalTag, setJournalTag] = useState("Sun-Jupiter Transit");
  const [journalLogs, setJournalLogs] = useState([
    {
      id: "j1",
      date: "Today, 2:15 PM",
      tag: "Mars in 7th House Transit",
      content: "Experienced a high-energy breakthrough during the executive strategy meeting. Kept calm under pressure as predicted by Mars alignment.",
      rating: 5,
    },
    {
      id: "j2",
      date: "Yesterday",
      tag: "Moon in 5th House Transit",
      content: "Unusually creative mood in the evening; wrote down 3 new product concepts.",
      rating: 4,
    }
  ]);

  const placements: PlanetaryPlacement[] = [
    {
      id: "sun",
      planet: "Sun",
      symbol: "☉",
      sign: currentUser.sunSign,
      degree: "14° 22'",
      house: "9th House",
      element: "Fire",
      dignity: "Exalted Alignment",
      note: "Core Identity & Cosmic Purpose",
      interpretation: "Your Sun in the 9th House drives an unending thirst for higher philosophy, strategic vision, and global network expansion.",
      transitActive: "Transit Jupiter Conjunct Natal Sun: Major expansion of influence and public recognition during this 3-week window."
    },
    {
      id: "moon",
      planet: "Moon",
      symbol: "☽",
      sign: currentUser.moonSign,
      degree: "08° 10'",
      house: "5th House",
      element: "Water",
      dignity: "Domicile Harmony",
      note: "Emotional Subconscious & Intuition",
      interpretation: "The Moon in the 5th House bestows deep intuitive creativity, passion for expressive storytelling, and romantic idealism.",
      transitActive: "Transit Venus Trine Natal Moon: Emotional harmony and spontaneous creative breakthroughs expected today."
    },
    {
      id: "ascendant",
      planet: "Ascendant",
      symbol: "⎌",
      sign: currentUser.ascendantSign,
      degree: "22° 45'",
      house: "1st House",
      element: "Air",
      dignity: "Ascendant Ruler",
      note: "Outer Aura, First Impression & Vibe",
      interpretation: "Your Ascendant sets an magnetic, intellectual, and commanding presence in group dynamics and executive pitch settings.",
      transitActive: "Transit Mercury Sextile Ascendant: Superior mental clarity, quick wit, and persuasive speech during presentations."
    },
    {
      id: "mars",
      planet: "Mars",
      symbol: "♂",
      sign: "Leo",
      degree: "19° 04'",
      house: "7th House",
      element: "Fire",
      dignity: "Great Friend",
      note: "Romantic Drive & Negotiation Passion",
      interpretation: "Mars in Leo in the 7th House fuels high-stakes partnership execution and bold leadership in collaborative ventures.",
      transitActive: "Transit Saturn Opposition Natal Mars: Practice patience during deal negotiations; avoid impulsive confrontations."
    },
    {
      id: "venus",
      planet: "Venus",
      symbol: "♀",
      sign: "Libra",
      degree: "02° 30'",
      house: "9th House",
      element: "Air",
      dignity: "Own House (Swakshetra)",
      note: "Aesthetics, Values & Synastry Magnetism",
      interpretation: "Venus in Libra bestows refined aesthetic judgment, harmony-seeking relationship dynamics, and elegant taste.",
      transitActive: "Transit Rahu Trine Natal Venus: Sudden magnetic social opportunities and high-converting personal branding."
    },
    {
      id: "jupiter",
      planet: "Jupiter",
      symbol: "♃",
      sign: "Cancer",
      degree: "14° 02'",
      house: "6th House",
      element: "Water",
      dignity: "Exalted (Uccha)",
      note: "Spiritual Wisdom & Karmic Protection",
      interpretation: "Exalted Jupiter in Cancer provides ultimate protection against financial setbacks and grants deep wisdom in problem-solving.",
      transitActive: "Transit Sun Trine Natal Jupiter: Peak luck window for pitches, investments, and contract negotiations."
    }
  ];

  const selectedPlacement = placements.find((p) => p.id === activePlacementId) || placements[0];

  const handleGenerateAiInsights = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      setAiInsight(
        `Gemini 3.6 Flash Transit Synthesis for ${currentUser.name}:\n\n` +
        `• Active High-Impact Transit: Transit Jupiter is currently conjunct your Natal Sun in the 9th House while Transit Mercury sextiles your Ascendant.\n` +
        `• Strategic Career Advice: Peak 14-day window for high-stakes pitching, investor closing, and viral product launches. Your strategic clarity is amplified by 3.4x.\n` +
        `• Relationship & Synastry Focus: Venus in own sign Libra ensures smooth negotiation with co-founders and partners, provided you maintain active listening during Mars-Saturn friction.`
      );
      setIsGeneratingAi(false);
    }, 1200);
  };

  const handleAddJournalEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalText.trim()) return;

    const newLog = {
      id: `j_${Date.now()}`,
      date: "Just now",
      tag: journalTag,
      content: journalText,
      rating: journalRating,
    };

    setJournalLogs([newLog, ...journalLogs]);
    setJournalText("");
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto text-[#F5F5F0]">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.03] border border-[#F5F5F0]/15 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-24 h-24 rounded-2xl object-cover ring-2 ring-[#00D1FF] shadow-2xl shrink-0"
          />
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#00D1FF] bg-[#00D1FF]/10 px-2.5 py-0.5 rounded-xs border border-[#00D1FF]/30 font-bold">
                Cosmic Blueprint ID: #ASTRO-{currentUser.dob.replace(/[^0-9]/g, "")}
              </span>
            </div>

            <h2 className="text-3xl font-serif italic font-light text-[#F5F5F0]">{currentUser.name}</h2>
            <p className="text-xs text-[#F5F5F0]/70 font-light italic">{currentUser.bio}</p>

            <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-xs font-mono text-[#F5F5F0]/60 pt-1">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#00D1FF]" /> {currentUser.dob}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#00D1FF]" /> {currentUser.tob}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#00D1FF]" /> {currentUser.pob}
              </span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#F5F5F0]/15 text-center font-mono">
          <div>
            <span className="text-[9px] uppercase tracking-widest text-[#F5F5F0]/50 block">Cosmic Streak</span>
            <span className="text-lg font-bold text-[#00D1FF] flex items-center justify-center gap-1 mt-0.5">
              <Flame className="w-4 h-4 fill-[#00D1FF]" /> {currentUser.streakDays} Days
            </span>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-widest text-[#F5F5F0]/50 block">Karma Balance</span>
            <span className="text-lg font-bold text-[#F5F5F0] flex items-center justify-center gap-1 mt-0.5">
              <Coins className="w-4 h-4 text-[#00D1FF]" /> {currentUser.karmaPoints} KP
            </span>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-widest text-[#F5F5F0]/50 block">Vedic Nakshatra</span>
            <span className="text-lg font-bold text-[#00D1FF] mt-0.5 block">{currentUser.nakshatra}</span>
          </div>
        </div>
      </div>

      {/* Feature Section 1: Interactive Birth Chart & Planetary Wheel */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/15 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#F5F5F0]/15 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] text-[#00D1FF] uppercase font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive Birth Chart & Transit Overlays</span>
            </div>
            <h3 className="text-2xl font-serif italic text-[#F5F5F0] mt-1">
              Natal Celestial Wheel & Transit Layers
            </h3>
          </div>

          {/* Transit Time Horizon Selector */}
          <div className="flex items-center gap-1 bg-[#050505] p-1 rounded-sm border border-[#F5F5F0]/20 text-xs font-mono uppercase tracking-wider">
            <button
              onClick={() => setTransitOverlayMode("natal")}
              className={`px-3 py-1.5 rounded-xs transition-all ${
                transitOverlayMode === "natal" ? "bg-[#F5F5F0] text-[#050505] font-bold" : "text-[#F5F5F0]/60 hover:text-[#F5F5F0]"
              }`}
            >
              Natal
            </button>
            <button
              onClick={() => setTransitOverlayMode("daily")}
              className={`px-3 py-1.5 rounded-xs transition-all ${
                transitOverlayMode === "daily" ? "bg-[#00D1FF] text-[#050505] font-bold" : "text-[#F5F5F0]/60 hover:text-[#F5F5F0]"
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setTransitOverlayMode("weekly")}
              className={`px-3 py-1.5 rounded-xs transition-all ${
                transitOverlayMode === "weekly" ? "bg-[#00D1FF] text-[#050505] font-bold" : "text-[#F5F5F0]/60 hover:text-[#F5F5F0]"
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setTransitOverlayMode("monthly")}
              className={`px-3 py-1.5 rounded-xs transition-all ${
                transitOverlayMode === "monthly" ? "bg-[#00D1FF] text-[#050505] font-bold" : "text-[#F5F5F0]/60 hover:text-[#F5F5F0]"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Visual Birth Chart Stage & Interactive Node Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Circular Celestial Chart Stage */}
          <div className="lg:col-span-1 flex flex-col items-center justify-center p-6 bg-[#050505] rounded-2xl border border-[#F5F5F0]/15 relative">
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-[#F5F5F0]/20 flex items-center justify-center relative shadow-2xl">
              {/* Outer Dashed Orbit */}
              <div className="absolute w-full h-full rounded-full border border-dashed border-[#00D1FF]/40 animate-spin-slow" />
              
              {/* Center Core */}
              <div className="text-center space-y-1">
                <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-[#F5F5F0]/50 block">Ascendant</span>
                <h4 className="text-3xl font-serif italic text-[#F5F5F0]">{currentUser.ascendantSign}</h4>
                <span className="text-[10px] font-mono text-[#00D1FF] uppercase tracking-widest block">
                  {transitOverlayMode.toUpperCase()} TRANSIT ACTIVE
                </span>
              </div>

              {/* Clickable Planetary Nodes around Orbit */}
              {placements.map((p, index) => {
                const angle = (index * (360 / placements.length)) * (Math.PI / 180);
                const radius = 110; // px radius from center
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const isSelected = p.id === activePlacementId;

                return (
                  <button
                    key={p.id}
                    onClick={() => setActivePlacementId(p.id)}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                    className={`absolute w-10 h-10 rounded-full border flex items-center justify-center text-xs font-mono font-bold transition-all ${
                      isSelected
                        ? "bg-[#00D1FF] text-[#050505] border-[#F5F5F0] ring-4 ring-[#00D1FF]/30 scale-125 z-20 shadow-lg"
                        : "bg-[#050505] text-[#F5F5F0] border-[#F5F5F0]/30 hover:border-[#00D1FF] hover:scale-110 z-10"
                    }`}
                    title={`${p.planet} in ${p.sign}`}
                  >
                    <span>{p.symbol}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] font-mono text-[#F5F5F0]/50 uppercase tracking-widest mt-4">
              Click any celestial node to inspect placement
            </p>
          </div>

          {/* Placement Deep Inspector Card */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-6 rounded-2xl bg-[#050505] border border-[#F5F5F0]/20 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F5F0]/15 pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-serif text-[#00D1FF]">{selectedPlacement.symbol}</span>
                  <div>
                    <h4 className="text-xl font-serif italic text-[#F5F5F0]">{selectedPlacement.planet} in {selectedPlacement.sign}</h4>
                    <span className="text-xs font-mono text-[#F5F5F0]/60">{selectedPlacement.house} • {selectedPlacement.degree}</span>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-xs bg-[#00D1FF]/10 text-[#00D1FF] border border-[#00D1FF]/30 text-xs font-mono uppercase font-bold">
                  {selectedPlacement.dignity}
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
                <p className="text-[#F5F5F0]/90 font-light italic">
                  "{selectedPlacement.interpretation}"
                </p>

                {transitOverlayMode !== "natal" && (
                  <div className="p-4 rounded-sm bg-[#00D1FF]/5 border border-[#00D1FF]/30 space-y-1">
                    <div className="flex items-center gap-2 text-[#00D1FF] font-mono font-bold text-xs uppercase tracking-wider">
                      <Radio className="w-3.5 h-3.5 animate-pulse" />
                      <span>{transitOverlayMode.toUpperCase()} TRANSIT OVERLAY EFFECT</span>
                    </div>
                    <p className="text-[#F5F5F0] font-sans text-xs leading-relaxed">
                      {selectedPlacement.transitActive}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Placements Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {placements.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePlacementId(p.id)}
                  className={`px-3 py-1.5 rounded-xs text-xs font-mono transition-all ${
                    p.id === activePlacementId
                      ? "bg-[#F5F5F0] text-[#050505] font-bold"
                      : "bg-[#050505] text-[#F5F5F0]/70 border border-[#F5F5F0]/15 hover:border-[#00D1FF]"
                  }`}
                >
                  {p.symbol} {p.planet}: {p.sign}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section 2: Gemini AI Transit Synthesis */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/15 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] text-[#00D1FF] uppercase font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#00D1FF]" />
              <span>Gemini 3.6 Flash Engine</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif italic text-[#F5F5F0] mt-1">
              Personalized AI Transit Insights
            </h3>
          </div>

          <button
            onClick={handleGenerateAiInsights}
            disabled={isGeneratingAi}
            className="px-5 py-2.5 rounded-xs bg-[#F5F5F0] text-[#050505] font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#00D1FF] transition-all flex items-center gap-2 shrink-0 shadow-md"
          >
            {isGeneratingAi ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#050505]" />
                <span>Synthesizing Transit Matrix...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#050505]" />
                <span>Run Gemini AI Synthesis</span>
              </>
            )}
          </button>
        </div>

        {aiInsight && (
          <div className="p-6 rounded-2xl bg-[#050505] border border-[#00D1FF]/40 space-y-3 animate-fadeIn">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#00D1FF] font-bold block">
              Gemini 3.6 Flash Personal Guidance
            </span>
            <div className="text-xs sm:text-sm text-[#F5F5F0]/90 leading-relaxed whitespace-pre-wrap font-sans">
              {aiInsight}
            </div>
          </div>
        )}
      </div>

      {/* Feature Section 3: Retro-Validation Experience Tracker & Journal */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/15 space-y-6 shadow-xl">
        <div className="border-b border-[#F5F5F0]/15 pb-4">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] text-[#00D1FF] uppercase font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Retro-Validation Mechanism</span>
          </div>
          <h3 className="text-2xl font-serif italic text-[#F5F5F0] mt-1">
            Personal Experience & Prediction Tracker
          </h3>
          <p className="text-xs text-[#F5F5F0]/60 mt-1 font-light italic">
            Log your daily reality against celestial transit forecasts to train your personalized cosmic accuracy score.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleAddJournalEntry} className="p-5 rounded-2xl bg-[#050505] border border-[#F5F5F0]/20 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#F5F5F0]/70 mb-1.5">
                Active Transit Tag
              </label>
              <select
                value={journalTag}
                onChange={(e) => setJournalTag(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xs bg-[#050505] border border-[#F5F5F0]/20 text-xs font-mono text-[#F5F5F0] focus:outline-none focus:border-[#00D1FF]"
              >
                <option value="Sun-Jupiter Transit">Sun-Jupiter Transit (Career Expansion)</option>
                <option value="Mars in 7th House Transit">Mars in 7th House (Negotiation Drive)</option>
                <option value="Moon in 5th House Transit">Moon in 5th House (Creative Intuition)</option>
                <option value="Mercury Sextile Ascendant">Mercury Sextile Ascendant (Communication)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#F5F5F0]/70 mb-1.5">
                Transit Accuracy Rating
              </label>
              <div className="flex items-center gap-2 pt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setJournalRating(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= journalRating ? "text-[#00D1FF] fill-[#00D1FF]" : "text-[#F5F5F0]/20"
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-mono text-[#00D1FF] font-bold ml-2">{journalRating}/5 Stars</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#F5F5F0]/70 mb-1.5">
              Personal Experience Reflection
            </label>
            <textarea
              rows={3}
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              placeholder="Record what actually happened today... (e.g. key decision, mood, breakthrough)"
              className="w-full px-3.5 py-2 rounded-xs bg-[#050505] border border-[#F5F5F0]/20 text-xs font-sans text-[#F5F5F0] focus:outline-none focus:border-[#00D1FF]"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xs bg-[#F5F5F0] text-[#050505] font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#00D1FF] transition-all flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5 text-[#050505]" />
            <span>Log Experience & Calibrate Accuracy</span>
          </button>
        </form>

        {/* Journal Log Feed */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-widest text-[#00D1FF] font-bold">
            Recent Tracked Experience Logs ({journalLogs.length})
          </h4>

          <div className="space-y-3">
            {journalLogs.map((log) => (
              <div key={log.id} className="p-4 rounded-2xl bg-[#050505] border border-[#F5F5F0]/15 space-y-2 text-xs">
                <div className="flex justify-between items-center border-b border-[#F5F5F0]/10 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-xs bg-[#00D1FF]/10 text-[#00D1FF] border border-[#00D1FF]/30 font-mono text-[10px]">
                      {log.tag}
                    </span>
                    <span className="text-[#F5F5F0]/50 font-mono text-[10px]">{log.date}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {[...Array(log.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-[#00D1FF] fill-[#00D1FF]" />
                    ))}
                  </div>
                </div>

                <p className="text-[#F5F5F0]/80 font-sans leading-relaxed">{log.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

