import { useState, useEffect, useCallback } from 'react'
import { RouteShell } from '../routes/RouteShell'
import { colors, spacing, typography } from '../design-system/tokens'
import {
  TEST_ITEMS,
  getTestStatus,
  setTestItemChecked,
  clearTestStatus,
  getCheckedCount,
  getTotalCount,
  areAllTestsPassed,
  isTestItemChecked
} from '../utils/testChecklist'

export function TestChecklistPage() {
  const [checkedCount, setCheckedCount] = useState(0)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({})

  // Load checklist status on mount
  useEffect(() => {
    const status = getTestStatus()
    setCheckedItems(status)
    setCheckedCount(getCheckedCount())
  }, [])

  const handleCheck = useCallback((itemId: string, checked: boolean) => {
    setTestItemChecked(itemId, checked)
    setCheckedItems(prev => ({ ...prev, [itemId]: checked }))
    setCheckedCount(getCheckedCount())
  }, [])

  const handleReset = useCallback(() => {
    clearTestStatus()
    setCheckedItems({})
    setCheckedCount(0)
  }, [])

  const totalCount = getTotalCount()
  const allPassed = areAllTestsPassed()
  const progressPercent = (checkedCount / totalCount) * 100

  return (
    <RouteShell title="Test Checklist" subtitle="Verify all features before shipping.">
      <div className="test-checklist-container">
        {/* Summary Header */}
        <div className="test-summary">
          <div className="test-summary-header">
            <h2 className="test-summary-title">Tests Passed: {checkedCount} / {totalCount}</h2>
            <button className="test-reset-btn" onClick={handleReset}>
              Reset Test Status
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="test-progress-bar">
            <div 
              className="test-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          
          {/* Warning if not all passed */}
          {!allPassed && (
            <p className="test-warning">
              Resolve all issues before shipping.
            </p>
          )}
          
          {/* Success message if all passed */}
          {allPassed && (
            <p className="test-success">
              All tests passed! Ready to ship.
            </p>
          )}
        </div>

        {/* Checklist */}
        <div className="test-checklist">
          {TEST_ITEMS.map((item, index) => {
            const isChecked = checkedItems[item.id] || false
            return (
              <label 
                key={item.id} 
                className={`test-item ${isChecked ? 'test-item--checked' : ''}`}
              >
                <div className="test-item-checkbox-wrapper">
                  <input
                    type="checkbox"
                    className="test-item-checkbox"
                    checked={isChecked}
                    onChange={e => handleCheck(item.id, e.target.checked)}
                  />
                  <span className="test-item-number">{index + 1}</span>
                </div>
                <div className="test-item-content">
                  <span className="test-item-label">{item.label}</span>
                  <span className="test-item-tooltip" title={item.tooltip}>
                    How to test
                  </span>
                </div>
              </label>
            )
          })}
        </div>
      </div>
    </RouteShell>
  )
}

export const testChecklistPageStyles = `
  .test-checklist-container {
    max-width: 720px;
    margin: 0 auto;
  }

  .test-summary {
    background-color: #ffffff;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 12px;
    padding: ${spacing[24]}px;
    margin-bottom: ${spacing[24]}px;
  }

  .test-summary-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: ${spacing[16]}px;
  }

  .test-summary-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 20px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0;
  }

  .test-reset-btn {
    font-family: ${typography.fontFamilySans};
    font-size: 13px;
    font-weight: 500;
    padding: 8px 16px;
    background-color: transparent;
    color: ${colors.textMuted};
    border: 1px solid ${colors.borderSubtle};
    border-radius: 6px;
    cursor: pointer;
    transition: all 180ms ease-in-out;
  }

  .test-reset-btn:hover {
    border-color: ${colors.textMuted};
    color: ${colors.text};
  }

  .test-progress-bar {
    height: 8px;
    background-color: ${colors.background};
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: ${spacing[16]}px;
  }

  .test-progress-fill {
    height: 100%;
    background-color: ${colors.accent};
    border-radius: 4px;
    transition: width 300ms ease-in-out;
  }

  .test-warning {
    font-size: 14px;
    color: ${colors.accent};
    margin: 0;
    padding: ${spacing[8]}px ${spacing[16]}px;
    background-color: #ffebee;
    border-radius: 6px;
  }

  .test-success {
    font-size: 14px;
    color: #2e7d32;
    margin: 0;
    padding: ${spacing[8]}px ${spacing[16]}px;
    background-color: #e8f5e9;
    border-radius: 6px;
  }

  .test-checklist {
    background-color: #ffffff;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 12px;
    overflow: hidden;
  }

  .test-item {
    display: flex;
    align-items: flex-start;
    gap: ${spacing[16]}px;
    padding: ${spacing[16]}px ${spacing[24]}px;
    border-bottom: 1px solid ${colors.borderSubtle};
    cursor: pointer;
    transition: background-color 180ms ease-in-out;
  }

  .test-item:last-child {
    border-bottom: none;
  }

  .test-item:hover {
    background-color: ${colors.background};
  }

  .test-item--checked {
    background-color: #f8f9fa;
  }

  .test-item--checked .test-item-label {
    text-decoration: line-through;
    color: ${colors.textMuted};
  }

  .test-item-checkbox-wrapper {
    display: flex;
    align-items: center;
    gap: ${spacing[16]}px;
    flex-shrink: 0;
  }

  .test-item-checkbox {
    width: 20px;
    height: 20px;
    accent-color: ${colors.accent};
    cursor: pointer;
  }

  .test-item-number {
    font-family: ${typography.fontFamilySerif};
    font-size: 14px;
    font-weight: 600;
    color: ${colors.accent};
    min-width: 24px;
  }

  .test-item-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .test-item-label {
    font-size: 15px;
    color: ${colors.text};
    transition: all 180ms ease-in-out;
  }

  .test-item-tooltip {
    font-size: 12px;
    color: ${colors.textMuted};
    cursor: help;
    text-decoration: underline;
    text-decoration-style: dotted;
    display: inline-block;
  }

  @media (max-width: 768px) {
    .test-summary-header {
      flex-direction: column;
      gap: ${spacing[16]}px;
      align-items: flex-start;
    }

    .test-item {
      padding: ${spacing[16]}px;
    }
  }
`
