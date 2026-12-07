import type { SiteConfig } from '@/shared/types';
import { teamBase } from './team';

export const siteConfig: SiteConfig = {
  name: 'PRISM4',
  socials: [],
  stats: [
    { id: 'members', value: teamBase.length },
    { id: 'packages', value: 4 },
    { id: 'languages', value: 2 },
  ],
};
