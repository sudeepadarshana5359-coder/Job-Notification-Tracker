import type { Job } from '../../data/jobs'
import { colors, spacing, typography } from '../../design-system/tokens'
import { saveJobId, removeJobId, isJobSaved } from '../../utils/storage'
import { scoreToBadgeClass, getScoreColor } from '../../utils/matchScoring'
import {
  getJobStatus,
  setJobStatus,
  recordStatusUpdate,
  getStatusColor,
  STATUS_OPTIONS,
  type JobStatus
} from '../../utils/jobStatus'
import { useState, useCallback } from 'react'

function getScoreLabel(score: number): string {
  return getScoreColor(score).label
}

interface JobCardProps {
  job: Job & { matchScore?: number }
  onView: (job: Job) => void
  onSaveChange?: () => void
  showScore?: boolean
  onStatusChange?: (jobId: string, status: JobStatus) => void
}

export function JobCard({ job, onView, onSaveChange, showScore = false, onStatusChange }: JobCardProps) {
  const [saved, setSaved] = useState(() => isJobSaved(job.id))
  const [status, setStatus] = useState<JobStatus>(() => getJobStatus(job.id))

  const scoreClass = job.matchScore !== undefined ? scoreToBadgeClass(job.matchScore) : ''
  const scoreLabelText = job.matchScore !== undefined ? getScoreLabel(job.matchScore) : ''
  const statusColors = getStatusColor(status)

  const handleSave = useCallback(() => {
    if (saved) {
      removeJobId(job.id)
    } else {
      saveJobId(job.id)
    }
    setSaved(!saved)
    onSaveChange?.()
  }, [saved, job.id, onSaveChange])

  const handleApply = useCallback(() => {
    const link = document.createElement('a')
    link.href = job.applyUrl
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }, [job.applyUrl])

  const handleStatusChange = useCallback((newStatus: JobStatus) => {
    setJobStatus(job.id, newStatus)
    recordStatusUpdate(job.id, job.title, job.company, newStatus)
    setStatus(newStatus)
    onStatusChange?.(job.id, newStatus)
  }, [job.id, job.title, job.company, onStatusChange])

  const postedText = job.postedDaysAgo === 0 
    ? 'Today' 
    : job.postedDaysAgo === 1 
    ? '1 day ago' 
    : `${job.postedDaysAgo} days ago`

  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3 className="job-card-title">{job.title}</h3>
        <div className="job-card-badges">
          {showScore && job.matchScore !== undefined && (
            <span className={`job-card-score ${scoreClass}`}>
              {job.matchScore} {scoreLabelText}
            </span>
          )}
          <span className={`job-card-source job-card-source--${job.source.toLowerCase()}`}>
            {job.source}
          </span>
        </div>
      </div>
      
      <p className="job-card-company">{job.company}</p>
      
      <div className="job-card-meta">
        <span className="job-card-location">{job.location}</span>
        <span className="job-card-separator">·</span>
        <span className="job-card-mode">{job.mode}</span>
      </div>
      
      <div className="job-card-details">
        <span className="job-card-experience">{job.experience}</span>
        <span className="job-card-salary">{job.salaryRange}</span>
      </div>
      
      <p className="job-card-posted">{postedText}</p>
      
      <div className="job-card-actions">
        <button 
          className="job-card-btn job-card-btn--primary"
          onClick={() => onView(job)}
        >
          View
        </button>
        <button 
          className={`job-card-btn job-card-btn--secondary ${saved ? 'job-card-btn--saved' : ''}`}
          onClick={handleSave}
        >
          {saved ? 'Saved' : 'Save'}
        </button>
        <button 
          className="job-card-btn job-card-btn--accent"
          onClick={handleApply}
        >
          Apply
        </button>
      </div>

      <div className="job-card-status">
        <span className="job-card-status-label">Status:</span>
        <div className="job-card-status-buttons">
          {STATUS_OPTIONS.map(option => (
            <button
              key={option}
              className={`job-card-status-btn ${status === option ? 'job-card-status-btn--active' : ''}`}
              onClick={() => handleStatusChange(option)}
              style={status === option ? {
                backgroundColor: statusColors.bg,
                color: statusColors.text,
                borderColor: statusColors.border
              } : undefined}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export const jobCardStyles = `
  .job-card {
    background-color: #ffffff;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 8px;
    padding: ${spacing[24]}px;
    transition: border-color 180ms ease-in-out;
  }

  .job-card:hover {
    border-color: ${colors.borderStrong};
  }

  .job-card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: ${spacing[16]}px;
    margin-bottom: ${spacing[8]}px;
  }

  .job-card-badges {
    display: flex;
    align-items: center;
    gap: ${spacing[8]}px;
    flex-shrink: 0;
  }

  .job-card-score {
    font-size: 12px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 4px;
    white-space: nowrap;
  }

  .job-card-score.job-score--excellent {
    background-color: #e8f5e9;
    color: #2e7d32;
  }

  .job-card-score.job-score--good {
    background-color: #fff3e0;
    color: #e65100;
  }

  .job-card-score.job-score--fair {
    background-color: #f5f5f5;
    color: #616161;
  }

  .job-card-score.job-score--low {
    background-color: #fafafa;
    color: #9e9e9e;
  }

  .job-card-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 18px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0;
    line-height: 1.4;
  }

  .job-card-source {
    font-size: 11px;
    font-weight: 500;
    padding: 4px 8px;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    white-space: nowrap;
  }

  .job-card-source--linkedin {
    background-color: #e8f4f8;
    color: #0077b5;
  }

  .job-card-source--naukri {
    background-color: #fff3e0;
    color: #e65100;
  }

  .job-card-source--indeed {
    background-color: #e8f5e9;
    color: #2e7d32;
  }

  .job-card-company {
    font-size: 15px;
    font-weight: 500;
    color: ${colors.text};
    margin: 0 0 ${spacing[8]}px;
  }

  .job-card-meta {
    display: flex;
    align-items: center;
    gap: ${spacing[8]}px;
    font-size: 14px;
    color: ${colors.textMuted};
    margin-bottom: ${spacing[16]}px;
  }

  .job-card-separator {
    opacity: 0.5;
  }

  .job-card-details {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing[8]}px;
    margin-bottom: ${spacing[16]}px;
  }

  .job-card-experience,
  .job-card-salary {
    font-size: 13px;
    padding: 4px 10px;
    background-color: ${colors.background};
    border-radius: 4px;
    color: ${colors.text};
  }

  .job-card-posted {
    font-size: 13px;
    color: ${colors.textMuted};
    margin: 0 0 ${spacing[16]}px;
  }

  .job-card-actions {
    display: flex;
    gap: ${spacing[8]}px;
  }

  .job-card-btn {
    font-family: ${typography.fontFamilySans};
    font-size: 14px;
    font-weight: 500;
    padding: 8px 16px;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 6px;
    background-color: #ffffff;
    color: ${colors.text};
    cursor: pointer;
    transition: all 180ms ease-in-out;
  }

  .job-card-btn:hover {
    border-color: ${colors.borderStrong};
  }

  .job-card-btn--primary {
    background-color: ${colors.background};
  }

  .job-card-btn--secondary {
    background-color: #ffffff;
  }

  .job-card-btn--saved {
    background-color: ${colors.accent};
    border-color: ${colors.accent};
    color: #ffffff;
  }

  .job-card-btn--accent {
    background-color: ${colors.accent};
    border-color: ${colors.accent};
    color: #ffffff;
    margin-left: auto;
  }

  .job-card-btn--accent:hover {
    opacity: 0.9;
  }

  .job-card-status {
    margin-top: ${spacing[16]}px;
    padding-top: ${spacing[16]}px;
    border-top: 1px solid ${colors.borderSubtle};
  }

  .job-card-status-label {
    font-size: 12px;
    font-weight: 500;
    color: ${colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: ${spacing[8]}px;
    display: block;
  }

  .job-card-status-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing[8]}px;
  }

  .job-card-status-btn {
    font-family: ${typography.fontFamilySans};
    font-size: 12px;
    font-weight: 500;
    padding: 6px 12px;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 4px;
    background-color: #ffffff;
    color: ${colors.textMuted};
    cursor: pointer;
    transition: all 180ms ease-in-out;
  }

  .job-card-status-btn:hover {
    border-color: ${colors.borderStrong};
    color: ${colors.text};
  }

  .job-card-status-btn--active {
    font-weight: 600;
  }
`
