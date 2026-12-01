export const EASE_SILK = [0.22, 1, 0.36, 1] as const
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const

export const SPRINGS = {
  pill: { type: 'spring', stiffness: 460, damping: 36, mass: 0.7 } as const,
  drawer: { duration: 0.22, ease: EASE_SILK } as const,
  drawerExit: { duration: 0.13, ease: [0.4, 0, 1, 1] as const },
  modal: { duration: 0.26, ease: EASE_SILK } as const,
} as const
