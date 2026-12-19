interface TimelineChromeProps {
  scrollProgress: number;
}

export function TimelineChrome({ scrollProgress }: TimelineChromeProps) {
  const pct = Math.max(0, Math.min(100, scrollProgress * 100));

  return (
    <>
      {/* Desktop: fixed thin vertical playhead rail on left edge */}
      <div
        className="hidden md:block fixed top-0 bottom-0 left-0 w-[18px] z-40 pointer-events-none select-none border-r border-white/[0.08] bg-[#0A0A0A]/80"
        aria-hidden="true"
      >
        {/* Subtle tick marks along the timeline rail */}
        <div className="absolute inset-0 flex flex-col justify-between py-20 opacity-40">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className={`block bg-white/40 ml-auto ${i % 4 === 0 ? 'w-2.5 h-[1px]' : 'w-1.5 h-[1px]'}`}
            />
          ))}
        </div>

        {/* Acid yellow progress fill line */}
        <div
          className="absolute top-0 right-[-1px] w-[1px] bg-[#D7FF1F]"
          style={{ height: `${pct}%` }}
        />

        {/* Moving playhead head marker */}
        <div
          className="absolute right-[-5px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-[#D7FF1F]"
          style={{ top: `calc(${pct}% - 2px)` }}
        />
      </div>

      {/* Mobile: fixed thin top progress bar */}
      <div
        className="md:hidden fixed top-0 left-0 right-0 h-[2px] z-[60] bg-white/[0.08] pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#D7FF1F] origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </>
  );
}
