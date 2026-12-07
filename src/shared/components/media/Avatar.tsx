import { cn } from '@/shared/utils/cn';

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Avatar({
  name,
  size = 28,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      className={cn(
        'bg-accent-soft text-accent-text inline-grid shrink-0 place-items-center rounded-full font-semibold',
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
