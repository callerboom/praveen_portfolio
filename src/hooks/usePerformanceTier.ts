import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export type PerformanceTier = 'lite' | 'balanced' | 'high';

interface NetworkInfo {
  saveData?: boolean;
}

interface ExtendedNavigator extends Navigator {
  deviceMemory?: number;
  connection?: NetworkInfo;
}

function detectTier(reducedMotion: boolean): PerformanceTier {
  if (reducedMotion || typeof window === 'undefined') return 'lite';

  const nav = navigator as ExtendedNavigator;
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  const saveData = Boolean(nav.connection?.saveData);
  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  // Ultra-low-power / data-saver / tiny dual-core devices
  if (saveData || cores <= 2 || memory <= 2) return 'lite';

  // Phones, tablets, and mid-range laptops
  if (isMobile || isTouch || cores <= 4 || memory <= 4) return 'balanced';

  return 'high';
}

export function usePerformanceTier(): {
  tier: PerformanceTier;
  isTouch: boolean;
  isMobile: boolean;
} {
  const reducedMotion = useReducedMotion();
  const [state, setState] = useState<{
    tier: PerformanceTier;
    isTouch: boolean;
    isMobile: boolean;
  }>(() => ({
    tier: detectTier(reducedMotion),
    isTouch:
      typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse)').matches : false,
    isMobile:
      typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  }));

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqTouch = window.matchMedia('(pointer: coarse)');
    const update = () => {
      setState({
        tier: detectTier(reducedMotion),
        isTouch: mqTouch.matches,
        isMobile: mqMobile.matches,
      });
    };
    update();
    mqMobile.addEventListener('change', update);
    mqTouch.addEventListener('change', update);
    return () => {
      mqMobile.removeEventListener('change', update);
      mqTouch.removeEventListener('change', update);
    };
  }, [reducedMotion]);

  return state;
}
