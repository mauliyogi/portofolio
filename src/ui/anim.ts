export const slideUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const slideUpFast = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export const popHover = {
  rest: { y: 0, scale: 1, boxShadow: "0 0 0 0 rgba(0,0,0,0)" },
  hover: {
    y: -6,
    scale: 1.02,
    boxShadow: "0 18px 40px -16px rgba(0,0,0,0.25)",
    transition: { type: "spring", stiffness: 260, damping: 18 },
  },
};

// Unified scroll-in animations with subtle blur + stagger
export const staggerContainer = (delay = 0) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: delay,
    },
  },
});

export const staggerItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

// Viewport config to trigger a bit earlier for smoother entry
export const inViewViewport = { once: true, margin: "-10% 0px", amount: 0.2 } as const;

