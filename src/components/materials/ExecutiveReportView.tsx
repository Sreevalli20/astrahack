// src/components/materials/ExecutiveReportView.tsx
import React, { useState } from "react";
import { BookOpen, Download, ChevronRight } from "lucide-react";
import { hackathonBlueprint } from "../../data/hackathonBlueprint";

export const ExecutiveReportView: React.FC = () => {
  const [activeSection, setActiveSection] = useState(0);

  return (
    <div className="space-y-6 animate-fadeIn text-[#F5F5F0]">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.03] border border-[#F5F5F0]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#00D1FF]/10 text-[#00D1FF] text-[10px] font-mono tracking-[0.2em] uppercase font-bold border border-[#00D1FF]/30">
            <BookOpen className="w-3.5 h-3.5" />
            <span>AstroHack 2026 Executive Strategic Brief</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif italic font-light tracking-tighter text-[#F5F5F0]">
            {hackathonBlueprint.reportTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F5F0]/70 font-light italic">
            {hackathonBlueprint.executiveSummary.subtitle}
          </p>
        </div>

        <button className="px-5 py-2.5 rounded-sm bg-[#F5F5F0] text-[#050505] font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#00D1FF] transition-all flex items-center gap-2 shrink-0">
          <Download className="w-4 h-4 text-[#050505]" />
          <span>Export Executive PDF</span>
        </button>
      </div>

      {/* Main Grid: Section Navigation Sidebar + Content Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Section Navigation (1 col) */}
        <div className="space-y-2">
          <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00D1FF] font-bold border-l-2 border-[#00D1FF] pl-2 mb-3">
            Report Sections
          </h3>
          {hackathonBlueprint.reportSections.map((section, idx) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(idx)}
              className={`w-full text-left p-3.5 rounded-sm border text-xs font-medium transition-all flex items-center justify-between ${
                activeSection === idx
                  ? "bg-[#F5F5F0] border-[#F5F5F0] text-[#050505] font-bold shadow-md"
                  : "bg-[#F5F5F0]/[0.02] border-[#F5F5F0]/10 text-[#F5F5F0]/70 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/5"
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <span className={`w-5 h-5 rounded-xs text-[10px] flex items-center justify-center font-mono font-bold ${
                  activeSection === idx ? "bg-[#050505] text-[#00D1FF]" : "bg-[#F5F5F0]/10 text-[#00D1FF]"
                }`}>
                  0{idx + 1}
                </span>
                <span className="truncate">{section.title}</span>
              </div>
              <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${activeSection === idx ? "text-[#050505]" : "text-[#F5F5F0]/40"}`} />
            </button>
          ))}
        </div>

        {/* Right Active Section Reader (3 cols) */}
        <div className="lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/10 space-y-6 shadow-xl">
          <div className="border-b border-[#F5F5F0]/15 pb-4 space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00D1FF] font-bold">
              Section 0{activeSection + 1} / 0{hackathonBlueprint.reportSections.length}
            </span>
            <h3 className="text-xl sm:text-3xl font-serif italic font-light text-[#F5F5F0]">
              {hackathonBlueprint.reportSections[activeSection].title}
            </h3>
          </div>

          {/* Section Body */}
          <div className="space-y-4 text-[#F5F5F0]/80 text-xs sm:text-sm leading-relaxed font-light">
            {hackathonBlueprint.reportSections[activeSection].content.split("\n\n").map((paragraph, pIdx) => (
              <div key={pIdx} className="bg-[#050505] p-5 rounded-sm border border-[#F5F5F0]/10 whitespace-pre-wrap font-sans">
                {paragraph}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
