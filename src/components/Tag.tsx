import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}

export function Tag({ children, accent = false, className = '' }: TagProps) {
  return (
    <span
      className={`font-mono-tech text-[11px] uppercase tracking-[0.14em] whitespace-nowrap ${
        accent ? 'text-[#D7FF1F]' : 'text-[#6B6B6B]'
      } ${className}`}
    >
      {children}
    </span>
  );
}
