import type { ReactNode } from 'react'
import { colors, spacing, radii } from '../../design-system/tokens'

type CardProps = {
  children: ReactNode
  variant?: 'default' | 'subtle'
}

export function Card({ children, variant = 'default' }: CardProps) {
  return (
    <section className={`ds-card ds-card--${variant}`}>
      {children}
    </section>
  )
}

export const cardStyles = `
  .ds-card {
    border-radius: ${radii.md}px;
    border: 1px solid ${colors.borderSubtle};
    padding: ${spacing[24]}px;
    background-color: #ffffff;
    box-sizing: border-box;
  }

  .ds-card--subtle {
    background-color: rgba(255, 255, 255, 0.75);
  }
`

