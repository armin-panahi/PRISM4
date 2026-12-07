import { memo } from 'react';
import { Parallax } from '@/shared/components/ui/Parallax';
import type { PerformanceTier } from '@/shared/hooks/usePerformanceProfile';

export const HeroBackdrop = memo(function HeroBackdrop({
  tier = 'high',
}: {
  tier?: PerformanceTier;
}) {
  if (tier === 'lite') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]"
      >
        <div
          className="absolute inset-0 opacity-85 dark:opacity-100"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 88% 58% at 50% 0%, var(--section-glow-warm), transparent), radial-gradient(ellipse 70% 45% at 85% 32%, var(--section-glow-cool), transparent)',
          }}
        />
        <div className="to-canvas absolute inset-x-0 bottom-0 h-36 bg-linear-to-b from-transparent" />
        <span className="prism-seam absolute inset-x-[12%] bottom-0 h-px opacity-50" />
      </div>
    );
  }

  if (tier === 'balanced') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]"
      >
        <div
          className="absolute inset-0 opacity-80 dark:opacity-95"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 78% 58% at 48% 6%, var(--section-glow-warm), transparent), conic-gradient(from 210deg at 78% 24%, rgb(255 176 0 / 0.14), rgb(255 90 0 / 0.06) 24%, var(--section-glow-cool) 44%, transparent 64%)',
          }}
        />
        <svg
          viewBox="0 0 420 380"
          fill="none"
          className="absolute -end-24 top-16 w-[36rem] opacity-75"
        >
          <path d="M210 10 404 364H16Z" className="stroke-accent/25" />
          <path d="M210 92 342 332H78Z" className="stroke-indigo-400/20" />
        </svg>
        <div className="to-canvas absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent" />
        <span className="prism-seam absolute inset-x-[12%] bottom-0 h-px opacity-55" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]"
    >
      <div
        className="absolute inset-0 opacity-70 dark:opacity-95"
        style={{
          backgroundImage:
            'conic-gradient(from 212deg at 74% 26%, rgb(255 176 0 / 0.18), rgb(255 90 0 / 0.09) 20%, rgb(107 124 255 / 0.08) 38%, rgb(138 92 246 / 0.04) 48%, transparent 58%)',
        }}
      />

      <div className="px-layer absolute start-[16%] -top-56 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.2),transparent)] opacity-65 [--k:5px] dark:opacity-95" />
      <div className="px-layer absolute -start-64 -bottom-72 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.26),transparent)] opacity-55 [--k:-6px] dark:opacity-100" />
      <div className="px-layer absolute -end-32 -top-24 size-[36rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-60 [--k:4px] dark:opacity-95" />

      <Parallax distance={50} scope="section" className="absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <svg
          viewBox="0 0 420 380"
          fill="none"
          className="absolute -end-24 top-16 w-[40rem]"
        >
          <path d="M210 10 404 364H16Z" className="stroke-accent/30" />
          <path d="M210 92 342 332H78Z" className="stroke-indigo-400/22" />
          <path d="M210 156 290 302H130Z" className="stroke-prism-300/18" />
          <line x1="210" y1="10" x2="210" y2="364" className="stroke-prism-300/18" />
          <line x1="78" y1="332" x2="342" y2="180" className="stroke-indigo-400/12" />
        </svg>
        <svg
          viewBox="0 0 120 108"
          fill="none"
          className="absolute start-[45%] bottom-28 w-24"
        >
          <path d="M60 4 116 104H4Z" className="stroke-accent/40" />
          <path d="M60 4v100" className="stroke-indigo-400/25" />
        </svg>
      </Parallax>

      <div className="bg-grain absolute inset-0 opacity-[0.045] dark:opacity-[0.08]" />
      <div className="to-canvas absolute inset-x-0 bottom-0 h-44 bg-linear-to-b from-transparent" />
      <span className="prism-seam absolute inset-x-[12%] bottom-0 h-px opacity-55" />
    </div>
  );
});
