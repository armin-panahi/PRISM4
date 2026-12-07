import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';

export interface GsapApi {
  gsap: typeof Gsap;
  ScrollTrigger: typeof ScrollTriggerType;
}

let cached: Promise<GsapApi> | null = null;

export function loadGsap(): Promise<GsapApi> {
  cached ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
    ([core, st]) => {
      core.gsap.registerPlugin(st.ScrollTrigger);
      return { gsap: core.gsap, ScrollTrigger: st.ScrollTrigger };
    },
  );
  return cached;
}
