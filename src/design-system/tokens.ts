export const colors = {
  background: '#F7F6F3',
  text: '#111111',
  accent: '#8B0000',
  // Supporting neutrals derived from text color, not additional hues
  textMuted: 'rgba(17, 17, 17, 0.7)',
  borderSubtle: 'rgba(17, 17, 17, 0.12)',
  borderStrong: 'rgba(17, 17, 17, 0.18)',
} as const

export const semanticColors = {
  accent: colors.accent,
  success: '#2F6F4E', // muted green within same calm family
  warning: '#B3831C', // muted amber within same calm family
  error: '#8B1F1F',
} as const

export const radii = {
  sm: 8,
  md: 8,
  lg: 8,
} as const

export type SpaceKey = '8' | '16' | '24' | '40' | '64'

export const spacing: Record<SpaceKey, number> = {
  8: 8,
  16: 16,
  24: 24,
  40: 40,
  64: 64,
}

export const typography = {
  fontFamilySerif:
    '-apple-system-ui-serif, ui-serif, \"Georgia\", \"Times New Roman\", serif',
  fontFamilySans:
    'system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif',
  bodySize: 16,
  bodyLineHeight: 1.7,
  maxTextWidth: 720,
} as const

export const motion = {
  durationFast: '150ms',
  durationBase: '180ms',
  easingStandard: 'ease-in-out',
} as const

