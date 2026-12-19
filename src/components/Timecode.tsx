export function formatTimecode24(progress: number, totalSeconds = 180): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const totalFrames = Math.floor(clamped * totalSeconds * 24);
  const frames = totalFrames % 24;
  const secondsTotal = Math.floor(totalFrames / 24);
  const seconds = secondsTotal % 60;
  const minutesTotal = Math.floor(secondsTotal / 60);
  const minutes = minutesTotal % 60;
  const hours = Math.floor(minutesTotal / 60);

  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

interface TimecodeProps {
  value: string;
  label?: string;
  className?: string;
}

export function Timecode({ value, label, className = '' }: TimecodeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono-tech tabular-nums tracking-[0.12em] whitespace-nowrap shrink-0 ${className}`}
    >
      {label && <span className="text-[#6B6B6B] text-[10px] uppercase">{label}</span>}
      <span>{value}</span>
    </span>
  );
}
