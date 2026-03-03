export interface TestItem {
  id: string
  label: string
  tooltip: string
}

export const TEST_ITEMS: TestItem[] = [
  {
    id: 'preferences-persist',
    label: 'Preferences persist after refresh',
    tooltip: 'Set preferences in Settings, refresh page, verify they remain'
  },
  {
    id: 'match-score',
    label: 'Match score calculates correctly',
    tooltip: 'Check that job cards show correct match scores based on preferences'
  },
  {
    id: 'show-matches-toggle',
    label: '"Show only matches" toggle works',
    tooltip: 'Enable toggle, verify only jobs above threshold are shown'
  },
  {
    id: 'save-persist',
    label: 'Save job persists after refresh',
    tooltip: 'Save a job, refresh page, verify it appears in Saved page'
  },
  {
    id: 'apply-new-tab',
    label: 'Apply opens in new tab',
    tooltip: 'Click Apply button, verify job opens in new browser tab'
  },
  {
    id: 'status-persist',
    label: 'Status update persists after refresh',
    tooltip: 'Change job status, refresh page, verify status remains'
  },
  {
    id: 'status-filter',
    label: 'Status filter works correctly',
    tooltip: 'Select status filter, verify only matching jobs are shown'
  },
  {
    id: 'digest-generate',
    label: 'Digest generates top 10 by score',
    tooltip: 'Generate digest, verify top 10 highest scoring jobs are included'
  },
  {
    id: 'digest-persist',
    label: 'Digest persists for the day',
    tooltip: 'Generate digest, refresh page, verify same digest is shown'
  },
  {
    id: 'no-console-errors',
    label: 'No console errors on main pages',
    tooltip: 'Open browser console, navigate through all pages, verify no errors'
  }
]

const TEST_STATUS_KEY = 'jobTrackerTestStatus'

export type TestStatus = Record<string, boolean>

export function getTestStatus(): TestStatus {
  try {
    const saved = localStorage.getItem(TEST_STATUS_KEY)
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}

export function setTestItemChecked(itemId: string, checked: boolean): void {
  try {
    const status = getTestStatus()
    status[itemId] = checked
    localStorage.setItem(TEST_STATUS_KEY, JSON.stringify(status))
  } catch {
    // Silently fail
  }
}

export function clearTestStatus(): void {
  try {
    localStorage.removeItem(TEST_STATUS_KEY)
  } catch {
    // Silently fail
  }
}

export function getCheckedCount(): number {
  const status = getTestStatus()
  return Object.values(status).filter(Boolean).length
}

export function getTotalCount(): number {
  return TEST_ITEMS.length
}

export function areAllTestsPassed(): boolean {
  return getCheckedCount() === getTotalCount()
}

export function isTestItemChecked(itemId: string): boolean {
  const status = getTestStatus()
  return status[itemId] || false
}
