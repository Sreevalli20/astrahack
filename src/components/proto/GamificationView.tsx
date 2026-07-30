// src/components/proto/GamificationView.tsx
import React, { useState } from "react";
import { Flame, Coins, Award, CheckCircle2, Sparkles, Trophy, Star } from "lucide-react";
import confetti from "canvas-confetti";
import { UserProfile } from "../../types";
import { sampleQuests } from "../../data/astrologyData";

interface GamificationViewProps {
  currentUser: UserProfile;
}

export const GamificationView: React.FC<GamificationViewProps> = ({ currentUser }) => {
  const [quests, setQuests] = useState(sampleQuests);
  const [karmaPoints, setKarmaPoints] = useState(currentUser.karmaPoints);

  const handleCompleteQuest = (id: string, reward: number) => {
    setQuests((prev) =>
      prev.map((q) => (q.id === id ? { ...q, isCompleted: true, progress: q.maxProgress } : q))
    );
    setKarmaPoints((prev) => prev + reward);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold border border-amber-400/30">
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>HABIT FORMATION ENGINE • HOOK MODEL</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">Karma Streaks & Zodiac Quests</h2>
          <p className="text-xs text-slate-300">
            Duolingo-style daily habit loops designed to build long-term retention and daily engagement.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-purple-800/40">
          <div className="text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Streak</span>
            <span className="text-xl font-extrabold text-amber-400 flex items-center justify-center gap-1">
              <Flame className="w-5 h-5 fill-amber-400 text-amber-400" /> {currentUser.streakDays}d
            </span>
          </div>
          <div className="w-px h-8 bg-purple-900/60" />
          <div className="text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Karma Points</span>
            <span className="text-xl font-extrabold text-purple-300 flex items-center justify-center gap-1">
              <Coins className="w-5 h-5 text-purple-400" /> {karmaPoints}
            </span>
          </div>
        </div>
      </div>

      {/* Quests List */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Daily Cosmic Quests</span>
          </h3>
          <span className="text-xs text-purple-300 font-semibold">Resets in 8h 14m</span>
        </div>

        <div className="space-y-3">
          {quests.map((quest) => (
            <div
              key={quest.id}
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                quest.isCompleted
                  ? "bg-slate-950/80 border-emerald-900/40 text-slate-300"
                  : "bg-slate-950 border-purple-900/40 text-slate-100 hover:border-purple-600"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-100">{quest.title}</span>
                  <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                    +{quest.rewardKarma} KP
                  </span>
                </div>
                <p className="text-xs text-slate-400">{quest.description}</p>
              </div>

              {quest.isCompleted ? (
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800/40">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Completed!</span>
                </div>
              ) : (
                <button
                  onClick={() => handleCompleteQuest(quest.id, quest.rewardKarma)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                  <span>Claim Quest</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
