import type { CSSProperties, ReactNode } from 'react'
import { spacing, type SpaceKey } from '../../design-system/tokens'

type StackProps = {
  children: ReactNode
  gap?: SpaceKey
  direction?: 'column' | 'row'
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'space-between'
  as?: keyof HTMLElementTagNameMap
  className?: string
  style?: CSSProperties
}

export function Stack({
  children,
  gap = '16',
  direction = 'column',
  align = 'stretch',
  justify = 'start',
  as: asProp = 'div',
  className,
  style,
}: StackProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: direction,
        alignItems:
          align === 'start'
            ? 'flex-start'
            : align === 'end'
              ? 'flex-end'
              : align,
        justifyContent:
          justify === 'start'
            ? 'flex-start'
            : justify === 'end'
              ? 'flex-end'
              : justify,
        gap: spacing[gap],
        ...style,
      }}
      data-as={asProp}
    >
      {children}
    </div>
  )
}

