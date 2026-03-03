import { useState, useEffect } from 'react'
import { RouteShell } from '../routes/RouteShell'
import { colors, spacing, typography } from '../design-system/tokens'
import { areAllTestsPassed, getCheckedCount, getTotalCount } from '../utils/testChecklist'

export function ShipPage() {
  const [allTestsPassed, setAllTestsPassed] = useState(false)
  const [checkedCount, setCheckedCount] = useState(0)
  const [totalCount, setTotalCount] = useState(10)

  // Check test status on mount
  useEffect(() => {
    setAllTestsPassed(areAllTestsPassed())
    setCheckedCount(getCheckedCount())
    setTotalCount(getTotalCount())
  }, [])

  // If all tests are not passed, show locked message
  if (!allTestsPassed) {
    return (
      <RouteShell title="Ship" subtitle="Ready for deployment.">
        <div className="ship-locked">
          <div className="ship-locked-content">
            <div className="ship-locked-icon">🔒</div>
            <h2 className="ship-locked-title">Shipping Locked</h2>
            <p className="ship-locked-message">
              Complete all tests before shipping.
            </p>
            <div className="ship-locked-progress">
              <span className="ship-locked-count">
                {checkedCount} / {totalCount} tests completed
              </span>
              <div className="ship-locked-bar">
                <div 
                  className="ship-locked-fill"
                  style={{ width: `${(checkedCount / totalCount) * 100}%` }}
                />
              </div>
            </div>
            <a href="#/jt/07-test" className="ship-locked-link">
              Go to Test Checklist
            </a>
          </div>
        </div>
      </RouteShell>
    )
  }

  // All tests passed - show ship ready page
  return (
    <RouteShell title="Ship" subtitle="Ready for deployment.">
      <div className="ship-ready">
        <div className="ship-ready-content">
          <div className="ship-ready-icon">🚀</div>
          <h2 className="ship-ready-title">Ready to Ship!</h2>
          <p className="ship-ready-message">
            All {totalCount} tests have passed. The application is ready for deployment.
          </p>
          
          <div className="ship-ready-checklist">
            <h3 className="ship-ready-checklist-title">Completed Tests:</h3>
            <ul className="ship-ready-list">
              <li className="ship-ready-item">✓ Preferences persist after refresh</li>
              <li className="ship-ready-item">✓ Match score calculates correctly</li>
              <li className="ship-ready-item">✓ "Show only matches" toggle works</li>
              <li className="ship-ready-item">✓ Save job persists after refresh</li>
              <li className="ship-ready-item">✓ Apply opens in new tab</li>
              <li className="ship-ready-item">✓ Status update persists after refresh</li>
              <li className="ship-ready-item">✓ Status filter works correctly</li>
              <li className="ship-ready-item">✓ Digest generates top 10 by score</li>
              <li className="ship-ready-item">✓ Digest persists for the day</li>
              <li className="ship-ready-item">✓ No console errors on main pages</li>
            </ul>
          </div>

          <div className="ship-ready-actions">
            <button 
              className="ship-ready-btn"
              onClick={() => alert('Deployment simulated! 🎉')}
            >
              Deploy Application
            </button>
            <a href="#/jt/07-test" className="ship-ready-back-link">
              Return to Test Checklist
            </a>
          </div>
        </div>
      </div>
    </RouteShell>
  )
}

export const shipPageStyles = `
  .ship-locked {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${spacing[64]}px ${spacing[40]}px;
    text-align: center;
    min-height: 60vh;
  }

  .ship-locked-content {
    max-width: 400px;
  }

  .ship-locked-icon {
    font-size: 64px;
    margin-bottom: ${spacing[24]}px;
  }

  .ship-locked-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 28px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0 0 ${spacing[16]}px;
  }

  .ship-locked-message {
    font-size: 16px;
    color: ${colors.textMuted};
    margin: 0 0 ${spacing[24]}px;
  }

  .ship-locked-progress {
    margin-bottom: ${spacing[24]}px;
  }

  .ship-locked-count {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: ${colors.text};
    margin-bottom: ${spacing[8]}px;
  }

  .ship-locked-bar {
    height: 8px;
    background-color: ${colors.borderSubtle};
    border-radius: 4px;
    overflow: hidden;
  }

  .ship-locked-fill {
    height: 100%;
    background-color: ${colors.accent};
    border-radius: 4px;
    transition: width 300ms ease-in-out;
  }

  .ship-locked-link {
    display: inline-block;
    font-size: 15px;
    font-weight: 500;
    padding: 12px 24px;
    background-color: ${colors.accent};
    color: #ffffff;
    text-decoration: none;
    border-radius: 8px;
    transition: opacity 180ms ease-in-out;
  }

  .ship-locked-link:hover {
    opacity: 0.9;
  }

  .ship-ready {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${spacing[64]}px ${spacing[40]}px;
    text-align: center;
  }

  .ship-ready-content {
    max-width: 560px;
  }

  .ship-ready-icon {
    font-size: 64px;
    margin-bottom: ${spacing[24]}px;
  }

  .ship-ready-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 32px;
    font-weight: 600;
    color: #2e7d32;
    margin: 0 0 ${spacing[16]}px;
  }

  .ship-ready-message {
    font-size: 16px;
    color: ${colors.textMuted};
    margin: 0 0 ${spacing[40]}px;
  }

  .ship-ready-checklist {
    background-color: #ffffff;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 12px;
    padding: ${spacing[24]}px;
    margin-bottom: ${spacing[40]}px;
    text-align: left;
  }

  .ship-ready-checklist-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 18px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0 0 ${spacing[16]}px;
    text-align: center;
  }

  .ship-ready-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: ${spacing[8]}px;
  }

  .ship-ready-item {
    font-size: 14px;
    color: ${colors.text};
    padding: ${spacing[8]}px;
    background-color: ${colors.background};
    border-radius: 6px;
  }

  .ship-ready-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${spacing[16]}px;
  }

  .ship-ready-btn {
    font-family: ${typography.fontFamilySans};
    font-size: 16px;
    font-weight: 600;
    padding: 16px 40px;
    background-color: #2e7d32;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: opacity 180ms ease-in-out;
  }

  .ship-ready-btn:hover {
    opacity: 0.9;
  }

  .ship-ready-back-link {
    font-size: 14px;
    color: ${colors.textMuted};
    text-decoration: none;
    transition: color 180ms ease-in-out;
  }

  .ship-ready-back-link:hover {
    color: ${colors.text};
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    .ship-ready-list {
      grid-template-columns: 1fr;
    }
  }
`
