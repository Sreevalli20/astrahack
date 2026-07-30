// src/components/materials/PitchDeckView.tsx
import React, { useState } from "react";
import { Presentation, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { hackathonBlueprint } from "../../data/hackathonBlueprint";

export const PitchDeckView: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const slides = hackathonBlueprint.pitchDeckSlides;

  const handleNext = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  const slide = slides[currentSlideIndex];

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl mx-auto text-[#F5F5F0]">
      {/* Pitch Deck Header */}
      <div className="p-6 rounded-2xl bg-[#F5F5F0]/[0.03] border border-[#F5F5F0]/15 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#00D1FF]/10 text-[#00D1FF] text-[10px] font-mono tracking-[0.2em] uppercase font-bold border border-[#00D1FF]/30">
            <Presentation className="w-3.5 h-3.5" />
            <span>AstroHack 2026 Pitch Presentation</span>
          </div>
          <h2 className="text-2xl font-serif italic font-light tracking-tighter text-[#F5F5F0] mt-2">
            Billion-Dollar Pitch Protocol
          </h2>
          <p className="text-xs text-[#F5F5F0]/70 font-light italic">
            10 interactive strategic slides designed for VC Investors & Hackathon Judges.
          </p>
        </div>

        {/* Slide Counter & Prev/Next */}
        <div className="flex items-center gap-3 bg-[#050505] p-2 rounded-sm border border-[#F5F5F0]/20">
          <button
            onClick={handlePrev}
            disabled={currentSlideIndex === 0}
            className="p-2 rounded-xs bg-[#F5F5F0]/10 hover:bg-[#F5F5F0]/20 text-[#F5F5F0] disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-[#00D1FF] px-2 tracking-widest">
            SLIDE 0{currentSlideIndex + 1} / 0{slides.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentSlideIndex === slides.length - 1}
            className="p-2 rounded-xs bg-[#F5F5F0] text-[#050505] font-bold disabled:opacity-30 hover:bg-[#00D1FF] transition-all"
          >
            <ChevronRight className="w-4 h-4 text-[#050505]" />
          </button>
        </div>
      </div>

      {/* Slide Presentation Canvas */}
      <div className="relative min-h-[480px] rounded-2xl bg-[#F5F5F0]/[0.02] border border-[#F5F5F0]/15 p-8 sm:p-12 shadow-2xl flex flex-col justify-between space-y-8 overflow-hidden">
        {/* Background Radial Glow */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-[#00D1FF]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Slide Header */}
        <div className="space-y-3 z-10">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase font-bold text-[#00D1FF] bg-[#00D1FF]/10 px-3 py-1 rounded-xs border border-[#00D1FF]/30">
              Slide 0{slide.slideNumber}: {slide.subtitle}
            </span>
            <span className="text-[10px] text-[#F5F5F0]/40 font-mono tracking-widest uppercase">ASTROVERSE // 2026</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif italic font-light text-[#F5F5F0] leading-tight">
            {slide.title}
          </h2>
        </div>

        {/* Slide Body Bullet Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 z-10">
          {slide.keyBulletPoints.map((bullet, idx) => (
            <div
              key={idx}
              className="p-5 rounded-sm bg-[#050505] border border-[#F5F5F0]/15 space-y-2 hover:border-[#00D1FF]/50 transition-all shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-xs bg-[#F5F5F0] text-[#050505] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-sans font-medium text-[#F5F5F0] text-xs sm:text-sm leading-relaxed">{bullet}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Slide Speaker Note / Visual Banner */}
        <div className="p-4 rounded-sm bg-[#050505] border border-[#00D1FF]/30 flex items-center justify-between gap-4 z-10 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#00D1FF] shrink-0" />
            <span className="font-mono font-bold text-[#00D1FF] uppercase tracking-wider">Speaker Note / Visual:</span>
            <span className="text-[#F5F5F0]/80 font-light italic">{slide.speakerNotes}</span>
          </div>
        </div>
      </div>

      {/* Slide Navigation Thumbnails */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {slides.map((s, idx) => (
          <button
            key={s.slideNumber}
            onClick={() => setCurrentSlideIndex(idx)}
            className={`px-3.5 py-2 rounded-sm text-xs font-mono uppercase tracking-wider transition-all shrink-0 border ${
              currentSlideIndex === idx
                ? "bg-[#F5F5F0] border-[#F5F5F0] text-[#050505] font-bold shadow-md"
                : "bg-[#050505] border-[#F5F5F0]/15 text-[#F5F5F0]/60 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/5"
            }`}
          >
            0{s.slideNumber}. {s.title.split(":")[0]}
          </button>
        ))}
      </div>
    </div>
  );
};
