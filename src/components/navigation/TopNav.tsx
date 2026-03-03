import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { colors, motion, spacing } from '../../design-system/tokens'

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/saved', label: 'Saved' },
  { to: '/digest', label: 'Digest' },
  { to: '/settings', label: 'Settings' },
  { to: '/proof', label: 'Proof' },
]

export function TopNav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="ds-topnav" aria-label="Primary navigation">
      <div className="ds-topnav__inner">
        <div className="ds-topnav__links ds-topnav__links--desktop">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  'ds-topnav__link',
                  isActive ? 'ds-topnav__link--active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')
              }
              end={link.to === '/dashboard'}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="ds-topnav__toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="ds-topnav__toggle-bar" />
          <span className="ds-topnav__toggle-bar" />
        </button>
      </div>

      <div
        className={`ds-topnav__panel ${
          open ? 'ds-topnav__panel--open' : 'ds-topnav__panel--closed'
        }`}
      >
        <div className="ds-topnav__links ds-topnav__links--mobile">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  'ds-topnav__link',
                  'ds-topnav__link--mobile',
                  isActive ? 'ds-topnav__link--active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')
              }
              onClick={() => setOpen(false)}
              end={link.to === '/dashboard'}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export const topNavStyles = `
  .ds-topnav {
    border-bottom: 1px solid ${colors.borderSubtle};
    margin-bottom: ${spacing[24]}px;
  }

  .ds-topnav__inner {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 ${spacing[8]}px;
  }

  .ds-topnav__links {
    display: flex;
    gap: ${spacing[24]}px;
  }

  .ds-topnav__link {
    position: relative;
    padding: ${spacing[16]}px 0;
    font-size: 14px;
    text-decoration: none;
    color: ${colors.text};
  }

  .ds-topnav__link--active {
    color: ${colors.accent};
  }

  .ds-topnav__link--active::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background-color: ${colors.accent};
    transition: background-color ${motion.durationFast} ${motion.easingStandard};
  }

  .ds-topnav__toggle {
    display: none;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 8px;
    padding: ${spacing[8]}px;
    background-color: #ffffff;
    cursor: pointer;
  }

  .ds-topnav__toggle-bar {
    display: block;
    width: 16px;
    height: 1px;
    background-color: ${colors.text};
  }

  .ds-topnav__toggle-bar + .ds-topnav__toggle-bar {
    margin-top: 8px;
  }

  .ds-topnav__panel {
    overflow: hidden;
    transition:
      max-height ${motion.durationBase} ${motion.easingStandard},
      opacity ${motion.durationBase} ${motion.easingStandard};
  }

  .ds-topnav__panel--closed {
    max-height: 0;
    opacity: 0;
  }

  .ds-topnav__panel--open {
    max-height: 200px;
    opacity: 1;
  }

  .ds-topnav__links--mobile {
    flex-direction: column;
    padding: 0 ${spacing[8]}px ${spacing[16]}px;
    gap: ${spacing[8]}px;
  }

  .ds-topnav__link--mobile {
    padding: ${spacing[8]}px 0;
  }

  @media (max-width: 767px) {
    .ds-topnav__links--desktop {
      display: none;
    }

    .ds-topnav__toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
  }

  @media (min-width: 768px) {
    .ds-topnav__panel {
      display: none;
    }
  }
`

