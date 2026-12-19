import { OUTCOMES } from '../data/content';
import { Counter } from './Counter';

export function OutcomesBand() {
  return (
    <section
      aria-label="Academy outcomes"
      className="bg-[#111111] border-b border-white/[0.12] px-4 md:px-10 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12]">
        {OUTCOMES.map((metric, idx) => (
          <div
            key={metric.id}
            className={`py-10 md:py-14 flex flex-col justify-between gap-2 ${
              idx % 2 === 1 ? 'pl-5 border-l border-white/[0.12] lg:border-l-0 lg:pl-8' : 'pr-4 lg:pl-8 lg:first:pl-0'
            }`}
          >
            <div className="font-display text-[clamp(3rem,6.5vw,5.4rem)] leading-[0.88] text-[#EDEDED]">
              <Counter
                target={metric.target}
                suffix={metric.suffix}
                decimals={metric.decimals}
              />
            </div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#D7FF1F] mt-2">
              {metric.label}
            </div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#6B6B6B]">
              {metric.sublabel}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
