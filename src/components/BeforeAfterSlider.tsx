import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { ShowcaseProject } from '../data/content';
import { formatTimecode24 } from './Timecode';

interface BeforeAfterSliderProps {
  project: ShowcaseProject;
  cutFlash: boolean;
}

export function BeforeAfterSlider({ project, cutFlash }: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project.id]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
    setHasInteracted(true);
  }, []);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
      setHasInteracted(true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
      setHasInteracted(true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
      setHasInteracted(true);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
      setHasInteracted(true);
    }
  };

  const liveTc = formatTimecode24(position / 100, 60);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Before and after color grade comparison for ${project.title}. Use left and right arrow keys to drag the playhead.`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[2.15/1] bg-[#111111] border border-white/[0.12] overflow-hidden select-none touch-none ${
          isDragging ? 'cursor-ew-resize' : 'cursor-ew-resize'
        }`}
      >
        {imgError ? (
          <div className="w-full h-full flex items-center justify-center bg-[#111111] font-mono-tech text-[12px] uppercase tracking-[0.16em] text-[#6B6B6B]">
            {project.title} — {project.camera}
          </div>
        ) : (
          <>
            {/* Right Layer: GRADED (Full background) */}
            <img
              src={project.image}
              alt={`${project.title} graded cinema frame`}
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover filter-graded pointer-events-none"
            />

            {/* Left Layer: RAW (Clipped from right edge to playhead position) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={project.image}
                alt={`${project.title} ungraded raw log frame`}
                draggable={false}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter-raw"
              />
            </div>
          </>
        )}

        {/* Quick cut transition flash on project switch */}
        <div
          className={`absolute inset-0 bg-[#0A0A0A] pointer-events-none transition-opacity duration-150 ${
            cutFlash ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Corner crop marks */}
        <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#EDEDED]/70 pointer-events-none" />
        <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#EDEDED]/70 pointer-events-none" />
        <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#EDEDED]/70 pointer-events-none" />
        <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#EDEDED]/70 pointer-events-none" />

        {/* Dynamic RAW / GRADED labels */}
        <div
          className={`absolute top-5 left-5 bg-[#0A0A0A]/85 border border-white/15 px-2.5 py-1 font-mono-tech text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-[#EDEDED]/85 pointer-events-none transition-opacity duration-150 ${
            position < 16 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {project.rawLabel}
        </div>
        <div
          className={`absolute top-5 right-5 bg-[#0A0A0A]/85 border border-[#D7FF1F]/60 px-2.5 py-1 font-mono-tech text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-[#D7FF1F] pointer-events-none transition-opacity duration-150 ${
            position > 84 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {project.gradedLabel}
        </div>

        {/* First-interaction hint */}
        {!hasInteracted && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-[#0A0A0A]/90 border border-[#D7FF1F]/60 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#D7FF1F] pointer-events-none whitespace-nowrap">
            &larr; DRAG TO GRADE &rarr;
          </div>
        )}

        {/* Editor Playhead Drag Handle */}
        <div
          className="absolute inset-y-0 w-[2px] bg-[#D7FF1F] -translate-x-1/2 pointer-events-none z-10"
          style={{ left: `${position}%` }}
        >
          {/* Top playhead cap with live timecode */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="bg-[#D7FF1F] text-[#0A0A0A] font-mono-tech text-[10px] font-semibold px-2 py-0.5 tracking-[0.1em] whitespace-nowrap tabular-nums">
              {liveTc}
            </div>
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[7px] border-t-[#D7FF1F]" />
          </div>

          {/* Center tactile grip (bigger touch target on mobile) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 md:w-9 md:h-9 bg-[#0A0A0A]/90 border border-[#D7FF1F] flex items-center justify-center gap-1">
            <span className="w-[1px] h-4 bg-[#D7FF1F]" />
            <span className="w-[1px] h-4 bg-[#D7FF1F]" />
          </div>
        </div>
      </div>

      {/* Caption strip beneath slider */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
        <span className="text-[#EDEDED]">{project.caption}</span>
        <span className="text-[#6B6B6B]">
          {project.camera} <span className="mx-1.5" aria-hidden="true">/</span> {project.lut}
        </span>
      </div>
    </div>
  );
}
