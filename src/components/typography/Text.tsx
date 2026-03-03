import type { ReactNode } from 'react'
import { colors, typography } from '../../design-system/tokens'

type TextProps = {
  children: ReactNode
  as?: 'p' | 'span'
  variant?: 'body' | 'muted' | 'label'
  className?: string
}

export function Text({ children, as = 'p', variant = 'body', className }: TextProps) {
  const color =
    variant === 'muted' || variant === 'label' ? colors.textMuted : colors.text

  const fontSize = typography.bodySize

  if (as === 'span') {
    return (
      <span
        className={className}
        style={{
          margin: 0,
          color,
          fontSize,
          lineHeight: typography.bodyLineHeight,
          maxWidth: typography.maxTextWidth,
        }}
      >
        {children}
      </span>
    )
  }

  return (
    <p
      className={className}
      style={{
        margin: 0,
        color,
        fontSize,
        lineHeight: typography.bodyLineHeight,
        maxWidth: typography.maxTextWidth,
      }}
    >
      {children}
    </p>
  )
}

