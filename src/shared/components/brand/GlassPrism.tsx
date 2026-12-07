import { useId } from 'react';
import { cn } from '@/shared/utils/cn';

interface GlassPrismProps {
  className?: string;
  draw?: boolean;
}

export function GlassPrism({ className, draw = false }: GlassPrismProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 600 520"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className={cn('overflow-hidden', className)}
    >
      <defs>
        <linearGradient id={`${uid}-edge`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ff5a00" />
          <stop offset="0.5" stopColor="#ff8a14" />
          <stop offset="0.82" stopColor="#ffb000" />
          <stop offset="1" stopColor="#7a8bff" />
        </linearGradient>
        <linearGradient id={`${uid}-l`} x1="0.4" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#ff5a00" stopOpacity="0.34" />
          <stop offset="0.7" stopColor="#ff7200" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#ffb000" stopOpacity="0.22" />
          <stop offset="0.6" stopColor="#7a8bff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffb000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-core`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#ffb000" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </linearGradient>
      </defs>
      {}
      <path d="M300 24 580 500H300Z" fill={`url(#${uid}-r)`} />
      <path d="M300 24 20 500H300Z" fill={`url(#${uid}-l)`} />
      {}
      <path d="M300 24 190 222 365 222Z" fill={`url(#${uid}-sheen)`} />
      <path
        d="M300 112 480 448H120Z"
        fill={`url(#${uid}-core)`}
        stroke="#ffb066"
        strokeOpacity="0.2"
      />
      <path d="M300 24V500" stroke="#ffb066" strokeOpacity="0.14" />
      <path d="M180 288H420" stroke="#8ea0ff" strokeOpacity="0.14" />
      <path
        d="M300 24 580 500H20Z"
        stroke={`url(#${uid}-edge)`}
        strokeWidth="1.75"
        strokeLinejoin="round"
        className={draw ? 'draw' : undefined}
        style={
          draw ? ({ '--len': 1700, '--d': '500ms' } as React.CSSProperties) : undefined
        }
      />
    </svg>
  );
}
