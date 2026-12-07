import { useId } from 'react';
import type { PortraitVariant } from '@/shared/types';

const HAIR: Record<PortraitVariant, string> = {
  short: 'M139 226C136 160 168 150 200 150s64 10 61 76c-11-30-33-42-61-42s-50 12-61 42Z',
  long: 'M136 236c-8-80 28-90 64-90s72 10 64 90l6 110c-22-6-26-40-26-76 0-56-18-82-44-82s-44 26-44 82c0 36-4 70-26 76Z',
  bun: 'M139 226C136 160 168 150 200 150s64 10 61 76c-11-30-33-42-61-42s-50 12-61 42Zm35-92a26 26 0 1 1 52 0 26 26 0 0 1-52 0Z',
  beard:
    'M139 226C136 160 168 150 200 150s64 10 61 76c-11-30-33-42-61-42s-50 12-61 42Zm3 24c4 62 112 62 116 0-14 32-102 32-116 0Z',
};

interface PortraitArtProps {
  variant: PortraitVariant;
  cutout?: boolean;
  accent?: string;
  className?: string;
}

export function PortraitArt({
  variant,
  cutout = false,
  accent = '#ff5a00',
  className,
}: PortraitArtProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b1407" />
          <stop offset="1" stopColor="#0a0605" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="36%" r="54%">
          <stop offset="0" stopColor={accent} stopOpacity="0.85" />
          <stop offset="0.55" stopColor={accent} stopOpacity="0.28" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1a1a" />
          <stop offset="1" stopColor="#070707" />
        </linearGradient>
        <linearGradient id={`${uid}-head`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#262626" />
          <stop offset="1" stopColor="#0d0d0d" />
        </linearGradient>
      </defs>

      {cutout ? null : (
        <>
          <rect width="400" height="500" fill={`url(#${uid}-bg)`} />
          <rect width="400" height="500" fill={`url(#${uid}-glow)`} />
          {}
          <path
            d="M200 60 396 412H4Z"
            fill="none"
            stroke="#ffb066"
            strokeOpacity="0.28"
          />
          <path
            d="M200 132 316 360H84Z"
            fill="none"
            stroke="#ffb066"
            strokeOpacity="0.18"
          />
          <path
            d="M200 60v352M4 412l196-98 196 98"
            fill="none"
            stroke="#ffb066"
            strokeOpacity="0.1"
          />
        </>
      )}

      {}
      <path d="M36 500c0-100 74-150 164-150s164 50 164 150Z" fill={`url(#${uid}-body)`} />
      <rect x="174" y="288" width="52" height="76" rx="24" fill="#101010" />
      <ellipse cx="200" cy="232" rx="60" ry="72" fill={`url(#${uid}-head)`} />
      <path d={HAIR[variant]} fill="#050505" fillRule="evenodd" />

      {}
      <g fill="none" stroke="#ffb066" strokeLinecap="round">
        <path d="M262 226c3 38-12 68-38 80" strokeWidth="3" strokeOpacity="0.95" />
        <path d="M138 232c-2 22 4 44 16 58" strokeWidth="2" strokeOpacity="0.4" />
        <path d="M200 350c90 0 164 50 164 150" strokeWidth="3" strokeOpacity="0.7" />
        <path d="M200 350c-90 0-164 50-164 150" strokeWidth="2" strokeOpacity="0.3" />
      </g>
    </svg>
  );
}
