import type { HeroSlogan } from '@/i18n/types';
import { cn } from '@/shared/utils/cn';
import { useTypewriter } from '../hooks/useTypewriter';

interface TypewriterPhraseProps {
  phrases: readonly HeroSlogan[];
  className?: string;
}

export function TypewriterPhrase({ phrases, className }: TypewriterPhraseProps) {
  const {
    line1Text,
    line2Text,
    activeLine,
    activeFullPhrase,
    isStatic,
    isTypingOrDeleting,
  } = useTypewriter({
    phrases,
  });

  const caret = !isStatic ? (
    <span
      className={cn(
        'typewriter-caret ms-[0.06em] inline-block h-[0.82em] w-[0.065em] min-w-[2.5px] rounded-full align-[-0.08em]',
        isTypingOrDeleting && 'is-active',
      )}
    />
  ) : null;

  return (
    <span className="mt-2 grid w-full max-w-full min-w-0 sm:mt-3">
      {/* Accessible full slogan announced as a complete sentence rather than per-character updates */}
      <span className="sr-only">{activeFullPhrase}</span>

      {/* Ghost layers reserve exact two-line geometry for every slogan pair to keep CLS at 0 */}
      {phrases.map((slogan) => (
        <span
          key={`${slogan.line1}__${slogan.line2}`}
          aria-hidden="true"
          className={cn(
            'pointer-events-none invisible col-start-1 row-start-1 flex min-w-0 flex-col gap-1 pe-[0.22em] select-none sm:gap-1.5',
            className,
          )}
        >
          <span className="block break-words">{slogan.line1}</span>
          <span className="block break-words">{slogan.line2}</span>
        </span>
      ))}

      {/* Active typed two-line slogan composition */}
      <span
        aria-hidden="true"
        className={cn(
          'col-start-1 row-start-1 flex min-w-0 flex-col gap-1 sm:gap-1.5',
          className,
        )}
      >
        <span className="block min-h-[1lh] break-words">
          <span className="text-gradient">{line1Text}</span>
          {activeLine === 1 ? caret : null}
        </span>
        <span className="block min-h-[1lh] break-words">
          <span className="text-gradient-secondary">{line2Text}</span>
          {activeLine === 2 ? caret : null}
        </span>
      </span>
    </span>
  );
}
