import { useRef, useState } from 'react';
import type { TouchEvent as ReactTouchEvent } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';
import { Marquee } from './Marquee';
import { SectionLabel } from './SectionLabel';

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  const goPrev = () => setIndex((i) => (i - 1 + total) % total);
  const goNext = () => setIndex((i) => (i + 1) % total);

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="reviews"
      className="py-16 md:py-24 px-4 md:px-10 lg:px-12 border-b border-white/[0.12]"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionLabel label="[V3 / 04 — REVIEWS]" meta="VERIFIED ALUMNI · SWIPE OR STEP" />

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left counter + controls */}
          <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-6">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-2">
                TESTIMONIAL
              </div>
              <div className="font-display text-[56px] md:text-[72px] leading-none text-[#EDEDED] tabular-nums">
                {active.index}
                <span className="text-[#6B6B6B]">/{String(total).padStart(2, '0')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                className="w-11 h-11 border border-white/20 hover:border-[#D7FF1F] hover:text-[#D7FF1F] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous review"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="w-11 h-11 border border-white/20 hover:border-[#D7FF1F] hover:text-[#D7FF1F] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next review"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right large quote block */}
          <div key={active.id} className="lg:col-span-9 flex flex-col justify-between min-h-[260px] animate-cut-in">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-1 text-[#D7FF1F]" aria-label={`${active.rating} out of 5 stars`}>
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B] tabular-nums">
                TC {active.timecode}
              </span>
            </div>

            <blockquote className="text-[clamp(1.5rem,3.2vw,2.75rem)] leading-[1.2] tracking-[-0.015em] text-[#EDEDED] font-medium">
              &ldquo;{active.quote}&rdquo;
            </blockquote>

            <div className="mt-8 pt-6 border-t border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-display uppercase text-[24px] leading-none text-[#EDEDED] tracking-[0.02em]">
                  {active.name}
                </div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B] mt-1.5">
                  {active.role}
                </div>
              </div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#D7FF1F]">
                TRACK: {active.course}
              </div>
            </div>
          </div>
        </div>

        <Marquee />
      </div>
    </section>
  );
}
