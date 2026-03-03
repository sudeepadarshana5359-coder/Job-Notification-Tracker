import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { colors, motion, spacing, radii } from '../../design-system/tokens'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: ButtonVariant
}

export function Button({ children, variant = 'primary', ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      className={`ds-button ds-button--${variant} ${rest.className ?? ''}`.trim()}
    >
      {children}
    </button>
  )
}

export const buttonStyles = `
  .ds-button {
    border-radius: ${radii.md}px;
    padding: ${spacing[8]}px ${spacing[16]}px;
    font-size: 14px;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    border: 1px solid transparent;
    transition:
      background-color ${motion.durationBase} ${motion.easingStandard},
      color ${motion.durationBase} ${motion.easingStandard},
      border-color ${motion.durationFast} ${motion.easingStandard};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${spacing[8]}px;
    text-decoration: none;
    background-color: transparent;
    color: ${colors.text};
  }

  .ds-button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .ds-button--primary {
    background-color: ${colors.accent};
    color: #ffffff;
    border-color: ${colors.accent};
  }

  .ds-button--primary:hover:not(:disabled) {
    background-color: #6d0000;
    border-color: #6d0000;
  }

  .ds-button--secondary {
    background-color: transparent;
    border-color: ${colors.borderStrong};
    color: ${colors.text};
  }

  .ds-button--secondary:hover:not(:disabled) {
    border-color: ${colors.accent};
  }

  .ds-button--ghost {
    background-color: transparent;
    border-color: transparent;
    color: ${colors.accent};
  }

  .ds-button--ghost:hover:not(:disabled) {
    border-color: ${colors.borderSubtle};
    background-color: rgba(17, 17, 17, 0.02);
  }

  .ds-button:focus-visible {
    outline: 2px solid ${colors.accent};
    outline-offset: 2px;
  }
`

