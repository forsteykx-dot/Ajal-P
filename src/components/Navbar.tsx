import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { Timecode } from './Timecode';

interface NavbarProps {
  timecode: string;
  onEnroll: () => void;
}

const NAV_LINKS = [
  { label: 'Courses', href: '#courses', index: '01' },
  { label: 'Showcase', href: '#showcase', index: '02' },
  { label: 'Why Us', href: '#why-us', index: '03' },
  { label: 'Reviews', href: '#reviews', index: '04' },
];

export function Navbar({ timecode, onEnroll }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 md:left-[18px] right-0 z-50 h-[56px] md:h-[64px] bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/[0.12] px-4 md:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark with tiny play-triangle mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#EDEDED] hover:text-[#D7FF1F] transition-colors whitespace-nowrap shrink-0"
          aria-label="Cuts and Frames Academy home"
        >
          <span
            className="inline-block w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-[#D7FF1F]"
            aria-hidden="true"
          />
          <span className="font-display text-[20px] md:text-[22px] tracking-[0.03em] leading-none uppercase">
            Cuts &amp; Frames
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-wipe font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#EDEDED]/85 hover:text-[#D7FF1F] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Enroll button + Live Timecode (and mobile menu toggle) */}
        <div className="flex items-center gap-3 md:gap-5 shrink-0">
          <Timecode
            value={timecode}
            className="text-[11px] md:text-[12px] text-[#EDEDED] border-l border-white/[0.12] pl-3 md:pl-5 order-2 md:order-2"
          />
          <Button
            size="sm"
            onClick={onEnroll}
            className="hidden sm:inline-flex order-1"
          >
            Enroll now
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden order-3 inline-flex items-center justify-center w-11 h-11 text-[#EDEDED] hover:text-[#D7FF1F] transition-colors border-l border-white/[0.12] pl-2 -mr-2 cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <div
        className={`fixed inset-0 z-[48] bg-[#0A0A0A] lg:hidden flex flex-col justify-between pt-20 pb-8 px-6 transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] ${
          menuOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between border-b border-white/[0.12] pb-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B]">
          <span>[NAV / INDEX]</span>
          <span>24FPS · {timecode}</span>
        </div>

        <nav className="flex flex-col divide-y divide-white/[0.12] my-auto" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="group flex items-baseline justify-between py-5 min-h-[64px] text-[#EDEDED] hover:text-[#D7FF1F] transition-colors"
            >
              <span className="font-display text-[52px] sm:text-[64px] uppercase leading-[0.9] tracking-[-0.01em]">
                {link.label}
              </span>
              <span className="font-mono-tech text-[12px] text-[#6B6B6B] group-hover:text-[#D7FF1F]">
                [{link.index}]
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-4 pt-6 border-t border-white/[0.12]">
          <Button
            size="lg"
            className="w-full"
            onClick={() => {
              setMenuOpen(false);
              onEnroll();
            }}
          >
            Enroll now
          </Button>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B] text-center">
            hello@cutsframes.academy · Est. 2019
          </p>
        </div>
      </div>
    </>
  );
}
