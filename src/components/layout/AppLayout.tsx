import type { ReactNode, ReactElement } from 'react'
import { colors, spacing, typography } from '../../design-system/tokens'

type AppLayoutProps = {
  appName: string
  progressLabel: string
  status: ReactElement
  children: ReactNode
}

export function AppLayout({ appName, progressLabel, status, children }: AppLayoutProps) {
  return (
    <div className="ds-root">
      <header className="ds-top-bar" aria-label="Application top bar">
        <div className="ds-top-bar__left">{appName}</div>
        <div className="ds-top-bar__center">{progressLabel}</div>
        <div className="ds-top-bar__right">{status}</div>
      </header>

      <main className="ds-main" aria-label="Page content">
        {children}
      </main>
    </div>
  )
}

type ContextHeaderProps = {
  title: string
  subtitle: string
}

export function ContextHeader({ title, subtitle }: ContextHeaderProps) {
  return (
    <section className="ds-context-header" aria-labelledby="context-title">
      <h1 id="context-title" className="ds-context-header__title">
        {title}
      </h1>
      <p className="ds-context-header__subtitle">{subtitle}</p>
    </section>
  )
}

type RegionProps = {
  children?: ReactNode
}

export function PrimaryWorkspace({ children }: RegionProps) {
  return (
    <section className="ds-primary" aria-label="Primary workspace">
      {children}
    </section>
  )
}

export function SecondaryPanel({ children }: RegionProps) {
  return (
    <aside className="ds-secondary" aria-label="Secondary panel">
      {children}
    </aside>
  )
}

export function ProofFooter() {
  const items = ['UI Built', 'Logic Working', 'Test Passed', 'Deployed']
  return (
    <footer className="ds-proof-footer" aria-label="Proof checklist">
      <ul className="ds-proof-footer__list">
        {items.map((label) => (
          <li key={label} className="ds-proof-footer__item">
            <span aria-hidden="true">□</span>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </footer>
  )
}

// Base structural styles applied globally via CSS class names.
// Layout-related values come from tokens to avoid ad-hoc spacing.
export const appLayoutStyles = `
  :root {
    color: ${colors.text};
    background-color: ${colors.background};
    font-family: ${typography.fontFamilySans};
    line-height: ${typography.bodyLineHeight};
  }

  body {
    margin: 0;
    background-color: ${colors.background};
  }

  .ds-root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    color: ${colors.text};
    background-color: ${colors.background};
  }

  .ds-top-bar {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: ${spacing[16]}px ${spacing[40]}px;
    border-bottom: 1px solid ${colors.borderSubtle};
    font-size: 14px;
  }

  .ds-top-bar__left {
    justify-self: start;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .ds-top-bar__center {
    justify-self: center;
    font-variant-numeric: tabular-nums;
  }

  .ds-top-bar__right {
    justify-self: end;
  }

  .ds-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: ${spacing[40]}px ${spacing[40]}px ${spacing[24]}px;
    max-width: 1200px;
    margin: 0 auto;
    box-sizing: border-box;
  }

  .ds-context-header {
    margin-bottom: ${spacing[40]}px;
    max-width: ${typography.maxTextWidth}px;
  }

  .ds-context-header__title {
    font-family: ${typography.fontFamilySerif};
    font-size: 32px;
    line-height: 1.4;
    margin: 0 0 ${spacing[8]}px;
  }

  .ds-context-header__subtitle {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${typography.bodySize}px;
    line-height: ${typography.bodyLineHeight};
  }

  @media (min-width: 960px) {
    .ds-main {
      display: grid;
      grid-template-columns: 7fr 3fr;
      column-gap: ${spacing[40]}px;
      align-items: flex-start;
    }

    .ds-context-header {
      grid-column: 1 / -1;
    }
  }

  .ds-primary {
    display: flex;
    flex-direction: column;
    gap: ${spacing[24]}px;
  }

  .ds-secondary {
    margin-top: ${spacing[24]}px;
  }

  @media (min-width: 960px) {
    .ds-secondary {
      margin-top: 0;
    }
  }

  .ds-proof-footer {
    border-top: 1px solid ${colors.borderSubtle};
    padding: ${spacing[16]}px ${spacing[40]}px ${spacing[24]}px;
    margin-top: ${spacing[40]}px;
  }

  .ds-proof-footer__list {
    display: flex;
    gap: ${spacing[24]}px;
    padding: 0;
    margin: 0;
    list-style: none;
    font-size: 14px;
  }

  .ds-proof-footer__item {
    display: inline-flex;
    align-items: center;
    gap: ${spacing[8]}px;
    white-space: nowrap;
  }
`

