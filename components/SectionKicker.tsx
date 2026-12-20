'use client';

interface SectionKickerProps {
  label: string;
}

export function SectionKicker({ label }: SectionKickerProps) {
  return (
    <div className="flex justify-center">
      <span className="accent-kicker inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-[12px] font-medium tracking-wide text-white whitespace-nowrap shrink-0">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-white/95 shadow-[0_0_6px_rgba(255,255,255,0.9)]"
        />
        {label}
      </span>
    </div>
  );
}
