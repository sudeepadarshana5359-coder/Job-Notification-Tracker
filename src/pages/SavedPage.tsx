import { useState, useMemo, useCallback, useEffect } from 'react'
import { RouteShell } from '../routes/RouteShell'
import { colors, spacing, typography } from '../design-system/tokens'
import { jobs, type Job } from '../data/jobs'
import { JobCard } from '../components/jobs/JobCard'
import { JobModal } from '../components/jobs/JobModal'
import { Toast } from '../components/feedback/Toast'
import { getSavedJobIds } from '../utils/storage'
import type { JobStatus } from '../utils/jobStatus'

export function SavedPage() {
  const [savedJobIds, setSavedJobIds] = useState<string[]>([])
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [showToast, setShowToast] = useState(false)

  // Load saved jobs on mount and when storage changes
  useEffect(() => {
    setSavedJobIds(getSavedJobIds())
  }, [])

  const savedJobs = useMemo(() => {
    return jobs.filter(job => savedJobIds.includes(job.id))
  }, [savedJobIds])

  const handleView = useCallback((job: Job) => {
    setSelectedJob(job)
    setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setSelectedJob(null)
  }, [])

  const handleSaveChange = useCallback(() => {
    // Refresh saved jobs list when a job is unsaved
    setSavedJobIds(getSavedJobIds())
  }, [])

  const handleStatusChange = useCallback((_jobId: string, status: JobStatus) => {
    setToastMessage(`Status updated: ${status}`)
    setShowToast(true)
  }, [])

  const handleCloseToast = useCallback(() => {
    setShowToast(false)
  }, [])

  const isEmpty = savedJobs.length === 0

  return (
    <RouteShell title="Saved" subtitle="Jobs you have bookmarked for later.">
      {isEmpty ? (
        <div className="saved-empty-state">
          <div className="saved-empty-content">
            <p className="saved-empty-lead">Your saved jobs will appear here.</p>
            <p className="saved-empty-hint">
              When you find opportunities worth revisiting, save them for quick access.
            </p>
          </div>
        </div>
      ) : (
        <div className="saved-jobs-grid">
          {savedJobs.map(job => (
            <JobCard 
              key={job.id} 
              job={job} 
              onView={handleView}
              onSaveChange={handleSaveChange}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      <JobModal 
        job={selectedJob} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />

      <Toast 
        message={toastMessage}
        isVisible={showToast}
        onClose={handleCloseToast}
      />
    </RouteShell>
  )
}

export const savedPageStyles = `
  .saved-empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${spacing[64]}px ${spacing[40]}px;
    text-align: center;
  }

  .saved-empty-content {
    max-width: 400px;
  }

  .saved-empty-lead {
    font-family: ${typography.fontFamilySerif};
    font-size: 20px;
    color: ${colors.text};
    margin: 0 0 ${spacing[16]}px;
  }

  .saved-empty-hint {
    font-size: 15px;
    line-height: 1.6;
    color: ${colors.textMuted};
    margin: 0;
  }

  .saved-jobs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: ${spacing[24]}px;
  }

  @media (max-width: 768px) {
    .saved-jobs-grid {
      grid-template-columns: 1fr;
    }
  }
`

