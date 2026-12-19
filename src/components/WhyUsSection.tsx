import { WHY_US_ROWS } from '../data/content';
import { SectionLabel } from './SectionLabel';

export function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="py-16 md:py-24 px-4 md:px-10 lg:px-12 border-b border-white/[0.12]"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionLabel label="[A1 / 03 — WHY US]" meta="FOUR PRINCIPLES · ZERO FILLER" />

        <h2 className="mt-6 md:mt-8 font-display uppercase text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.88] text-[#EDEDED]">
          BUILT LIKE A <span className="text-[#D7FF1F]">POST HOUSE</span>
        </h2>

        <div className="mt-12 md:mt-14 border-t border-white/[0.12]">
          {WHY_US_ROWS.map((row) => (
            <div
              key={row.index}
              className="group relative border-b border-white/[0.12] py-7 md:py-10 transition-[padding,background-color] duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] hover:py-9 md:hover:py-12 hover:bg-[#111111]/80 px-2 md:px-4 -mx-2 md:-mx-4 overflow-hidden"
            >
              <div className="grid grid-cols-12 gap-4 md:gap-6 items-center">
                {/* Big editorial index number */}
                <div className="col-span-3 md:col-span-2">
                  <span className="font-display text-[48px] sm:text-[64px] md:text-[84px] leading-none text-[#EDEDED]/40 group-hover:text-[#D7FF1F] transition-colors duration-200 tabular-nums">
                    {row.index}
                  </span>
                </div>

                {/* Title + description */}
                <div className="col-span-9 md:col-span-7 flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="font-display uppercase text-[32px] sm:text-[42px] md:text-[52px] leading-[0.94] text-[#EDEDED]">
                      {row.title}
                    </h3>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#D7FF1F]">
                      {row.stat}
                    </span>
                  </div>
                  <p className="text-[16px] md:text-[18px] leading-[1.45] text-[#EDEDED]/85 max-w-xl">
                    {row.description}
                  </p>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#6B6B6B] max-w-xl">
                    {row.detail}
                  </p>
                </div>

                {/* Sliding thumbnail on hover (desktop) */}
                <div className="hidden md:flex col-span-3 justify-end">
                  <div className="relative w-48 lg:w-56 aspect-[16/9] border border-white/[0.15] overflow-hidden bg-[#0A0A0A] opacity-0 translate-x-6 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-[cubic-bezier(0.7,0,0.2,1)]">
                    <img
                      src={row.image}
                      alt={row.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1.5 left-1.5 bg-[#0A0A0A]/85 px-1.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#D7FF1F]">
                      {row.caption}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
