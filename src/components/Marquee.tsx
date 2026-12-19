import { ALUMNI_STUDIOS } from '../data/content';

export function Marquee() {
  const repeated = [...ALUMNI_STUDIOS, ...ALUMNI_STUDIOS];

  return (
    <div className="mt-16 pt-10 border-t border-white/[0.12]">
      <div className="flex items-center justify-between mb-6 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B]">
        <span>ALUMNI NOW WORK AT</span>
        <span className="hidden sm:inline">HOVER TO PAUSE</span>
      </div>

      <div className="marquee-wrapper relative w-full overflow-hidden border-y border-white/[0.12] py-7">
        <div className="animate-marquee items-center">
          {repeated.map((studio, idx) => (
            <div
              key={`${studio.name}-${idx}`}
              className="flex items-center shrink-0"
              aria-hidden={idx >= ALUMNI_STUDIOS.length}
            >
              <span
                className={`${studio.style} text-[#EDEDED]/55 hover:text-[#EDEDED] transition-colors px-8 md:px-12 whitespace-nowrap`}
              >
                {studio.name}
              </span>
              <span className="w-1 h-1 bg-[#D7FF1F]/60 shrink-0" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
