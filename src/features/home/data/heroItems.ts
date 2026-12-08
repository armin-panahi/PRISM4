import type { Member, Slide } from '../../../shared/prism-design/types'

export interface HeroItem<T extends { id: string } = Member> {
  slide: Slide
  member: T
}

export function buildHeroItems<T extends { id: string }>(
  slides: readonly Slide[],
  team: readonly T[],
): HeroItem<T>[] {
  return slides.flatMap((slide) => {
    const member = team.find((candidate) => candidate.id === slide.memberId)
    return member ? [{ slide, member }] : []
  })
}
