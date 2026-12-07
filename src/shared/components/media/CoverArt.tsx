import { useId, type ReactNode } from 'react';
import type { CoverVariant } from '@/shared/types';

const CODE_LINES: Array<[indent: number, accentWidth: number, width: number]> = [
  [0, 46, 90],
  [0, 30, 120],
  [18, 40, 110],
  [18, 26, 150],
  [36, 34, 80],
  [18, 58, 130],
  [0, 24, 60],
  [0, 40, 100],
];

const SCENES: Record<CoverVariant, () => ReactNode> = {
  editorial: () => (
    <g>
      <rect
        x="70"
        y="34"
        width="260"
        height="196"
        rx="14"
        className="fill-surface stroke-line-strong"
      />
      {[88, 100, 112].map((cx) => (
        <circle key={cx} cx={cx} cy="50" r="3.5" className="fill-line-strong" />
      ))}
      <rect x="92" y="76" width="132" height="13" rx="6.5" className="fill-accent" />
      <rect
        x="92"
        y="100"
        width="212"
        height="7"
        rx="3.5"
        className="fill-fg-subtle/40"
      />
      <rect
        x="92"
        y="114"
        width="168"
        height="7"
        rx="3.5"
        className="fill-fg-subtle/40"
      />
      <rect
        x="92"
        y="140"
        width="100"
        height="72"
        rx="9"
        className="fill-accent/20 stroke-accent/50"
      />
      <rect
        x="206"
        y="142"
        width="98"
        height="7"
        rx="3.5"
        className="fill-fg-subtle/40"
      />
      <rect
        x="206"
        y="156"
        width="80"
        height="7"
        rx="3.5"
        className="fill-fg-subtle/40"
      />
      <rect
        x="206"
        y="170"
        width="92"
        height="7"
        rx="3.5"
        className="fill-fg-subtle/40"
      />
      <rect x="206" y="196" width="52" height="16" rx="8" className="fill-accent/30" />
    </g>
  ),
  network: () => {
    const nodes: Array<[number, number]> = [
      [78, 70],
      [160, 44],
      [252, 84],
      [326, 52],
      [118, 168],
      [236, 178],
      [320, 162],
    ];
    return (
      <g>
        {nodes.map(([x, y]) => (
          <line
            key={`${x}${y}`}
            x1="200"
            y1="118"
            x2={x}
            y2={y}
            className="stroke-line-strong"
            strokeWidth="1.5"
          />
        ))}
        <line x1="78" y1="70" x2="160" y2="44" className="stroke-line-strong" />
        <line x1="252" y1="84" x2="326" y2="52" className="stroke-line-strong" />
        <line x1="236" y1="178" x2="320" y2="162" className="stroke-line-strong" />
        <line x1="118" y1="168" x2="78" y2="70" className="stroke-line-strong" />
        {nodes.map(([x, y]) => (
          <circle
            key={`n${x}${y}`}
            cx={x}
            cy={y}
            r="9"
            className="fill-surface stroke-accent/60"
            strokeWidth="1.5"
          />
        ))}
        <circle cx="200" cy="118" r="34" className="stroke-accent/30 fill-none" />
        <circle cx="200" cy="118" r="18" className="fill-accent" />
        <circle cx="200" cy="118" r="7" className="fill-accent-fg/70" />
      </g>
    );
  },
  board: () => (
    <g>
      {[44, 148, 252].map((x, col) => (
        <g key={x}>
          <rect
            x={x}
            y="36"
            width="104"
            height="188"
            rx="12"
            className="fill-surface/80 stroke-line"
          />
          <rect
            x={x + 12}
            y="48"
            width="38"
            height="7"
            rx="3.5"
            className={col === 1 ? 'fill-accent' : 'fill-fg-subtle/50'}
          />
          {[0, 1, 2].slice(0, col === 2 ? 1 : 3 - col).map((row) => (
            <rect
              key={row}
              x={x + 10}
              y={68 + row * 50}
              width="84"
              height="40"
              rx="8"
              className={
                col === 1 && row === 0
                  ? 'fill-accent/25 stroke-accent'
                  : 'fill-surface-raised stroke-line-strong'
              }
            />
          ))}
        </g>
      ))}
    </g>
  ),
  facets: () => (
    <g>
      <polygon points="0,250 120,86 214,250" className="fill-accent/55" />
      <polygon points="120,86 304,36 214,250" fill="#ff8a1f" fillOpacity="0.42" />
      <polygon points="304,36 400,162 214,250" fill="#ff6a00" fillOpacity="0.75" />
      <polygon points="214,250 400,162 400,250" fill="#b84400" fillOpacity="0.7" />
      <polygon points="0,250 0,120 120,86" fill="#ff6a00" fillOpacity="0.2" />
      <polygon points="0,40 120,86 0,120" fill="#ff8a1f" fillOpacity="0.22" />
      <polygon points="400,162 400,250 214,250" fill="#ff6a00" fillOpacity="0.32" />
      <polygon points="304,36 400,40 400,162" fill="#ff8a1f" fillOpacity="0.3" />
      <polygon
        points="120,86 214,250 304,36"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.25"
      />
      <polygon
        points="0,250 120,86 214,250"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.15"
      />
    </g>
  ),
  code: () => (
    <g>
      <rect
        x="56"
        y="30"
        width="288"
        height="190"
        rx="14"
        className="fill-surface stroke-line-strong"
      />
      {CODE_LINES.map(([indent, accentWidth, width], i) => (
        <g key={i}>
          <rect
            x={80 + indent}
            y={54 + i * 20}
            width={accentWidth}
            height="7"
            rx="3.5"
            className={i % 3 === 0 ? 'fill-accent' : 'fill-accent/45'}
          />
          <rect
            x={80 + indent + accentWidth + 8}
            y={54 + i * 20}
            width={width}
            height="7"
            rx="3.5"
            className="fill-fg-subtle/40"
          />
        </g>
      ))}
    </g>
  ),
  layers: () => (
    <g>
      {[
        { cy: 178, cls: 'fill-surface stroke-line-strong' },
        { cy: 138, cls: 'fill-surface-raised stroke-line-strong' },
        { cy: 98, cls: 'fill-accent/30 stroke-accent' },
      ].map(({ cy, cls }) => (
        <polygon
          key={cy}
          points={`200,${cy - 52} 322,${cy} 200,${cy + 52} 78,${cy}`}
          className={cls}
          strokeWidth="1.5"
        />
      ))}
      <circle cx="200" cy="98" r="9" className="fill-accent" />
    </g>
  ),
  pipeline: () => (
    <g>
      <path
        d="M70 108H330"
        className="stroke-line-strong"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <path d="M70 108H214" className="stroke-accent" strokeWidth="2" />
      {[70, 142, 214, 286, 330].slice(0, 4).map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy="108"
            r="20"
            className={i < 3 ? 'fill-accent' : 'fill-surface stroke-line-strong'}
            strokeWidth="1.5"
          />
          {i < 3 ? (
            <path
              d={`M${x - 7} 108l5 5 9-10`}
              className="stroke-accent-fg fill-none"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
        </g>
      ))}
      <rect
        x="60"
        y="160"
        width="280"
        height="56"
        rx="10"
        className="fill-surface/80 stroke-line"
      />
      <rect x="78" y="174" width="120" height="6" rx="3" className="fill-accent/70" />
      <rect x="78" y="190" width="190" height="6" rx="3" className="fill-fg-subtle/40" />
    </g>
  ),
};

export function CoverArt({
  variant,
  className,
}: {
  variant: CoverVariant;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={`overflow-hidden ${className ?? ''}`}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="400"
          y2="250"
        >
          <stop offset="0" style={{ stopColor: 'var(--surface-raised)' }} />
          <stop offset="1" style={{ stopColor: 'var(--canvas-alt)' }} />
        </linearGradient>
        <radialGradient
          id={`${uid}-glow`}
          gradientUnits="userSpaceOnUse"
          cx="330"
          cy="30"
          r="280"
        >
          <stop offset="0" stopColor="#ff6a00" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ff6a00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="400" height="250" fill={`url(#${uid}-bg)`} />
      <rect x="0" y="0" width="400" height="250" fill={`url(#${uid}-glow)`} />
      {SCENES[variant]()}
    </svg>
  );
}
