import { useEffect, useState } from 'react';
import { formatTimecode24 } from './Timecode';

interface PageLoaderProps {
  onComplete: () => void;
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(100);
      setExiting(true);
      const t = window.setTimeout(onComplete, 80);
      return () => window.clearTimeout(t);
    }

    const duration = 1150;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Fast start, crisp snap settle
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(onComplete, 340);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const timecode = formatTimecode24(progress / 100, 12);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col justify-between p-6 md:p-10 transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
      aria-live="polite"
      aria-label="Loading sequence"
    >
      <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B]">
        <span>CUTS &amp; FRAMES ACADEMY</span>
        <span>24.000 FPS</span>
      </div>

      <div className="flex flex-col items-start md:items-center gap-4">
        <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D7FF1F]">
          {progress >= 100 ? '[SEQUENCE READY]' : '[LOADING TIMELINE]'}
        </div>
        <div className="font-mono-tech text-[clamp(2.5rem,9vw,7.5rem)] leading-none tracking-[0.04em] text-[#EDEDED] tabular-nums">
          {timecode}
        </div>
        <div className="w-full max-w-md h-[1px] bg-white/[0.12] relative overflow-hidden mt-3">
          <div
            className="absolute inset-y-0 left-0 bg-[#D7FF1F] transition-[transform] duration-75"
            style={{ width: '100%', transformOrigin: 'left', transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>

      <div className="flex items-end justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em]">
        <span className="text-[#6B6B6B]">SEQ_MAIN_2026</span>
        <span className="text-[#EDEDED] tabular-nums">{String(progress).padStart(3, '0')}%</span>
      </div>
    </div>
  );
}
