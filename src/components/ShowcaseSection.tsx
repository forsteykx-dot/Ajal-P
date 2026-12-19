import { useState } from 'react';
import { Play } from 'lucide-react';
import {
  SHOWCASE_PROJECTS,
  STUDENT_REELS,
  type StudentReel,
} from '../data/content';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { SectionLabel } from './SectionLabel';

interface ShowcaseSectionProps {
  onOpenReel: (reel: StudentReel) => void;
}

export function ShowcaseSection({ onOpenReel }: ShowcaseSectionProps) {
  const [selectedId, setSelectedId] = useState(SHOWCASE_PROJECTS[0].id);
  const [cutFlash, setCutFlash] = useState(false);

  const activeProject =
    SHOWCASE_PROJECTS.find((p) => p.id === selectedId) ?? SHOWCASE_PROJECTS[0];

  const handleSelectProject = (id: string) => {
    if (id === selectedId) return;
    setCutFlash(true);
    window.setTimeout(() => {
      setSelectedId(id);
      window.setTimeout(() => setCutFlash(false), 120);
    }, 90);
  };

  return (
    <section
      id="showcase"
      className="py-16 md:py-24 px-4 md:px-10 lg:px-12 border-b border-white/[0.12]"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionLabel
          label="[V2 / 02 — BEFORE / AFTER]"
          meta="INTERACTIVE GRADE SCRUB · USE MOUSE, TOUCH OR ARROWS"
        />

        <div className="mt-6 md:mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="font-display uppercase text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.88] text-[#EDEDED]">
            RAW TO <span className="text-[#D7FF1F]">GRADED</span>
          </h2>
          <p className="max-w-md text-[15px] md:text-[16px] leading-[1.55] text-[#EDEDED]/75">
            Pull the playhead across real student DaVinci Resolve grades. Flat camera Log on the
            left, final theatrical print emulation on the right.
          </p>
        </div>

        {/* Interactive Before/After Playhead Slider */}
        <div className="mt-10 md:mt-12">
          <BeforeAfterSlider project={activeProject} cutFlash={cutFlash} />
        </div>

        {/* 3 Selectable Student Project Clips */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SHOWCASE_PROJECTS.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => handleSelectProject(project.id)}
                className={`group flex items-center gap-4 p-3 text-left border transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#D7FF1F] bg-[#111111]'
                    : 'border-white/[0.12] bg-[#0A0A0A] hover:border-white/40'
                }`}
              >
                <div className="relative w-24 aspect-[16/10] shrink-0 overflow-hidden bg-[#111111]">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {isSelected && (
                    <span className="absolute inset-0 border border-[#D7FF1F] pointer-events-none" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.12em]">
                    <span className={isSelected ? 'text-[#D7FF1F]' : 'text-[#6B6B6B]'}>
                      CLIP {project.index}
                    </span>
                    <span className="text-[#6B6B6B] tabular-nums">{project.duration}</span>
                  </div>
                  <div className="font-display uppercase text-[22px] leading-tight text-[#EDEDED] truncate mt-0.5">
                    {project.title}
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#6B6B6B] truncate mt-0.5">
                    {project.student} · {project.course.split(' ')[0]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Video Gallery Row: 4 Student Reels */}
        <div className="mt-14 pt-8 border-t border-white/[0.12]">
          <div className="flex items-center justify-between mb-6 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
            <span className="text-[#EDEDED]">STUDENT REELS [04]</span>
            <span className="text-[#6B6B6B]">CLICK TO PREVIEW</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STUDENT_REELS.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => onOpenReel(reel)}
                className="group text-left bg-[#111111] border border-white/[0.12] hover:border-[#D7FF1F] transition-colors cursor-pointer"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={reel.image}
                    alt={`${reel.title} by ${reel.student}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0A0A0A]/30 group-hover:bg-[#0A0A0A]/55 transition-colors flex items-center justify-center">
                    <span className="w-11 h-11 border border-[#EDEDED]/80 bg-[#0A0A0A]/80 group-hover:bg-[#D7FF1F] group-hover:border-[#D7FF1F] text-[#EDEDED] group-hover:text-[#0A0A0A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 scale-95 group-hover:scale-100">
                      <Play size={16} className="translate-x-0.5" fill="currentColor" />
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-[#0A0A0A]/90 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#D7FF1F] opacity-0 group-hover:opacity-100 transition-opacity duration-200 tabular-nums">
                    {reel.timecode}
                  </span>
                </div>

                <div className="p-3.5 flex items-baseline justify-between gap-2 border-t border-white/[0.12]">
                  <div className="min-w-0">
                    <div className="font-display uppercase text-[20px] leading-none text-[#EDEDED] group-hover:text-[#D7FF1F] transition-colors truncate">
                      {reel.title}
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#6B6B6B] mt-1.5 truncate">
                      {reel.student} · {reel.software}
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#6B6B6B] tabular-nums shrink-0">
                    {reel.duration}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
