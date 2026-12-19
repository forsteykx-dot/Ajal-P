import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COURSES, PATH_OPTIONS, type Course } from '../data/content';
import { Button } from './Button';
import { SectionLabel } from './SectionLabel';

interface FindYourCutSectionProps {
  onEnroll: (course: Course) => void;
  onOpenWorkshop: () => void;
}

export function FindYourCutSection({ onEnroll, onOpenWorkshop }: FindYourCutSectionProps) {
  const [selectedId, setSelectedId] = useState(PATH_OPTIONS[1].id);
  const activePath = PATH_OPTIONS.find((p) => p.id === selectedId) ?? PATH_OPTIONS[1];

  const handleEnrollRecommended = () => {
    const course =
      COURSES.find((c) => c.id === activePath.recommendedCourseId) ?? COURSES[0];
    onEnroll(course);
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-10 lg:px-12 border-b border-white/[0.12]">
      <div className="max-w-[1440px] mx-auto">
        <SectionLabel label="[V3 / 05 — FIND YOUR CUT]" meta="SELECT YOUR STARTING TRACK" />

        <h2 className="mt-6 md:mt-8 font-display uppercase text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.88] text-[#EDEDED]">
          PICK YOUR <span className="text-[#D7FF1F]">PATH</span>
        </h2>

        {/* 3 Large Selectable Options */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/[0.12]">
          {PATH_OPTIONS.map((option) => {
            const isActive = option.id === activePath.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedId(option.id)}
                className={`group text-left p-7 md:p-9 border-r border-b transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-8 min-h-[210px] ${
                  isActive
                    ? 'bg-[#111111] border-[#D7FF1F] relative z-10'
                    : 'bg-[#0A0A0A] border-white/[0.12] hover:bg-[#111111]'
                }`}
                aria-pressed={isActive}
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em]">
                  <span className={isActive ? 'text-[#D7FF1F]' : 'text-[#6B6B6B]'}>
                    [{option.index}] {isActive ? 'SELECTED' : 'OPTION'}
                  </span>
                  <span className="text-[#6B6B6B]">{option.software}</span>
                </div>

                <div>
                  <div
                    className={`font-display uppercase text-[32px] md:text-[38px] leading-[0.94] transition-colors ${
                      isActive
                        ? 'text-[#D7FF1F]'
                        : 'text-[#EDEDED] group-hover:text-[#D7FF1F]'
                    }`}
                  >
                    {option.prompt}
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.5] text-[#EDEDED]/70">
                    {option.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic recommendation readout */}
        <div className="mt-8 bg-[#111111] border border-white/[0.12] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B] mb-2">
              RECOMMENDED SEQUENCE
            </div>
            <div className="font-display uppercase text-[28px] sm:text-[36px] leading-[0.96] text-[#EDEDED]">
              Your cut:{' '}
              <span className="text-[#D7FF1F]">{activePath.recommendedTitle}</span>{' '}
              <span className="text-[#6B6B6B] font-mono-tech text-[14px] tracking-[0.1em] align-middle ml-1">
                — {activePath.duration.toUpperCase()} — {activePath.price}
              </span>
            </div>
          </div>

          <Button size="lg" onClick={handleEnrollRecommended}>
            <span>Enroll</span>
            <ArrowRight size={15} />
          </Button>
        </div>

        {/* Free workshop CTA bar */}
        <div className="mt-10 border-t border-b border-white/[0.12] py-6 md:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D7FF1F]">
              FREE WORKSHOP
            </span>
            <span className="text-[16px] md:text-[18px] text-[#EDEDED]">
              Join a live 90-minute pacing &amp; color grading teardown this Saturday.
            </span>
          </div>
          <Button variant="secondary" size="md" onClick={onOpenWorkshop}>
            Reserve free seat
          </Button>
        </div>
      </div>
    </section>
  );
}
