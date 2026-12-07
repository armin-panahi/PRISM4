import { useMemo } from 'react';
import { useMediaQuery, usePrefersReducedMotion } from './useMediaQuery';

export type PerformanceTier = 'high' | 'balanced' | 'lite';

export interface PerformanceProfile {
  tier: PerformanceTier;
  reducedMotion: boolean;
  isDesktop: boolean;
  isTablet: boolean;
  isMobile: boolean;
  saveData: boolean;
}

interface NavigatorHints {
  hardwareConcurrency?: number;
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

function readHardwareSignals() {
  if (typeof navigator === 'undefined') {
    return {
      lowCpu: false,
      modestCpu: false,
      lowMem: false,
      modestMem: false,
      saveData: false,
    };
  }
  const nav = navigator as Navigator & NavigatorHints;
  const cores =
    typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : undefined;
  const mem = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined;
  const conn = nav.connection;
  const slowNet = conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g';
  const saveData = Boolean(conn?.saveData || slowNet);

  return {
    lowCpu: cores !== undefined && cores <= 2,
    modestCpu: cores !== undefined && cores <= 4,
    lowMem: mem !== undefined && mem <= 2,
    modestMem: mem !== undefined && mem <= 4,
    saveData,
  };
}

/**
 * Adaptive, non-blocking rendering profile tailored for desktop, standard tablets,
 * and low-powered devices without delaying initial Hero paint.
 */
export function usePerformanceProfile(): PerformanceProfile {
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isTabletUp = useMediaQuery('(min-width: 768px)');
  const isTablet = isTabletUp && !isDesktop;
  const isMobile = !isTabletUp;

  return useMemo(() => {
    const { lowCpu, modestCpu, lowMem, modestMem, saveData } = readHardwareSignals();

    let tier: PerformanceTier = 'high';
    if (reducedMotion || saveData || lowCpu || lowMem || isMobile) {
      tier = 'lite';
    } else if (isTablet) {
      tier = modestCpu || modestMem ? 'lite' : 'balanced';
    } else if (modestCpu && modestMem) {
      tier = 'balanced';
    }

    return {
      tier,
      reducedMotion,
      isDesktop,
      isTablet,
      isMobile,
      saveData,
    };
  }, [isDesktop, isMobile, isTablet, reducedMotion]);
}
