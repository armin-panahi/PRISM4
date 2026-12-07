import type { PerformanceTier } from '@/shared/hooks/usePerformanceProfile';
import type { HeroItem } from '../data/heroItems';
import { HeroVisual } from './HeroVisual';

export function HeroVisualSlot({
  items,
  tier = 'high',
}: {
  items: HeroItem[];
  tier?: PerformanceTier;
}) {
  return <HeroVisual items={items} tier={tier} />;
}
