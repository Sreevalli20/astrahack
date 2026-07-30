// src/components/materials/JudgeArenaView.tsx
import React, { useState } from "react";
import { ShieldAlert, ShieldCheck, UserCheck, Trophy, ChevronDown, ChevronUp } from "lucide-react";
import { hackathonBlueprint } from "../../data/hackathonBlueprint";

export const JudgeArenaView: React.FC = () => {
  const [selectedJudgeIndex, setSelectedJudgeIndex] = useState(0);
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({ q1: true });

  const judges = hackathonBlueprint.judgePersonaScenarios;
  const currentJudge = judges[selectedJudgeIndex];

  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl mx-auto text-[#F5F5F0]">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.03] border border-[#F5F5F0]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#00D1FF]/10 text-[#00D1FF] text-[10px] font-mono tracking-[0.2em] uppercase font-bold border border-[#00D1FF]/30">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Judge Arena • Defense Matrix</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif italic font-light tracking-tighter text-[#F5F5F0]">
            Hackathon Judge Defense Arena
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F5F0]/70 font-light italic">
            Simulate high-stakes grilling from YC Partners, Meta Growth VP & McKinsey Consultants.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-[#050505] p-3 rounded-sm border border-[#F5F5F0]/20">
          <Trophy className="w-5 h-5 text-[#00D1FF]" />
          <div>
            <span className="text-[9px] uppercase font-mono tracking-widest text-[#F5F5F0]/50 block">Preparation Score</span>
            <span className="text-xs font-mono font-bold text-[#00D1FF]">100/100 BULLETPROOF</span>
          </div>
        </div>
      </div>

      {/* Judge Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {judges.map((j, idx) => (
          <button
            key={j.id}
            onClick={() => setSelectedJudgeIndex(idx)}
            className={`p-3.5 rounded-sm border text-xs font-medium transition-all space-y-1 text-left ${
              selectedJudgeIndex === idx
                ? "bg-[#F5F5F0] border-[#F5F5F0] text-[#050505] font-bold shadow-md"
                : "bg-[#F5F5F0]/[0.02] border-[#F5F5F0]/10 text-[#F5F5F0]/70 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/5"
            }`}
          >
            <span className="block font-serif italic text-sm">{j.role.split(" ")[0]}</span>
            <span className="text-[10px] font-mono tracking-wider text-[#00D1FF] block truncate">{j.name}</span>
          </button>
        ))}
      </div>

      {/* Judge Profile Banner */}
      <div className="p-6 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/15 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-sm bg-[#00D1FF]/10 border border-[#00D1FF]/30 flex items-center justify-center text-[#00D1FF]">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif italic text-xl text-[#F5F5F0]">{currentJudge.name}</h3>
              <p className="text-xs font-mono text-[#00D1FF] uppercase tracking-wider">{currentJudge.role}</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[9px] font-mono uppercase tracking-widest text-[#F5F5F0]/50 block">Focus Persona</span>
            <span className="text-xs font-mono font-bold text-[#00D1FF] bg-[#050505] px-3 py-1 rounded-xs border border-[#F5F5F0]/20 inline-block mt-1">
              {currentJudge.focusArea}
            </span>
          </div>
        </div>

        {/* Q&A Accordions */}
        <div className="space-y-4 pt-2">
          {currentJudge.questions.map((q, idx) => {
            const qId = `${currentJudge.id}_${idx}`;
            const isExpanded = expandedQuestions[qId];

            return (
              <div
                key={idx}
                className="rounded-sm bg-[#050505] border border-[#F5F5F0]/15 overflow-hidden shadow-md"
              >
                {/* Attack Question Header */}
                <button
                  onClick={() => toggleQuestion(qId)}
                  className="w-full p-4 text-left flex items-start justify-between gap-4 hover:bg-[#F5F5F0]/5 transition-all"
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#00D1FF] bg-[#00D1FF]/10 px-2.5 py-0.5 rounded-xs border border-[#00D1FF]/30 inline-block">
                      Judge Attack Scenario 0{idx + 1}
                    </span>
                    <h4 className="font-serif italic text-[#F5F5F0] text-lg sm:text-xl leading-snug">
                      "{q.attackQuestion}"
                    </h4>
                  </div>
                  <div className="p-1 rounded-xs bg-[#F5F5F0]/10 text-[#F5F5F0] shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Defense Answer Expandable */}
                {isExpanded && (
                  <div className="p-5 border-t border-[#F5F5F0]/15 bg-[#F5F5F0]/[0.01] space-y-3 text-xs">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#00D1FF] shrink-0" />
                      <span className="font-mono font-bold text-[#00D1FF] uppercase tracking-widest text-[10px]">
                        Bulletproof Strategic Response
                      </span>
                    </div>

                    <p className="text-[#F5F5F0]/90 leading-relaxed bg-[#050505] p-4 rounded-xs border border-[#F5F5F0]/10 text-xs sm:text-sm font-sans">
                      {q.defenseAnswer}
                    </p>

                    <div className="flex justify-between items-center text-[11px] font-mono text-[#F5F5F0]/60 pt-1">
                      <span>Proof Point: <strong className="text-[#00D1FF]">{q.dataProofPoint}</strong></span>
                      <span className="text-[#00D1FF] font-bold">Status: Neutralized (10/10)</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
