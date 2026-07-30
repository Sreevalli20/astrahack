// src/components/proto/SynastryRadarView.tsx
import React, { useState } from "react";
import { HeartHandshake, Sparkles, Share2, Loader2, UserPlus, CheckCircle2, AlertTriangle, MessageSquare, ShieldCheck, Copy, Download, ExternalLink } from "lucide-react";
import { UserProfile } from "../../types";
import { sampleSynastryMatches } from "../../data/astrologyData";
import { fetchSynastryAnalysis } from "../../services/api";

interface SynastryRadarViewProps {
  currentUser: UserProfile;
}

export const SynastryRadarView: React.FC<SynastryRadarViewProps> = ({ currentUser }) => {
  const [selectedMatch, setSelectedMatch] = useState(sampleSynastryMatches[0]);
  const [partnerName, setPartnerName] = useState("Karan Malhotra");
  const [partnerSunSign, setPartnerSunSign] = useState("Cancer");
  const [partnerMoonSign, setPartnerMoonSign] = useState("Pisces");
  const [relationshipType, setRelationshipType] = useState<"Romantic" | "Business Partner" | "Best Friend" | "Co-Founder">("Romantic");
  const [isLoading, setIsLoading] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [shareMode, setShareMode] = useState<"private" | "public">("private");

  // Multi-dimensional sub-scores
  const subScores = {
    emotional: 96,
    intellectual: 88,
    romantic: 94,
    purpose: 91,
  };

  const handleCalculateSynastry = async () => {
    setIsLoading(true);
    const result = await fetchSynastryAnalysis({
      person1: { name: currentUser.name, sunSign: currentUser.sunSign, moonSign: currentUser.moonSign },
      person2: { name: partnerName, sunSign: partnerSunSign, moonSign: partnerMoonSign },
      relationshipType,
    });

    setSelectedMatch({
      id: "syn_custom",
      partnerName,
      partnerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      partnerSunSign: partnerSunSign as any,
      partnerMoonSign: partnerMoonSign as any,
      relationshipType,
      compatibilityScore: result.score || 92,
      harmonyTag: result.chemistryTag || "Cosmic Resonant Match",
      summary: result.summary || "High resonance across emotional and visionary planes.",
      harmonyAspects: result.harmonyPoints || ["Sun Trine Moon warmth & instant trust", "Venus-Mars conjunct magnetic chemistry"],
      frictionAspects: result.frictionPoints || ["Mercury opposition requires active listening during stress"],
    });
    setIsLoading(false);
  };

  const handleShareInvite = () => {
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn text-[#F5F5F0]">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.03] border border-[#F5F5F0]/15 space-y-3 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#00D1FF]/10 text-[#00D1FF] text-[10px] font-mono tracking-[0.2em] uppercase font-bold border border-[#00D1FF]/30">
          <HeartHandshake className="w-3.5 h-3.5" />
          <span>AstroSync • Compatibility System</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-serif italic font-light text-[#F5F5F0]">
          AstroSync Chart Comparison & Synastry
        </h2>
        <p className="text-xs sm:text-sm text-[#F5F5F0]/70 max-w-2xl font-light italic">
          Compare birth charts with partners, co-founders, and friends. Generate multi-dimensional compatibility scores, synergistic aspect breakdowns, and personalized relationship navigation advice.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (1 col): Synastry Calculator Input & Preset Matches */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/15 space-y-4 shadow-xl">
            <h3 className="font-serif italic text-[#F5F5F0] text-lg flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-[#00D1FF]" />
              <span>Compare AstroSync Charts</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#F5F5F0]/70 font-mono uppercase tracking-wider mb-1">Partner / Friend Name</label>
                <input
                  type="text"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xs bg-[#050505] border border-[#F5F5F0]/20 text-[#F5F5F0] focus:outline-none focus:border-[#00D1FF] font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#F5F5F0]/70 font-mono uppercase tracking-wider mb-1">Sun Sign</label>
                  <select
                    value={partnerSunSign}
                    onChange={(e) => setPartnerSunSign(e.target.value)}
                    className="w-full px-3 py-2 rounded-xs bg-[#050505] border border-[#F5F5F0]/20 text-[#F5F5F0] focus:outline-none focus:border-[#00D1FF] font-mono text-xs"
                  >
                    {["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#F5F5F0]/70 font-mono uppercase tracking-wider mb-1">Moon Sign</label>
                  <select
                    value={partnerMoonSign}
                    onChange={(e) => setPartnerMoonSign(e.target.value)}
                    className="w-full px-3 py-2 rounded-xs bg-[#050505] border border-[#F5F5F0]/20 text-[#F5F5F0] focus:outline-none focus:border-[#00D1FF] font-mono text-xs"
                  >
                    {["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#F5F5F0]/70 font-mono uppercase tracking-wider mb-1">Relationship Context</label>
                <select
                  value={relationshipType}
                  onChange={(e) => setRelationshipType(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xs bg-[#050505] border border-[#F5F5F0]/20 text-[#F5F5F0] focus:outline-none focus:border-[#00D1FF] font-mono text-xs"
                >
                  <option value="Romantic">Romantic Partner</option>
                  <option value="Best Friend">Best Friend</option>
                  <option value="Co-Founder">Co-Founder / Business</option>
                </select>
              </div>

              <button
                onClick={handleCalculateSynastry}
                disabled={isLoading}
                className="w-full py-3 rounded-xs bg-[#F5F5F0] text-[#050505] font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#00D1FF] transition-all flex items-center justify-center gap-2 shadow-md"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#050505]" />
                    <span>Analyzing AstroSync Aspects...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-[#050505]" />
                    <span>Run AstroSync Analysis</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Saved Connections */}
          <div className="p-6 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/15 space-y-3 shadow-xl">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D1FF] font-bold">
              Saved AstroSync Connections
            </h3>
            <div className="space-y-2">
              {sampleSynastryMatches.map((match) => (
                <div
                  key={match.id}
                  onClick={() => setSelectedMatch(match)}
                  className={`p-3.5 rounded-sm border cursor-pointer transition-all flex items-center justify-between ${
                    selectedMatch.id === match.id
                      ? "bg-[#F5F5F0] border-[#F5F5F0] text-[#050505] font-bold shadow-md"
                      : "bg-[#050505] border-[#F5F5F0]/15 text-[#F5F5F0]/70 hover:border-[#00D1FF]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={match.partnerAvatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <h4 className="font-serif italic text-sm">{match.partnerName}</h4>
                      <p className="text-[10px] font-mono opacity-60">{match.relationshipType} • {match.partnerSunSign}</p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-sm text-[#00D1FF]">{match.compatibilityScore}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (2 cols): Synastry Radar Result & Breakdown */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/15 space-y-6 shadow-xl">
          {/* Top Overall Compatibility Score Card */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-[#050505] border border-[#F5F5F0]/20">
            <div className="flex items-center gap-5">
              <div className="relative w-20 h-20 rounded-full border-2 border-[#00D1FF] p-1 flex items-center justify-center shadow-lg shadow-[#00D1FF]/20 shrink-0">
                <div className="w-full h-full bg-[#050505] rounded-full flex flex-col items-center justify-center">
                  <span className="text-2xl font-mono font-bold text-[#00D1FF]">{selectedMatch.compatibilityScore}%</span>
                  <span className="text-[8px] font-mono uppercase tracking-widest text-[#F5F5F0]/50">AstroSync</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-xs bg-[#00D1FF]/10 text-[#00D1FF] border border-[#00D1FF]/30 font-bold">
                  {selectedMatch.harmonyTag}
                </span>
                <h3 className="text-2xl font-serif italic text-[#F5F5F0] mt-1">
                  {currentUser.name} & {selectedMatch.partnerName}
                </h3>
                <p className="text-xs font-mono text-[#F5F5F0]/60">
                  {currentUser.sunSign} Sun + {selectedMatch.partnerSunSign} Sun • {selectedMatch.relationshipType}
                </p>
              </div>
            </div>

            <button
              onClick={handleShareInvite}
              className="px-5 py-2.5 rounded-xs bg-[#F5F5F0] text-[#050505] font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#00D1FF] transition-all flex items-center gap-2 shrink-0"
            >
              <Share2 className="w-4 h-4 text-[#050505]" />
              <span>{shareCopied ? "Report Copied!" : "Share Report"}</span>
            </button>
          </div>

          {/* Sub-Category Compatibility Scoring System */}
          <div className="p-6 rounded-2xl bg-[#050505] border border-[#F5F5F0]/15 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#00D1FF] font-bold">
              Multi-Dimensional Compatibility Score System
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-[#F5F5F0]/80">Emotional Chemistry</span>
                  <span className="text-[#00D1FF] font-bold">{subScores.emotional}%</span>
                </div>
                <div className="w-full bg-[#F5F5F0]/10 h-2 rounded-xs overflow-hidden">
                  <div className="bg-[#00D1FF] h-full" style={{ width: `${subScores.emotional}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-[#F5F5F0]/80">Intellectual Alignment</span>
                  <span className="text-[#00D1FF] font-bold">{subScores.intellectual}%</span>
                </div>
                <div className="w-full bg-[#F5F5F0]/10 h-2 rounded-xs overflow-hidden">
                  <div className="bg-[#00D1FF] h-full" style={{ width: `${subScores.intellectual}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-[#F5F5F0]/80">Romantic & Attraction Magnetism</span>
                  <span className="text-[#00D1FF] font-bold">{subScores.romantic}%</span>
                </div>
                <div className="w-full bg-[#F5F5F0]/10 h-2 rounded-xs overflow-hidden">
                  <div className="bg-[#00D1FF] h-full" style={{ width: `${subScores.romantic}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-[#F5F5F0]/80">Long-term Karmic Purpose</span>
                  <span className="text-[#00D1FF] font-bold">{subScores.purpose}%</span>
                </div>
                <div className="w-full bg-[#F5F5F0]/10 h-2 rounded-xs overflow-hidden">
                  <div className="bg-[#00D1FF] h-full" style={{ width: `${subScores.purpose}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Synergistic vs Challenging Aspects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* Synergistic Aspects */}
            <div className="p-5 rounded-2xl bg-[#050505] border border-[#F5F5F0]/15 space-y-3">
              <span className="font-mono uppercase tracking-wider text-[#00D1FF] font-bold flex items-center gap-1.5 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#00D1FF]" /> Synergistic Trines & Sextiles
              </span>
              <ul className="space-y-2 text-[#F5F5F0]/80 font-sans">
                {selectedMatch.harmonyAspects.map((aspect, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-[#F5F5F0]/[0.02] p-2.5 rounded-xs border border-[#F5F5F0]/10">
                    <span className="text-[#00D1FF] font-bold shrink-0">✓</span>
                    <span>{aspect}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Growth Tension Aspects */}
            <div className="p-5 rounded-2xl bg-[#050505] border border-[#F5F5F0]/15 space-y-3">
              <span className="font-mono uppercase tracking-wider text-[#F5F5F0] font-bold flex items-center gap-1.5 text-xs">
                <AlertTriangle className="w-4 h-4 text-[#00D1FF]" /> Challenging Squares & Oppositions
              </span>
              <ul className="space-y-2 text-[#F5F5F0]/80 font-sans">
                {selectedMatch.frictionAspects.map((aspect, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-[#F5F5F0]/[0.02] p-2.5 rounded-xs border border-[#F5F5F0]/10">
                    <span className="text-[#00D1FF] font-bold shrink-0">!</span>
                    <span>{aspect}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Personalized Relationship Dynamics Advice */}
          <div className="p-6 rounded-2xl bg-[#050505] border border-[#00D1FF]/30 space-y-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#00D1FF]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#00D1FF] font-bold">
                Gemini 3.6 Personalized Dynamics Guidance
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#F5F5F0]/90 leading-relaxed font-sans">
              "To maximize the high 94% romantic magnetism of your Venus-Mars alignment, schedule weekly uninterrupted strategic syncs. When Mercury oppositions trigger communication friction under stress, practice a 5-minute cooldown before responding."
            </p>
          </div>

          {/* Sharing Controls & Report Options */}
          <div className="p-5 rounded-2xl bg-[#050505] border border-[#F5F5F0]/15 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#F5F5F0]/70">
                Share AstroSync Compatibility Report
              </span>
              <div className="flex items-center gap-2 bg-[#F5F5F0]/10 p-1 rounded-xs text-xs font-mono">
                <button
                  onClick={() => setShareMode("private")}
                  className={`px-2.5 py-1 rounded-xs transition-all ${
                    shareMode === "private" ? "bg-[#F5F5F0] text-[#050505] font-bold" : "text-[#F5F5F0]/60"
                  }`}
                >
                  Private Link
                </button>
                <button
                  onClick={() => setShareMode("public")}
                  className={`px-2.5 py-1 rounded-xs transition-all ${
                    shareMode === "public" ? "bg-[#00D1FF] text-[#050505] font-bold" : "text-[#F5F5F0]/60"
                  }`}
                >
                  Public Vibe Card
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={handleShareInvite}
                className="px-4 py-2 rounded-xs bg-[#F5F5F0]/10 hover:bg-[#F5F5F0]/20 text-[#F5F5F0] text-xs font-mono uppercase tracking-wider flex items-center gap-2 border border-[#F5F5F0]/20"
              >
                <Copy className="w-3.5 h-3.5 text-[#00D1FF]" />
                <span>Copy {shareMode === "private" ? "Encrypted Link" : "Public Vibe URL"}</span>
              </button>

              <button
                onClick={handleShareInvite}
                className="px-4 py-2 rounded-xs bg-[#F5F5F0]/10 hover:bg-[#F5F5F0]/20 text-[#F5F5F0] text-xs font-mono uppercase tracking-wider flex items-center gap-2 border border-[#F5F5F0]/20"
              >
                <Download className="w-3.5 h-3.5 text-[#00D1FF]" />
                <span>Export High-Res Vibe Card</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

