import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-mono-tech uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer select-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D7FF1F] focus-visible:outline-offset-2 disabled:opacity-40 disabled:cursor-not-allowed';

  const variants: Record<'primary' | 'secondary' | 'ghost', string> = {
    primary:
      'bg-[#D7FF1F] text-[#0A0A0A] font-semibold hover:bg-[#EDEDED] hover:text-[#0A0A0A] border border-[#D7FF1F] hover:border-[#EDEDED]',
    secondary:
      'bg-transparent text-[#EDEDED] border border-white/20 hover:border-[#D7FF1F] hover:text-[#D7FF1F]',
    ghost:
      'bg-transparent text-[#EDEDED] hover:text-[#D7FF1F] border border-transparent px-0',
  };

  const sizes: Record<'sm' | 'md' | 'lg', string> = {
    sm: 'text-[11px] min-h-[40px] md:min-h-[36px] px-4 py-2',
    md: 'text-[12px] min-h-[44px] px-6 py-3',
    lg: 'text-[12px] min-h-[48px] px-8 py-3.5',
  };

  const appliedSize = variant === 'ghost' ? 'text-[12px] min-h-[44px] py-2' : sizes[size];

  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${appliedSize} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
