import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COURSES, type Course } from '../data/content';
import { CourseCard } from './CourseCard';
import { SectionLabel } from './SectionLabel';

interface CoursesSectionProps {
  onEnroll: (course: Course) => void;
}

export function CoursesSection({ onEnroll }: CoursesSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef<{ active: boolean; startX: number; startScroll: number; moved: boolean }>({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  });

  const updateMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = Math.max(0, Math.min(1, el.scrollLeft / maxScroll));
    setScrollRatio(ratio);

    const approxIndex = Math.round(ratio * (COURSES.length - 1));
    setActiveIndex(Math.max(0, Math.min(COURSES.length - 1, approxIndex)));
  }, []);

  useEffect(() => {
    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    return () => window.removeEventListener('resize', updateMetrics);
  }, [updateMetrics]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = el.clientWidth < 640 ? el.clientWidth * 0.86 : 494;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return; // let native touch momentum swipe handle mobile
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    const el = scrollRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
    el.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const el = scrollRef.current;
    if (!el) return;
    const delta = e.clientX - dragState.current.startX;
    if (Math.abs(delta) > 4) dragState.current.moved = true;
    el.scrollLeft = dragState.current.startScroll - delta;
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const handleScrub = (clientX: number) => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollLeft = ratio * maxScroll;
  };

  const counterText = `${String(activeIndex + 1).padStart(2, '0')}/${String(COURSES.length).padStart(2, '0')}`;

  return (
    <section
      id="courses"
      className="py-16 md:py-24 px-4 md:px-10 lg:px-12 border-b border-white/[0.12] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionLabel label="[V1 / 01 — COURSES]" meta="DRAG TIMELINE TO EXPLORE · 6 CLIPS" />

        <div className="mt-6 md:mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display uppercase text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.88] text-[#EDEDED]">
            FEATURED <span className="text-[#D7FF1F]">TRACKS</span>
          </h2>

          <div className="flex items-center gap-4 shrink-0">
            <span className="font-mono-tech text-[12px] tracking-[0.14em] text-[#EDEDED] tabular-nums mr-2">
              {counterText}
            </span>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={scrollRatio <= 0.01}
              className="w-11 h-11 border border-white/20 hover:border-[#D7FF1F] hover:text-[#D7FF1F] disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-[#EDEDED] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous courses"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={scrollRatio >= 0.99}
              className="w-11 h-11 border border-white/20 hover:border-[#D7FF1F] hover:text-[#D7FF1F] disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-[#EDEDED] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next courses"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Draggable horizontal clip carousel */}
        <div
          ref={scrollRef}
          onScroll={updateMetrics}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`mt-10 md:mt-12 flex gap-5 md:gap-6 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} onEnroll={onEnroll} />
          ))}
        </div>

        {/* Timeline scrubber progress bar */}
        <div className="mt-8 flex items-center gap-4">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B] shrink-0">
            00:00
          </span>
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Course timeline scrubber"
            aria-valuemin={1}
            aria-valuemax={COURSES.length}
            aria-valuenow={activeIndex + 1}
            onClick={(e) => handleScrub(e.clientX)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollByCard(1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollByCard(-1);
              }
            }}
            className="relative flex-1 h-8 flex items-center cursor-pointer group"
          >
            <div className="w-full h-[1px] bg-white/[0.15] relative">
              {/* Tick marks for each course clip */}
              {COURSES.map((c, idx) => (
                <span
                  key={c.id}
                  className="absolute top-1/2 -translate-y-1/2 w-[1px] h-2 bg-white/25"
                  style={{ left: `${(idx / (COURSES.length - 1)) * 100}%` }}
                  aria-hidden="true"
                />
              ))}
              {/* Active fill */}
              <div
                className="absolute inset-y-0 left-0 h-[1px] bg-[#D7FF1F]"
                style={{ width: `${Math.max(4, scrollRatio * 100)}%` }}
              />
              {/* Scrubber playhead knob */}
              <span
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-5 bg-[#D7FF1F] transition-transform group-hover:scale-110"
                style={{ left: `${scrollRatio * 100}%` }}
                aria-hidden="true"
              />
            </div>
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B] shrink-0">
            06:00
          </span>
        </div>
      </div>
    </section>
  );
}
