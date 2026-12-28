export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
export const HERO_FALLBACK_IMAGE = '/uploads/home1/IMG_2153-min-2-scaled.webp';
export const HERO_IMAGES = [
  '/uploads/faccon-hero/faccon-hero-1.jpg',
  '/uploads/faccon-hero/faccon-hero-2.jpg',
  '/uploads/faccon-hero/faccon-hero-3.jpg',
  '/uploads/faccon-hero/faccon-hero-4.jpg',
];
export const HERO_INTERVAL = 5e3;
export const viewport = {
  once: true,
  margin: '0px 0px -10% 0px',
  amount: 0.2,
};
export const stagger = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};
export const fadeUpSmall = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
export const popIn = {
  hidden: {
    opacity: 0,
    scale: 0.94,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
