import type { ReactNode } from 'react'
import { typography, colors } from '../../design-system/tokens'

type HeadingProps = {
  children: ReactNode
  level?: 1 | 2 | 3 | 4
  className?: string
}

export function Heading({ children, level = 2, className }: HeadingProps) {
  const sizeByLevel: Record<number, number> = {
    1: 28,
    2: 22,
    3: 18,
    4: 16,
  }

  if (level === 1) {
    return (
      <h1
        className={className}
        style={{
          margin: 0,
          fontFamily: typography.fontFamilySerif,
          fontSize: sizeByLevel[level],
          lineHeight: 1.5,
          color: colors.text,
        }}
      >
        {children}
      </h1>
    )
  }

  if (level === 2) {
    return (
      <h2
        className={className}
        style={{
          margin: 0,
          fontFamily: typography.fontFamilySerif,
          fontSize: sizeByLevel[level],
          lineHeight: 1.5,
          color: colors.text,
        }}
      >
        {children}
      </h2>
    )
  }

  if (level === 3) {
    return (
      <h3
        className={className}
        style={{
          margin: 0,
          fontFamily: typography.fontFamilySerif,
          fontSize: sizeByLevel[level],
          lineHeight: 1.5,
          color: colors.text,
        }}
      >
        {children}
      </h3>
    )
  }

  return (
    <h4
      className={className}
      style={{
        margin: 0,
        fontFamily: typography.fontFamilySerif,
        fontSize: sizeByLevel[level],
        lineHeight: 1.5,
        color: colors.text,
      }}
    >
      {children}
    </h4>
  )
}

