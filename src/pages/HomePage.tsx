import { useNavigate } from 'react-router-dom'
import { colors, spacing, typography } from '../design-system/tokens'
import { AppLayout } from '../components/layout/AppLayout'
import { StatusBadge } from '../components/status/StatusBadge'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <AppLayout
      appName="Job Notification Tracker"
      progressLabel="Premium"
      status={<StatusBadge tone="neutral">Ready</StatusBadge>}
    >
      <div className="landing-container">
        <div className="landing-content">
          <h1 className="landing-headline">Stop Missing The Right Jobs.</h1>
          <p className="landing-subtext">
            Precision-matched job discovery delivered daily at 9AM.
          </p>
          <button
            className="landing-cta"
            onClick={() => navigate('/settings')}
          >
            Start Tracking
          </button>
        </div>
      </div>
    </AppLayout>
  )
}

export const landingPageStyles = `
  .landing-container {
    min-height: calc(100vh - 200px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${spacing[40]}px;
  }

  .landing-content {
    text-align: center;
    max-width: ${typography.maxTextWidth}px;
  }

  .landing-headline {
    font-family: ${typography.fontFamilySerif};
    font-size: 48px;
    line-height: 1.2;
    margin: 0 0 ${spacing[24]}px;
    color: ${colors.text};
  }

  .landing-subtext {
    font-size: 18px;
    line-height: 1.6;
    color: ${colors.textMuted};
    margin: 0 0 ${spacing[40]}px;
  }

  .landing-cta {
    font-family: ${typography.fontFamilySans};
    font-size: 16px;
    font-weight: 500;
    padding: ${spacing[16]}px ${spacing[40]}px;
    background-color: ${colors.accent};
    color: #ffffff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: opacity 180ms ease-in-out;
  }

  .landing-cta:hover {
    opacity: 0.9;
  }

  @media (max-width: 767px) {
    .landing-headline {
      font-size: 36px;
    }
  }
`

