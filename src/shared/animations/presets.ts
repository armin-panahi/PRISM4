import type { Transition, Variants } from 'motion/react';

export type RevealKind =
  'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideIn' | 'clipReveal' | 'prismRise';

export const PRISM_EASE = [0.16, 1, 0.3, 1] as const;

export const PRISM_SPRING: Transition = {
  type: 'spring',
  stiffness: 390,
  damping: 32,
  mass: 0.85,
};

export const PRISM_SNAPPY_SPRING: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 34,
  mass: 0.72,
};

export const PRISM_VIEWPORT = {
  once: true,
  amount: 0.14,
} as const;

export function gsapFrom(kind: RevealKind, dir: 1 | -1 = 1) {
  switch (kind) {
    case 'fadeIn':
      return {
        opacity: 0,
      };

    case 'scaleIn':
      return {
        opacity: 0,
        scale: 0.94,
        y: 14,
      };

    case 'slideIn':
      return {
        opacity: 0,
        x: 34 * dir,
      };

    case 'clipReveal':
      return {
        opacity: 0,
        y: 26,
        clipPath: 'inset(0% 0% 16% 0%)',
      };

    case 'prismRise':
      return {
        opacity: 0,
        y: 30,
        scale: 0.965,
      };

    case 'fadeUp':
    default:
      return {
        opacity: 0,
        y: 22,
      };
  }
}

export function buildRevealVariants(
  kind: RevealKind,
  dir: 1 | -1 = 1,
  delaySec = 0,
): Variants {
  const duration = kind === 'clipReveal' || kind === 'prismRise' ? 0.68 : 0.56;

  const transition: Transition = {
    duration,
    delay: delaySec,
    ease: PRISM_EASE,
  };

  switch (kind) {
    case 'fadeIn':
      return {
        hidden: {
          opacity: 0,
        },
        visible: {
          opacity: 1,
          transition: {
            duration: 0.4,
            delay: delaySec,
            ease: PRISM_EASE,
          },
        },
      };

    case 'scaleIn':
      return {
        hidden: {
          opacity: 0,
          scale: 0.94,
          y: 14,
        },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition,
        },
      };

    case 'slideIn':
      return {
        hidden: {
          opacity: 0,
          x: 34 * dir,
        },
        visible: {
          opacity: 1,
          x: 0,
          transition,
        },
      };

    case 'clipReveal':
      return {
        hidden: {
          opacity: 0,
          y: 26,
          clipPath: 'inset(0% 0% 16% 0%)',
        },
        visible: {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          transition,
        },
      };

    case 'prismRise':
      return {
        hidden: {
          opacity: 0,
          y: 30,
          scale: 0.965,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition,
        },
      };

    case 'fadeUp':
    default:
      return {
        hidden: {
          opacity: 0,
          y: 22,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition,
        },
      };
  }
}

export const TOUCH_TAP = {
  scale: 0.975,
} as const;

export const TOUCH_CARD_TAP = {
  scale: 0.985,
} as const;

export const BUTTON_TAP = {
  scale: 0.97,
} as const;

export const CARD_HOVER_SPRING: Transition = {
  duration: 0.24,
  ease: PRISM_EASE,
};

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: PRISM_EASE,
    },
  },
};

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.28,
      ease: PRISM_EASE,
    },
  },
};

export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.34,
      ease: PRISM_EASE,
    },
  },
};

export const slideIn: Variants = {
  hidden: {
    opacity: 0,
    x: 22,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.38,
      ease: PRISM_EASE,
    },
  },
};

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.04,
    },
  },
};

export const staggerCard: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: PRISM_EASE,
    },
  },
};
