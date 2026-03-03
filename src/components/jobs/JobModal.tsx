import type { Job } from '../../data/jobs'
import { colors, spacing, typography } from '../../design-system/tokens'
import { useEffect } from 'react'

interface JobModalProps {
  job: Job | null
  isOpen: boolean
  onClose: () => void
}

export function JobModal({ job, isOpen, onClose }: JobModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen || !job) return null

  const handleApply = () => {
    const link = document.createElement('a')
    link.href = job.applyUrl
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="job-modal-overlay" onClick={onClose}>
      <div className="job-modal" onClick={e => e.stopPropagation()}>
        <button className="job-modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        
        <div className="job-modal-content">
          <div className="job-modal-header">
            <h2 className="job-modal-title">{job.title}</h2>
            <span className={`job-modal-source job-modal-source--${job.source.toLowerCase()}`}>
              {job.source}
            </span>
          </div>
          
          <p className="job-modal-company">{job.company}</p>
          
          <div className="job-modal-meta">
            <span>{job.location}</span>
            <span className="job-modal-separator">·</span>
            <span>{job.mode}</span>
            <span className="job-modal-separator">·</span>
            <span>{job.experience}</span>
          </div>
          
          <div className="job-modal-salary">{job.salaryRange}</div>
          
          <div className="job-modal-section">
            <h3 className="job-modal-section-title">Description</h3>
            <p className="job-modal-description">{job.description}</p>
          </div>
          
          <div className="job-modal-section">
            <h3 className="job-modal-section-title">Skills</h3>
            <div className="job-modal-skills">
              {job.skills.map(skill => (
                <span key={skill} className="job-modal-skill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="job-modal-footer">
            <span className="job-modal-posted">
              Posted {job.postedDaysAgo === 0 ? 'today' : `${job.postedDaysAgo} days ago`}
            </span>
            <button className="job-modal-apply" onClick={handleApply}>
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export const jobModalStyles = `
  .job-modal-overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(17, 17, 17, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${spacing[24]}px;
    z-index: 1000;
  }

  .job-modal {
    background-color: #ffffff;
    border-radius: 12px;
    width: 100%;
    max-width: 600px;
    max-height: 90vh;
    overflow: hidden;
    position: relative;
  }

  .job-modal-close {
    position: absolute;
    top: ${spacing[16]}px;
    right: ${spacing[16]}px;
    width: 32px;
    height: 32px;
    border: none;
    background-color: ${colors.background};
    border-radius: 50%;
    font-size: 20px;
    line-height: 1;
    color: ${colors.text};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 180ms ease-in-out;
    z-index: 1;
  }

  .job-modal-close:hover {
    background-color: ${colors.borderSubtle};
  }

  .job-modal-content {
    padding: ${spacing[40]}px;
    overflow-y: auto;
    max-height: 90vh;
  }

  .job-modal-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: ${spacing[16]}px;
    margin-bottom: ${spacing[8]}px;
    padding-right: ${spacing[40]}px;
  }

  .job-modal-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 24px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0;
    line-height: 1.3;
  }

  .job-modal-source {
    font-size: 11px;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .job-modal-source--linkedin {
    background-color: #e8f4f8;
    color: #0077b5;
  }

  .job-modal-source--naukri {
    background-color: #fff3e0;
    color: #e65100;
  }

  .job-modal-source--indeed {
    background-color: #e8f5e9;
    color: #2e7d32;
  }

  .job-modal-company {
    font-size: 16px;
    font-weight: 500;
    color: ${colors.text};
    margin: 0 0 ${spacing[8]}px;
  }

  .job-modal-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: ${spacing[8]}px;
    font-size: 14px;
    color: ${colors.textMuted};
    margin-bottom: ${spacing[16]}px;
  }

  .job-modal-separator {
    opacity: 0.5;
  }

  .job-modal-salary {
    font-size: 15px;
    font-weight: 500;
    color: ${colors.accent};
    margin-bottom: ${spacing[24]}px;
  }

  .job-modal-section {
    margin-bottom: ${spacing[24]}px;
  }

  .job-modal-section-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 16px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0 0 ${spacing[16]}px;
  }

  .job-modal-description {
    font-size: 15px;
    line-height: 1.7;
    color: ${colors.text};
    margin: 0;
  }

  .job-modal-skills {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing[8]}px;
  }

  .job-modal-skill {
    font-size: 13px;
    padding: 6px 12px;
    background-color: ${colors.background};
    border-radius: 4px;
    color: ${colors.text};
  }

  .job-modal-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: ${spacing[24]}px;
    border-top: 1px solid ${colors.borderSubtle};
    margin-top: ${spacing[8]}px;
  }

  .job-modal-posted {
    font-size: 14px;
    color: ${colors.textMuted};
  }

  .job-modal-apply {
    font-family: ${typography.fontFamilySans};
    font-size: 15px;
    font-weight: 500;
    padding: 12px 28px;
    background-color: ${colors.accent};
    color: #ffffff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: opacity 180ms ease-in-out;
  }

  .job-modal-apply:hover {
    opacity: 0.9;
  }

  @media (max-width: 600px) {
    .job-modal-overlay {
      padding: ${spacing[16]}px;
    }

    .job-modal-content {
      padding: ${spacing[24]}px ${spacing[16]}px;
    }

    .job-modal-title {
      font-size: 20px;
    }
  }
`
