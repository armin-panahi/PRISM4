import { Link } from 'react-router-dom';
import { useI18n } from '@/shared/hooks/useI18n';
import { cn } from '@/shared/utils/cn';
import { PrismMark } from './PrismMark';

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

export function Logo({ className, onClick }: LogoProps) {
  const { t } = useI18n();
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`PRISM4, ${t.nav.home}`}
      className={cn(
        'group rounded-control inline-flex min-h-11 items-center gap-2.5',
        className,
      )}
    >
      <span className="ring-accent/25 group-hover:ring-accent/55 grid size-9 place-items-center rounded-xl bg-[radial-gradient(circle_at_30%_25%,rgb(255_176_0/0.24),rgb(255_90_0/0.08)_65%,transparent)] ring-1 transition-[transform,box-shadow] duration-300 ring-inset group-hover:-translate-y-0.5">
        <PrismMark size={24} />
      </span>
      <span
        dir="ltr"
        className="text-fg text-xl font-semibold tracking-tight sm:text-[1.375rem]"
      >
        PRISM<span className="text-gradient">4</span>
      </span>
    </Link>
  );
}
