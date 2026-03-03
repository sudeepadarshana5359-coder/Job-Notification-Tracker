export type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected'

export interface StatusUpdate {
  jobId: string
  jobTitle: string
  company: string
  status: JobStatus
  timestamp: string
}

const STATUS_KEY = 'jobTrackerStatus'
const STATUS_HISTORY_KEY = 'jobTrackerStatusHistory'

export function getJobStatus(jobId: string): JobStatus {
  try {
    const statuses = JSON.parse(localStorage.getItem(STATUS_KEY) || '{}')
    return statuses[jobId] || 'Not Applied'
  } catch {
    return 'Not Applied'
  }
}

export function setJobStatus(jobId: string, status: JobStatus): void {
  try {
    const statuses = JSON.parse(localStorage.getItem(STATUS_KEY) || '{}')
    statuses[jobId] = status
    localStorage.setItem(STATUS_KEY, JSON.stringify(statuses))
  } catch {
    // Silently fail if localStorage is not available
  }
}

export function getAllStatuses(): Record<string, JobStatus> {
  try {
    return JSON.parse(localStorage.getItem(STATUS_KEY) || '{}')
  } catch {
    return {}
  }
}

export function recordStatusUpdate(
  jobId: string,
  jobTitle: string,
  company: string,
  status: JobStatus
): void {
  try {
    const history: StatusUpdate[] = JSON.parse(
      localStorage.getItem(STATUS_HISTORY_KEY) || '[]'
    )
    
    // Add new update at the beginning
    history.unshift({
      jobId,
      jobTitle,
      company,
      status,
      timestamp: new Date().toISOString()
    })
    
    // Keep only last 20 updates
    const trimmedHistory = history.slice(0, 20)
    
    localStorage.setItem(STATUS_HISTORY_KEY, JSON.stringify(trimmedHistory))
  } catch {
    // Silently fail
  }
}

export function getStatusHistory(): StatusUpdate[] {
  try {
    return JSON.parse(localStorage.getItem(STATUS_HISTORY_KEY) || '[]')
  } catch {
    return []
  }
}

export function getStatusColor(status: JobStatus): {
  bg: string
  text: string
  border: string
} {
  switch (status) {
    case 'Applied':
      return {
        bg: '#e3f2fd',
        text: '#1565c0',
        border: '#90caf9'
      }
    case 'Rejected':
      return {
        bg: '#ffebee',
        text: '#c62828',
        border: '#ef9a9a'
      }
    case 'Selected':
      return {
        bg: '#e8f5e9',
        text: '#2e7d32',
        border: '#a5d6a7'
      }
    case 'Not Applied':
    default:
      return {
        bg: '#f5f5f5',
        text: '#616161',
        border: '#e0e0e0'
      }
  }
}

export const STATUS_OPTIONS: JobStatus[] = [
  'Not Applied',
  'Applied',
  'Rejected',
  'Selected'
]
