import type { InputHTMLAttributes } from 'react'
import { colors, motion, spacing, radii, typography } from '../../design-system/tokens'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  description?: string
  error?: string
}

export function Input({ label, description, error, id, ...rest }: InputProps) {
  const inputId = id ?? rest.name ?? label.toLowerCase().replace(/\s+/g, '-')
  const descriptionId = description ? `${inputId}-description` : undefined
  const errorId = error ? `${inputId}-error` : undefined

  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="ds-field">
      <label htmlFor={inputId} className="ds-field__label">
        {label}
      </label>
      {description ? (
        <p id={descriptionId} className="ds-field__description">
          {description}
        </p>
      ) : null}
      <input
        id={inputId}
        className={`ds-input ${error ? 'ds-input--error' : ''}`}
        aria-describedby={describedBy}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error ? (
        <p id={errorId} className="ds-field__error">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export const inputStyles = `
  .ds-field {
    display: flex;
    flex-direction: column;
    gap: ${spacing[8]}px;
  }

  .ds-field__label {
    font-size: 14px;
    font-weight: 500;
    color: ${colors.text};
  }

  .ds-field__description {
    margin: 0;
    font-size: 14px;
    color: ${colors.textMuted};
    max-width: ${typography.maxTextWidth}px;
  }

  .ds-field__error {
    margin: 0;
    font-size: 14px;
    color: #8B1F1F;
  }

  .ds-input {
    border-radius: ${radii.md}px;
    border: 1px solid ${colors.borderSubtle};
    padding: ${spacing[8]}px ${spacing[16]}px;
    font-size: ${typography.bodySize}px;
    font-family: ${typography.fontFamilySans};
    line-height: ${typography.bodyLineHeight};
    color: ${colors.text};
    background-color: #ffffff;
    transition:
      border-color ${motion.durationFast} ${motion.easingStandard},
      box-shadow ${motion.durationFast} ${motion.easingStandard},
      background-color ${motion.durationFast} ${motion.easingStandard};
  }

  .ds-input::placeholder {
    color: ${colors.textMuted};
  }

  .ds-input:focus-visible {
    outline: none;
    border-color: ${colors.accent};
    box-shadow: 0 0 0 1px ${colors.accent};
    background-color: #ffffff;
  }

  .ds-input--error {
    border-color: #8B1F1F;
  }
`

