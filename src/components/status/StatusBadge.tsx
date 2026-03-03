import type { ReactNode } from 'react'
import { colors, semanticColors, spacing, radii, motion } from '../../design-system/tokens'

type StatusTone = 'neutral' | 'success' | 'warning' | 'error'

type StatusBadgeProps = {
  tone?: StatusTone
  children: ReactNode
}

export function StatusBadge({ tone = 'neutral', children }: StatusBadgeProps) {
  return (
    <span className={`ds-status ds-status--${tone}`}>
      {children}
    </span>
  )
}

export const statusStyles = `
  .ds-status {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: ${radii.sm}px;
    padding: ${spacing[8]}px ${spacing[16]}px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    border: 1px solid ${colors.borderSubtle};
    color: ${colors.text};
    background-color: rgba(17, 17, 17, 0.02);
    transition:
      background-color ${motion.durationBase} ${motion.easingStandard},
      border-color ${motion.durationFast} ${motion.easingStandard},
      color ${motion.durationFast} ${motion.easingStandard};
  }

  .ds-status--success {
    border-color: ${semanticColors.success};
    color: ${semanticColors.success};
    background-color: rgba(47, 111, 78, 0.06);
  }

  .ds-status--warning {
    border-color: ${semanticColors.warning};
    color: ${semanticColors.warning};
    background-color: rgba(179, 131, 28, 0.06);
  }

  .ds-status--error {
    border-color: ${semanticColors.error};
    color: ${semanticColors.error};
    background-color: rgba(139, 31, 31, 0.06);
  }
`

