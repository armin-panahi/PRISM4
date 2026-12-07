import type { Member, Slide } from '@/shared/types';

export interface HeroItem {
  slide: Slide;
  member: Member;
}

export function buildHeroItems(slides: Slide[], team: Member[]): HeroItem[] {
  return slides.flatMap((slide) => {
    const member = team.find((m) => m.id === slide.memberId);
    return member ? [{ slide, member }] : [];
  });
}
