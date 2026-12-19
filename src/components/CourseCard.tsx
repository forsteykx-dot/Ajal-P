import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Course } from '../data/content';
import { Tag } from './Tag';

interface CourseCardProps {
  course: Course;
  onEnroll: (course: Course) => void;
}

const WAVEFORM_BARS = [
  24, 38, 18, 52, 74, 42, 28, 66, 92, 58, 34, 48, 84, 96, 62, 30, 44, 70, 52, 26, 40, 88, 76, 46,
  32, 60, 80, 44, 22, 36, 68, 90, 54, 28, 42, 72, 60, 38, 20, 48, 82, 64, 34, 56, 78, 42, 24, 30,
];

export function CourseCard({ course, onEnroll }: CourseCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className="group relative flex flex-col justify-between bg-[#111111] border border-white/[0.12] hover:border-[#D7FF1F] transition-colors duration-200 w-[84vw] sm:w-[440px] lg:w-[470px] shrink-0 snap-start select-none"
      draggable={false}
    >
      {/* Thumbnail media frame */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0A0A] border-b border-white/[0.12]">
        {course.visualType === 'waveform' || !course.image || imgError ? (
          <div className="w-full h-full flex flex-col justify-between p-5 bg-[#0A0A0A] relative overflow-hidden">
            <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B]">
              <span>A1 / STEREO BUS · 48KHZ</span>
              <span className="text-[#D7FF1F]">-14.0 LUFS</span>
            </div>

            <div className="flex items-center gap-[3px] h-24 w-full">
              {WAVEFORM_BARS.map((height, i) => {
                const isPeak = height >= 78;
                return (
                  <span
                    key={i}
                    className={`flex-1 transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-125 origin-center ${
                      isPeak ? 'bg-[#D7FF1F]' : 'bg-[#EDEDED]/55'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B] border-t border-white/[0.1] pt-2">
              <span>00:00:00</span>
              <span>J-CUT / L-CUT MARK</span>
              <span>00:04:12</span>
            </div>
          </div>
        ) : (
          <img
            src={course.image}
            alt={course.title}
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{ objectPosition: course.imagePosition ?? 'center center' }}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-[1.06] group-hover:brightness-110"
          />
        )}

        {/* Frame corner crop marks */}
        <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-white/60 pointer-events-none" />
        <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-white/60 pointer-events-none" />
        <span className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-white/60 pointer-events-none" />
        <span className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-white/60 pointer-events-none" />

        {/* Scene caption overlay */}
        <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em] pointer-events-none">
          <span className="bg-[#0A0A0A]/85 px-1.5 py-0.5 text-[#EDEDED]">
            {course.sceneCaption}
          </span>
          <span className="bg-[#0A0A0A]/85 px-1.5 py-0.5 text-[#D7FF1F] tabular-nums">
            {course.timecode}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 md:p-7 flex flex-col flex-1 justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-3">
            <Tag accent>[{course.index}]</Tag>
            <span className="text-[#6B6B6B] text-[10px]" aria-hidden="true">/</span>
            <Tag>{course.software}</Tag>
            <span className="text-[#6B6B6B] text-[10px]" aria-hidden="true">·</span>
            <Tag>{course.difficulty}</Tag>
          </div>

          <h3 className="font-display uppercase text-[32px] md:text-[38px] leading-[0.94] text-[#EDEDED] tracking-[0.005em] group-hover:text-[#D7FF1F] transition-colors duration-200">
            {course.title}
          </h3>

          <p className="mt-3 text-[15px] leading-[1.55] text-[#EDEDED]/75">
            {course.shortDesc}
          </p>
        </div>

        {/* Footer metadata + Enroll action */}
        <div className="pt-4 border-t border-white/[0.12] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
            <span className="text-[#6B6B6B]">{course.duration}</span>
            <span className="text-white/20" aria-hidden="true">|</span>
            <span className="text-[#EDEDED] font-semibold tabular-nums">{course.price}</span>
          </div>

          <button
            type="button"
            onClick={() => onEnroll(course)}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#EDEDED] group-hover:text-[#D7FF1F] transition-colors min-h-[40px] cursor-pointer"
          >
            <span>Enroll</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 ease-[cubic-bezier(0.7,0,0.2,1)] -translate-x-1 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
