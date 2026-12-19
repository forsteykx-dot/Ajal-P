import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import { SectionLabel } from './SectionLabel';

interface FooterProps {
  onBackToTop: () => void;
}

const NAV_ITEMS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: 'mailto:hello@cutsframes.academy' },
];

const SOCIAL_ITEMS = [
  { label: 'Instagram', href: '#footer' },
  { label: 'YouTube', href: '#footer' },
  { label: 'Behance', href: '#footer' },
  { label: 'LinkedIn', href: '#footer' },
  { label: 'Vimeo', href: '#footer' },
];

export function Footer({ onBackToTop }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setError('Enter your email address to subscribe.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="footer"
      className="pt-16 md:pt-24 pb-8 px-4 md:px-10 lg:px-12 bg-[#0A0A0A] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionLabel label="[END — EXPORT]" meta="MASTER OUTPUT · 2026" />

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Navigation column */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="nav-link-wipe font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#EDEDED]/85 hover:text-[#D7FF1F] transition-colors inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social column */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-5">
              Social
            </h3>
            <ul className="space-y-3">
              {SOCIAL_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => e.preventDefault()}
                    className="nav-link-wipe font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#EDEDED]/85 hover:text-[#D7FF1F] transition-colors inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-5">
              Contact
            </h3>
            <div className="space-y-3 font-mono-tech text-[12px] tracking-[0.06em]">
              <a
                href="mailto:hello@cutsframes.academy"
                className="block text-[#EDEDED] hover:text-[#D7FF1F] transition-colors break-all"
              >
                hello@cutsframes.academy
              </a>
              <p className="text-[#6B6B6B] leading-[1.6] uppercase text-[11px] tracking-[0.12em]">
                214 Mercer Street, Suite 4B
                <br />
                New York &amp; Remote Worldwide
              </p>
            </div>
          </div>

          {/* Newsletter column */}
          <div className="md:col-span-5">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-5">
              Newsletter — Weekly Cut Notes
            </h3>
            <p className="text-[15px] leading-[1.55] text-[#EDEDED]/75 mb-6 max-w-md">
              One timeline breakdown, one grading tip, and fresh raw practice clips every Tuesday.
            </p>

            {subscribed ? (
              <div className="border border-[#D7FF1F] bg-[#111111] p-4 flex items-center gap-3">
                <span className="w-6 h-6 bg-[#D7FF1F] text-[#0A0A0A] flex items-center justify-center shrink-0">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#EDEDED]">
                  Subscribed. Check your inbox for Tuesday&apos;s raw clip pack.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="max-w-md">
                <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                  <div className="flex-1">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="YOUR@EMAIL.COM"
                      className="w-full bg-transparent border-b border-white/30 focus:border-[#D7FF1F] py-3 font-mono-tech text-[12px] tracking-[0.12em] text-[#EDEDED] placeholder:text-[#6B6B6B] outline-none transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 bg-[#D7FF1F] text-[#0A0A0A] hover:bg-[#EDEDED] font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p className="mt-2.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#D7FF1F]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Giant CUTS & FRAMES wordmark */}
        <div className="mt-16 md:mt-24 border-t border-white/[0.12] pt-6 md:pt-8 select-none">
          <div className="font-display uppercase text-[#EDEDED] leading-[0.82] tracking-[-0.02em] text-[clamp(3.3rem,14.8vw,13.4rem)] whitespace-nowrap overflow-hidden">
            CUTS <span className="text-[#D7FF1F]">&amp;</span> FRAMES
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 pt-6 border-t border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B]">
          <div>&copy; 2026 Cuts &amp; Frames Academy. All rights reserved.</div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#footer"
              onClick={(e) => e.preventDefault()}
              className="hover:text-[#EDEDED] transition-colors"
            >
              Privacy
            </a>
            <a
              href="#footer"
              onClick={(e) => e.preventDefault()}
              className="hover:text-[#EDEDED] transition-colors"
            >
              Terms
            </a>
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-2 text-[#EDEDED] hover:text-[#D7FF1F] transition-colors cursor-pointer min-h-[40px]"
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
              <span className="text-[#6B6B6B] tabular-nums">00:00:00:00</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
