import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Pause, Play, X } from 'lucide-react';
import type { Course } from '../data/content';
import { Button } from './Button';
import { formatTimecode24 } from './Timecode';

export type ReelModalData = {
  title: string;
  subtitle: string;
  image: string;
  durationSec: number;
  sceneCaption: string;
};

interface ReelModalProps {
  reel: ReelModalData | null;
  onClose: () => void;
}

export function ReelModal({ reel, onClose }: ReelModalProps) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!reel) return;
    setPlaying(true);
    setProgress(0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [reel, onClose]);

  useEffect(() => {
    if (!reel || !playing) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + 0.015;
        return next >= 1 ? 0 : next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [reel, playing]);

  if (!reel) return null;

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#0A0A0A]/95 flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${reel.title} preview`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#111111] border border-white/20 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.12]">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#D7FF1F]">
            {reel.sceneCaption} — {reel.title}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#EDEDED] hover:text-[#D7FF1F] transition-colors cursor-pointer"
            aria-label="Close preview"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative aspect-[16/9] bg-[#0A0A0A] overflow-hidden">
          <img
            src={reel.image}
            alt={reel.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
              playing ? 'scale-[1.06]' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/20 pointer-events-none" />
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0A0A0A]/85 border border-white/15 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#EDEDED]">
            <span className={`w-1.5 h-1.5 bg-[#D7FF1F] ${playing ? 'animate-rec-blink' : 'opacity-40'}`} />
            {playing ? 'PLAYING' : 'PAUSED'}
          </div>
          <div className="absolute top-4 right-4 bg-[#0A0A0A]/85 border border-white/15 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#D7FF1F] tabular-nums">
            {formatTimecode24(progress, reel.durationSec)}
          </div>
        </div>

        {/* Simulated timeline transport bar */}
        <div className="p-4 md:p-5 border-t border-white/[0.12] flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="w-10 h-10 bg-[#D7FF1F] text-[#0A0A0A] hover:bg-[#EDEDED] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            aria-label={playing ? 'Pause reel' : 'Play reel'}
          >
            {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" className="translate-x-0.5" />}
          </button>

          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              setProgress(ratio);
            }}
            className="flex-1 h-8 flex items-center cursor-pointer"
            aria-label="Scrub reel playback"
          >
            <span className="block w-full h-[2px] bg-white/15 relative">
              <span
                className="block absolute inset-y-0 left-0 bg-[#D7FF1F]"
                style={{ width: `${progress * 100}%` }}
              />
            </span>
          </button>

          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B] shrink-0 hidden sm:inline">
            {reel.subtitle}
          </span>
        </div>
      </div>
    </div>
  );
}

interface EnrollModalProps {
  open: boolean;
  mode: 'enroll' | 'workshop';
  selectedCourse: Course | null;
  onClose: () => void;
}

export function EnrollModal({ open, mode, selectedCourse, onClose }: EnrollModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setError('');
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim()) {
      setError('Enter your full name.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#0A0A0A]/92 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'workshop' ? 'Reserve free workshop seat' : 'Course enrollment'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#111111] border border-white/20 p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.12] pb-4">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D7FF1F]">
            {mode === 'workshop' ? '[FREE WORKSHOP — LIVE]' : '[COHORT ENROLLMENT]'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#EDEDED] hover:text-[#D7FF1F] cursor-pointer"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>

        <h3 className="mt-6 font-display uppercase text-[36px] md:text-[44px] leading-[0.92] text-[#EDEDED]">
          {mode === 'workshop'
            ? 'RESERVE YOUR SEAT'
            : selectedCourse
            ? selectedCourse.title
            : 'JOIN NEXT COHORT'}
        </h3>

        {mode === 'enroll' && selectedCourse && (
          <div className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B]">
            {selectedCourse.software} · {selectedCourse.duration} ·{' '}
            <span className="text-[#EDEDED]">{selectedCourse.price}</span>
          </div>
        )}

        {submitted ? (
          <div className="mt-8 border border-[#D7FF1F] bg-[#0A0A0A] p-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 bg-[#D7FF1F] text-[#0A0A0A] flex items-center justify-center shrink-0">
                <Check size={14} strokeWidth={2.5} />
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#D7FF1F]">
                Confirmed
              </span>
            </div>
            <p className="text-[15px] leading-[1.55] text-[#EDEDED]/85">
              Thanks, {name.trim()}. We sent syllabus details and your timeline starter link to{' '}
              <span className="text-[#EDEDED]">{email.trim()}</span>.
            </p>
            <div className="pt-2">
              <Button variant="secondary" size="sm" onClick={onClose}>
                Back to sequence
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="enroll-name"
                className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B] mb-2"
              >
                Full name
              </label>
              <input
                id="enroll-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="ALEX RIVERA"
                className="w-full bg-[#0A0A0A] border border-white/20 focus:border-[#D7FF1F] px-4 py-3 font-mono-tech text-[12px] tracking-[0.1em] text-[#EDEDED] placeholder:text-[#6B6B6B] outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="enroll-email"
                className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B] mb-2"
              >
                Email address
              </label>
              <input
                id="enroll-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="YOU@STUDIO.COM"
                className="w-full bg-[#0A0A0A] border border-white/20 focus:border-[#D7FF1F] px-4 py-3 font-mono-tech text-[12px] tracking-[0.1em] text-[#EDEDED] placeholder:text-[#6B6B6B] outline-none"
              />
            </div>

            {error && (
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#D7FF1F]">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full">
              {mode === 'workshop' ? 'Confirm free seat' : 'Request cohort seat'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
