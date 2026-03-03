import { useEffect, useState } from 'react'
import { colors, spacing, typography } from '../../design-system/tokens'

interface ToastProps {
  message: string
  isVisible: boolean
  onClose: () => void
  duration?: number
}

export function Toast({ message, isVisible, onClose, duration = 3000 }: ToastProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (isVisible) {
      setShow(true)
      const timer = setTimeout(() => {
        setShow(false)
        setTimeout(onClose, 300) // Wait for fade out animation
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  if (!isVisible && !show) return null

  return (
    <div className={`toast ${show ? 'toast--visible' : 'toast--hidden'}`}>
      <span className="toast-message">{message}</span>
    </div>
  )
}

export const toastStyles = `
  .toast {
    position: fixed;
    bottom: ${spacing[24]}px;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background-color: ${colors.text};
    color: #ffffff;
    padding: ${spacing[16]}px ${spacing[24]}px;
    border-radius: 8px;
    font-family: ${typography.fontFamilySans};
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    opacity: 0;
    transition: all 300ms ease-in-out;
    pointer-events: none;
  }

  .toast--visible {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }

  .toast--hidden {
    transform: translateX(-50%) translateY(20px);
    opacity: 0;
  }

  .toast-message {
    white-space: nowrap;
  }
`
