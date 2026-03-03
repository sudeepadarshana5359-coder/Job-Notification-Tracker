const SAVED_JOBS_KEY = 'job-notification-tracker-saved-jobs'

export function getSavedJobIds(): string[] {
  try {
    const saved = localStorage.getItem(SAVED_JOBS_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function saveJobId(jobId: string): void {
  const saved = getSavedJobIds()
  if (!saved.includes(jobId)) {
    saved.push(jobId)
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(saved))
  }
}

export function removeJobId(jobId: string): void {
  const saved = getSavedJobIds()
  const filtered = saved.filter(id => id !== jobId)
  localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(filtered))
}

export function isJobSaved(jobId: string): boolean {
  return getSavedJobIds().includes(jobId)
}
