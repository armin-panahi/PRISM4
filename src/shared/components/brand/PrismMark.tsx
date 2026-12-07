import { useId } from 'react';

export function PrismMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF9A3D" />
          <stop offset="1" stopColor="#FF6A00" />
        </linearGradient>
        <mask id={`${uid}-m`}>
          <rect width="32" height="32" fill="#fff" />
          <path d="M16 15.5 21 24.5H11Z" fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-m)`}>
        <path d="M16 3 30 28H16Z" fill={`url(#${uid}-g)`} />
        <path d="M16 3 2 28H16Z" fill="#E05A00" />
      </g>
    </svg>
  );
}
