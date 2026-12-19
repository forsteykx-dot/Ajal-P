import { Play } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/content';
import { Button } from './Button';
import { SectionLabel } from './SectionLabel';

interface HeroProps {
  ready: boolean;
  onStartLearning: () => void;
  onWatchReel: () => void;
}

const MINI_TIMELINE_CLIPS = [
  { id: 'c1', label: 'A_CAM_001.MOV', span: 'w-[22%]', track: 'V1', active: false },
  { id: 'c2', label: 'GRADE_2383.DRX', span: 'w-[30%]', track: 'V2', active: true },
  { id: 'c3', label: 'TITLE_CARD.AE', span: 'w-[18%]', track: 'V1', active: false },
  { id: 'c4', label: 'FOLEY_MIX.WAV', span: 'w-[20%]', track: 'A1', active: false },
  { id: 'c5', label: 'END_TAG.MOV', span: 'w-[10%]', track: 'V1', active: false },
];

export function Hero({ ready, onStartLearning, onWatchReel }: HeroProps) {
  return (
    <section
      id="top"
      className="pt-20 md:pt-24 pb-10 md:pb-16 px-4 md:px-10 lg:px-12 border-b border-white/[0.12]"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionLabel label="[V1 / 00 — INTRO]" meta="(SINCE 2019) · 24FPS SEQUENCE" />

        {/* Asymmetric 12-column hero composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-6 md:mt-8 items-end">
          {/* Headline block */}
          <div className="lg:col-span-7 flex flex-col">
            <h1 className="font-display uppercase text-[#EDEDED] leading-[0.86] tracking-[-0.02em] text-[clamp(4.4rem,13vw,11.2rem)]">
              <span className={`block overflow-hidden ${ready ? 'animate-cut-in' : 'opacity-0'}`}>
                CUT LIKE
              </span>
              <span
                className={`block overflow-hidden ${ready ? 'animate-cut-in' : 'opacity-0'}`}
                style={{ animationDelay: '110ms' }}
              >
                <span className="text-[#D7FF1F]">A PRO.</span>
              </span>
            </h1>

            <p className="mt-6 md:mt-8 max-w-xl text-[16px] md:text-[18px] leading-[1.55] text-[#EDEDED]/85">
              Learn video editing, color grading and motion graphics from working editors. Live
              projects, real feedback, a portfolio studios hire from.
            </p>

            <div className="mt-7 md:mt-8 flex flex-wrap items-center gap-4 md:gap-6">
              <Button size="lg" onClick={onStartLearning}>
                Start learning
              </Button>
              <Button variant="ghost" size="lg" onClick={onWatchReel} className="group">
                <span>Watch the reel</span>
                <span
                  className="inline-block w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-[#D7FF1F] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.12] flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B]">
              <span className="text-[#D7FF1F]">4.9 / 5.0</span>
              <span aria-hidden="true">·</span>
              <span>FROM 2,400+ STUDENTS</span>
              <span aria-hidden="true">—</span>
              <span className="text-[#EDEDED]/80">87% LAND PAID WORK WITHIN 90 DAYS</span>
            </div>
          </div>

          {/* Right: Framed cinema reel visual */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={onWatchReel}
              className="group relative block w-full aspect-[16/10] lg:aspect-[16/11] bg-[#111111] border border-white/[0.12] hover:border-[#D7FF1F] transition-colors overflow-hidden cursor-pointer text-left"
              aria-label="Play Cuts and Frames Academy showreel"
            >
              {/* Frame image with hover scrub/zoom */}
              <img
                src={MEDIA_ASSETS.editingSuite}
                alt="Editor working inside a dark color grading suite with reference monitors"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-[1.06] group-hover:brightness-110"
              />

              {/* Subtle scrim for viewfinder legibility */}
              <div className="absolute inset-0 bg-[#0A0A0A]/25 group-hover:bg-[#0A0A0A]/15 transition-colors duration-300" />

              {/* Corner crop marks */}
              <span className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#EDEDED]/80 pointer-events-none" />
              <span className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-[#EDEDED]/80 pointer-events-none" />
              <span className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-[#EDEDED]/80 pointer-events-none" />
              <span className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-[#EDEDED]/80 pointer-events-none" />

              {/* Top viewfinder HUD */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between font-mono-tech text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-[#EDEDED]">
                <span className="inline-flex items-center gap-2 bg-[#0A0A0A]/80 px-2 py-1 border border-white/15">
                  <span className="w-1.5 h-1.5 bg-[#D7FF1F] animate-rec-blink" aria-hidden="true" />
                  REC
                </span>
                <span className="bg-[#0A0A0A]/80 px-2 py-1 border border-white/15 tabular-nums">
                  00:01:42:08
                </span>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 md:w-[72px] md:h-[72px] border border-[#EDEDED]/80 bg-[#0A0A0A]/70 group-hover:bg-[#D7FF1F] group-hover:border-[#D7FF1F] text-[#EDEDED] group-hover:text-[#0A0A0A] flex items-center justify-center transition-colors duration-200">
                  <Play size={22} className="translate-x-0.5" fill="currentColor" />
                </span>
              </div>

              {/* Bottom caption */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono-tech text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-[#EDEDED]/90">
                <span className="bg-[#0A0A0A]/80 px-2 py-1 border border-white/15">
                  REEL 2026 / 01:42
                </span>
                <span className="bg-[#0A0A0A]/80 px-2 py-1 border border-white/15 text-[#D7FF1F]">
                  2.39:1
                </span>
              </div>
            </button>

            <div className="mt-2.5 flex items-center justify-between font-mono-tech text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B]">
              <span>SCENE 01 / SUITE MASTER</span>
              <span>ARRI LOG-C · 24FPS</span>
            </div>
          </div>
        </div>

        {/* Mini Timeline Strip with moving playhead */}
        <div className="mt-10 md:mt-14 border border-white/[0.12] bg-[#111111] p-3 relative overflow-hidden">
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B] mb-2">
            <span>SEQUENCE: ACADEMY_PROMO_V4</span>
            <span>00:00:00:00 — 00:03:00:00</span>
          </div>

          <div className="relative flex gap-1 h-10 md:h-11 items-stretch">
            {/* Moving playhead line across the mini strip */}
            <div
              className="absolute inset-y-[-6px] left-0 right-0 pointer-events-none z-10 overflow-hidden"
              aria-hidden="true"
            >
              <div className="h-full w-full animate-hero-playhead">
                <div className="h-full w-[1px] bg-[#D7FF1F] relative">
                  <span className="block w-2 h-2 bg-[#D7FF1F] -translate-x-[3.5px]" />
                </div>
              </div>
            </div>

            {MINI_TIMELINE_CLIPS.map((clip) => (
              <div
                key={clip.id}
                className={`${clip.span} border ${
                  clip.active
                    ? 'border-[#D7FF1F]/60 bg-[#D7FF1F]/10 text-[#D7FF1F]'
                    : 'border-white/[0.12] bg-[#0A0A0A] text-[#EDEDED]/70'
                } px-2.5 flex flex-col justify-center overflow-hidden min-w-0`}
              >
                <span className="font-mono-tech text-[9px] text-[#6B6B6B] leading-none mb-1">
                  {clip.track}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] truncate">
                  {clip.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
