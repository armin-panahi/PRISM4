import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CloseIcon, PlayIcon } from '@/shared/components/icons';
import { IconButton } from '@/shared/components/ui/IconButton';
import { siteConfig } from '@/shared/data/site';
import { useI18n } from '@/shared/hooks/useI18n';

const LABEL_CLASS =
  'group/story inline-flex min-h-11 items-center gap-3 rounded-full py-1 pe-3 text-[0.9375rem] font-semibold text-fg transition-colors hover:text-accent-text';

function PlayBadge() {
  return (
    <span className="border-line-strong bg-surface/60 group-hover/story:border-accent group-hover/story:bg-accent group-hover/story:text-accent-fg grid size-11 place-items-center rounded-full border transition">
      <PlayIcon size={14} fill="currentColor" className="ms-0.5 rtl:-scale-x-100" />
    </span>
  );
}

export function StoryButton() {
  const { t, locale } = useI18n();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const src = siteConfig.storyVideoSrc;
  const captionsSrc = siteConfig.storyCaptionsSrc;

  if (!src) {
    return (
      <Link to="/#about" className={LABEL_CLASS}>
        <PlayBadge />
        {t.hero.ctaSecondary}
      </Link>
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={LABEL_CLASS}
        onClick={() => dialogRef.current?.showModal()}
      >
        <PlayBadge />
        {t.hero.ctaSecondary}
      </button>
      <dialog
        ref={dialogRef}
        aria-label={t.a11y.storyVideo}
        onClose={() => {
          videoRef.current?.pause();
          triggerRef.current?.focus();
        }}
        onMouseDown={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="rounded-card border-line bg-canvas text-fg m-auto w-[min(92vw,64rem)] overflow-hidden border p-0 backdrop:bg-black/80"
      >
        <div className="relative">
          <video
            ref={videoRef}
            src={src}
            controls
            playsInline
            className="aspect-video w-full bg-black"
          >
            <track
              kind="captions"
              src={captionsSrc}
              srcLang={locale}
              label={t.a11y.storyVideo}
              default
            />
          </video>
          <IconButton
            label={t.a11y.closeVideo}
            variant="solid"
            size="sm"
            className="absolute end-3 top-3"
            onClick={() => dialogRef.current?.close()}
          >
            <CloseIcon size={16} />
          </IconButton>
        </div>
      </dialog>
    </>
  );
}
