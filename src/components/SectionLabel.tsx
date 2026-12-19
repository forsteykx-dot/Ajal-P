interface SectionLabelProps {
  label: string;
  meta?: string;
  className?: string;
}

export function SectionLabel({ label, meta, className = '' }: SectionLabelProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Cut mark divider: vertical tick + 1px hairline */}
      <div className="relative flex items-center w-full mb-5" aria-hidden="true">
        <span className="block w-[1px] h-3.5 bg-[#D7FF1F] shrink-0" />
        <span className="block h-[1px] w-full bg-white/[0.12]" />
        <span className="block w-[1px] h-2 bg-white/30 shrink-0" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono-tech text-[11px] md:text-[12px] uppercase tracking-[0.16em] text-[#D7FF1F]">
          {label}
        </span>
        {meta && (
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B]">
            {meta}
          </span>
        )}
      </div>
    </div>
  );
}
