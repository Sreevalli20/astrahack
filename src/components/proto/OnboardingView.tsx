// src/components/proto/OnboardingView.tsx
import React, { useState } from "react";
import { Sparkles, Calendar, Clock, MapPin, User, CheckCircle2, ArrowRight, Loader2, Award } from "lucide-react";
import { UserProfile } from "../../types";
import { fetchChartReading } from "../../services/api";

interface OnboardingViewProps {
  currentUser: UserProfile;
  onComplete: (updated: UserProfile) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ currentUser, onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(currentUser.name);
  const [dob, setDob] = useState(currentUser.dob || "1999-10-28");
  const [tob, setTob] = useState(currentUser.tob || "14:30");
  const [pob, setPob] = useState(currentUser.pob || "Mumbai, India");
  const [sunSign, setSunSign] = useState(currentUser.sunSign || "Scorpio");
  const [system, setSystem] = useState<"Vedic" | "Western">("Vedic");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedReading, setGeneratedReading] = useState<any>(null);

  const handleCalculateChart = async () => {
    setIsLoading(true);
    const reading = await fetchChartReading({
      name,
      dob,
      tob,
      pob,
      sunSign,
      moonSign: "Gemini",
      ascendantSign: "Aquarius",
    });
    setGeneratedReading(reading);
    setIsLoading(false);
    setStep(4);
  };

  const handleFinish = () => {
    onComplete({
      ...currentUser,
      name,
      dob,
      tob,
      pob,
      sunSign: sunSign as any,
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/60 border border-purple-500/40 text-amber-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Birth Chart Setup</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Generate Your Cosmic Natal Chart</h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Precision astrological ephemeris algorithm backed by Gemini 3.6 Flash synthesis.
        </p>
      </div>

      {/* Steps Indicator */}
      <div className="flex items-center justify-between px-6 py-3 bg-slate-900/80 rounded-2xl border border-purple-900/40">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === s
                  ? "bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 ring-2 ring-purple-400"
                  : step > s
                  ? "bg-purple-900 text-amber-300"
                  : "bg-slate-800 text-slate-500"
              }`}
            >
              {step > s ? <CheckCircle2 className="w-4 h-4 text-amber-300" /> : s}
            </div>
            <span className="text-xs font-medium text-slate-300 hidden sm:inline">
              {s === 1 ? "Identity" : s === 2 ? "Time & Place" : s === 3 ? "System" : "Interpretation"}
            </span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-6 shadow-xl">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <User className="w-4 h-4 text-amber-400" />
              <span>Step 1: Your Seeker Profile</span>
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Sun Sign</label>
                <select
                  value={sunSign}
                  onChange={(e) => setSunSign(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                >
                  {["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"].map((sign) => (
                    <option key={sign} value={sign}>{sign}</option>
                  ))}
                </select>
              </div>
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              <span>Next: Birth Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Step 2: Birth Time & Coordinates</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-purple-400" />
                  <span>Date of Birth</span>
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>Time of Birth</span>
                </label>
                <input
                  type="time"
                  value={tob}
                  onChange={(e) => setTob(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                <span>Place of Birth</span>
              </label>
              <input
                type="text"
                value={pob}
                onChange={(e) => setPob(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold text-sm"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="w-2/3 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <span>Next: System Selection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-100 text-base">Step 3: Select Astrological Engine</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                onClick={() => setSystem("Vedic")}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  system === "Vedic"
                    ? "bg-purple-900/50 border-amber-400 text-white ring-2 ring-amber-400/30"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-amber-300">Vedic Jyotish</span>
                  {system === "Vedic" && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                </div>
                <p className="text-xs text-slate-300 mt-2">
                  Lahiri Ayanamsha Sidereal system. Focuses on Nakshatras, Moon placement & Dashas.
                </p>
              </div>

              <div
                onClick={() => setSystem("Western")}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  system === "Western"
                    ? "bg-purple-900/50 border-amber-400 text-white ring-2 ring-amber-400/30"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-indigo-300">Western Tropical</span>
                  {system === "Western" && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                </div>
                <p className="text-xs text-slate-300 mt-2">
                  Placidus Whole Sign system. Focuses on Sun sign psychological archetypes & transits.
                </p>
              </div>
            </div>

            <button
              onClick={handleCalculateChart}
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-purple-600 to-indigo-600 text-slate-950 font-bold text-sm shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Synthesizing Natal Ephemeris via Gemini 3.6...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Generate Natal Chart Now</span>
                </>
              )}
            </button>
          </div>
        )}

        {step === 4 && generatedReading && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-purple-950/80 border border-purple-500/40 text-center space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                AI Gemini Chart Interpretation Complete
              </span>
              <h3 className="text-lg font-bold text-white">{name}'s Birth Chart Blueprint</h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
              {generatedReading.summary}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-purple-900/40">
                <span className="text-slate-400 block mb-1 font-medium">Core Strengths</span>
                <ul className="space-y-1 text-slate-200">
                  {generatedReading.strengths?.map((s: string, i: number) => (
                    <li key={i} className="flex items-center gap-1">
                      <span className="text-amber-400">✦</span> {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-purple-900/40">
                <span className="text-slate-400 block mb-1 font-medium">Lucky Elements</span>
                <p className="text-slate-200">
                  Color: <strong className="text-amber-300">{generatedReading.luckyElements?.color}</strong>
                </p>
                <p className="text-slate-200">
                  Gemstone: <strong className="text-amber-300">{generatedReading.luckyElements?.gemstone}</strong>
                </p>
              </div>
            </div>

            <button
              onClick={handleFinish}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-sm hover:opacity-95 transition-all"
            >
              Save to Astro ID & Enter Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
