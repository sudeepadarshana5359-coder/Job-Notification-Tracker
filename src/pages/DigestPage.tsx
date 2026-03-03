import { useState, useEffect, useCallback } from 'react'
import { RouteShell } from '../routes/RouteShell'
import { colors, spacing, typography } from '../design-system/tokens'
import { jobs } from '../data/jobs'
import { getPreferences, hasPreferences } from '../utils/preferences'
import type { UserPreferences } from '../utils/preferences'
import {
  getTodayDigest,
  hasTodayDigest,
  generateDigest,
  saveDigest,
  copyDigestToClipboard,
  createMailtoLink,
  type DailyDigest
} from '../utils/digest'
import { getStatusHistory, getStatusColor, type StatusUpdate } from '../utils/jobStatus'

export function DigestPage() {
  const [digest, setDigest] = useState<DailyDigest | null>(null)
  const [preferences, setPreferences] = useState<UserPreferences | null>(null)
  const [hasPrefs, setHasPrefs] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [statusHistory, setStatusHistory] = useState<StatusUpdate[]>([])

  // Load preferences, digest, and status history on mount
  useEffect(() => {
    const prefs = getPreferences()
    setPreferences(prefs)
    setHasPrefs(hasPreferences())
    
    const existingDigest = getTodayDigest()
    if (existingDigest) {
      setDigest(existingDigest)
    }
    
    setStatusHistory(getStatusHistory())
  }, [])

  const formatStatusDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleGenerate = useCallback(async () => {
    if (!preferences) return
    
    setIsGenerating(true)
    
    // Small delay for UX feedback
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newDigest = generateDigest(jobs, preferences)
    saveDigest(newDigest)
    setDigest(newDigest)
    setIsGenerating(false)
  }, [preferences])

  const handleCopy = useCallback(async () => {
    if (!digest) return
    const success = await copyDigestToClipboard(digest)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [digest])

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getScoreClass = (score: number): string => {
    if (score >= 80) return 'digest-job-score--excellent'
    if (score >= 60) return 'digest-job-score--good'
    if (score >= 40) return 'digest-job-score--fair'
    return 'digest-job-score--low'
  }

  // Edge case: No preferences set
  if (!hasPrefs) {
    return (
      <RouteShell title="Digest" subtitle="Your daily 9AM summary.">
        <div className="digest-blocking">
          <div className="digest-blocking-content">
            <h2 className="digest-blocking-title">Set Preferences to Continue</h2>
            <p className="digest-blocking-text">
              Set your preferences to generate a personalized digest.
            </p>
            <a href="#/settings" className="digest-blocking-link">
              Go to Settings
            </a>
          </div>
        </div>
      </RouteShell>
    )
  }

  // Edge case: No digest yet
  if (!digest) {
    return (
      <RouteShell title="Digest" subtitle="Your daily 9AM summary.">
        <div className="digest-generate">
          <p className="digest-simulated-note">
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
          <button
            className="digest-generate-btn"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? 'Generating...' : "Generate Today's 9AM Digest (Simulated)"}
          </button>
        </div>
      </RouteShell>
    )
  }

  // Edge case: Digest exists but has no jobs
  if (digest.jobs.length === 0) {
    return (
      <RouteShell title="Digest" subtitle="Your daily 9AM summary.">
        <div className="digest-empty">
          <p className="digest-empty-text">No matching roles today. Check again tomorrow.</p>
          <p className="digest-simulated-note">
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
        </div>
      </RouteShell>
    )
  }

  // Render digest
  return (
    <RouteShell title="Digest" subtitle="Your daily 9AM summary.">
      <div className="digest-container">
        <p className="digest-simulated-note">
          Demo Mode: Daily 9AM trigger simulated manually.
        </p>

        <div className="digest-email">
          <header className="digest-header">
            <h1 className="digest-title">Top 10 Jobs For You — 9AM Digest</h1>
            <p className="digest-date">{formatDate(digest.date)}</p>
          </header>

          <div className="digest-jobs">
            {digest.jobs.map((job, index) => (
              <div key={job.id} className="digest-job">
                <div className="digest-job-header">
                  <span className="digest-job-number">{index + 1}</span>
                  <div className="digest-job-info">
                    <h3 className="digest-job-title">{job.title}</h3>
                    <p className="digest-job-company">{job.company}</p>
                  </div>
                  <span className={`digest-job-score ${getScoreClass(job.matchScore)}`}>
                    {job.matchScore}
                  </span>
                </div>
                <div className="digest-job-meta">
                  <span>{job.location}</span>
                  <span className="digest-job-separator">·</span>
                  <span>{job.experience}</span>
                </div>
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="digest-job-apply"
                >
                  Apply
                </a>
              </div>
            ))}
          </div>

          <footer className="digest-footer">
            <p>This digest was generated based on your preferences.</p>
          </footer>
        </div>

        <div className="digest-actions">
          <button
            className="digest-action-btn digest-action-btn--primary"
            onClick={handleCopy}
          >
            {copied ? 'Copied!' : 'Copy Digest to Clipboard'}
          </button>
          <a
            href={createMailtoLink(digest)}
            className="digest-action-btn digest-action-btn--secondary"
          >
            Create Email Draft
          </a>
        </div>

        {statusHistory.length > 0 && (
          <div className="digest-status-section">
            <h2 className="digest-status-title">Recent Status Updates</h2>
            <div className="digest-status-list">
              {statusHistory.slice(0, 10).map((update, index) => {
                const colors = getStatusColor(update.status)
                return (
                  <div key={`${update.jobId}-${index}`} className="digest-status-item">
                    <div className="digest-status-info">
                      <span className="digest-status-job">{update.jobTitle}</span>
                      <span className="digest-status-company">{update.company}</span>
                    </div>
                    <span 
                      className="digest-status-badge"
                      style={{
                        backgroundColor: colors.bg,
                        color: colors.text,
                        borderColor: colors.border
                      }}
                    >
                      {update.status}
                    </span>
                    <span className="digest-status-time">
                      {formatStatusDate(update.timestamp)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </RouteShell>
  )
}

export const digestPageStyles = `
  .digest-blocking {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${spacing[64]}px ${spacing[40]}px;
    text-align: center;
  }

  .digest-blocking-content {
    max-width: 400px;
  }

  .digest-blocking-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 24px;
    color: ${colors.text};
    margin: 0 0 ${spacing[16]}px;
  }

  .digest-blocking-text {
    font-size: 15px;
    line-height: 1.6;
    color: ${colors.textMuted};
    margin: 0 0 ${spacing[24]}px;
  }

  .digest-blocking-link {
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

  .digest-blocking-link:hover {
    opacity: 0.9;
  }

  .digest-generate {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${spacing[64]}px ${spacing[40]}px;
    text-align: center;
    gap: ${spacing[24]}px;
  }

  .digest-simulated-note {
    font-size: 13px;
    color: ${colors.textMuted};
    font-style: italic;
    margin: 0;
  }

  .digest-generate-btn {
    font-family: ${typography.fontFamilySans};
    font-size: 16px;
    font-weight: 500;
    padding: 16px 32px;
    background-color: ${colors.accent};
    color: #ffffff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: opacity 180ms ease-in-out;
  }

  .digest-generate-btn:hover:not(:disabled) {
    opacity: 0.9;
  }

  .digest-generate-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .digest-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${spacing[64]}px ${spacing[40]}px;
    text-align: center;
    gap: ${spacing[24]}px;
  }

  .digest-empty-text {
    font-family: ${typography.fontFamilySerif};
    font-size: 20px;
    color: ${colors.text};
    margin: 0;
  }

  .digest-container {
    max-width: 720px;
    margin: 0 auto;
  }

  .digest-email {
    background-color: #ffffff;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: ${spacing[24]}px;
  }

  .digest-header {
    padding: ${spacing[40]}px;
    background-color: ${colors.background};
    border-bottom: 1px solid ${colors.borderSubtle};
    text-align: center;
  }

  .digest-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 24px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0 0 ${spacing[8]}px;
  }

  .digest-date {
    font-size: 15px;
    color: ${colors.textMuted};
    margin: 0;
  }

  .digest-jobs {
    padding: ${spacing[24]}px ${spacing[40]}px;
  }

  .digest-job {
    padding: ${spacing[24]}px 0;
    border-bottom: 1px solid ${colors.borderSubtle};
  }

  .digest-job:last-child {
    border-bottom: none;
  }

  .digest-job-header {
    display: flex;
    align-items: flex-start;
    gap: ${spacing[16]}px;
    margin-bottom: ${spacing[8]}px;
  }

  .digest-job-number {
    font-family: ${typography.fontFamilySerif};
    font-size: 18px;
    font-weight: 600;
    color: ${colors.accent};
    min-width: 24px;
  }

  .digest-job-info {
    flex: 1;
  }

  .digest-job-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 18px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0 0 4px;
  }

  .digest-job-company {
    font-size: 14px;
    color: ${colors.textMuted};
    margin: 0;
  }

  .digest-job-score {
    font-size: 14px;
    font-weight: 600;
    padding: 6px 12px;
    border-radius: 4px;
    white-space: nowrap;
  }

  .digest-job-score--excellent {
    background-color: #e8f5e9;
    color: #2e7d32;
  }

  .digest-job-score--good {
    background-color: #fff3e0;
    color: #e65100;
  }

  .digest-job-score--fair {
    background-color: #f5f5f5;
    color: #616161;
  }

  .digest-job-score--low {
    background-color: #fafafa;
    color: #9e9e9e;
  }

  .digest-job-meta {
    display: flex;
    align-items: center;
    gap: ${spacing[8]}px;
    font-size: 14px;
    color: ${colors.textMuted};
    margin-bottom: ${spacing[16]}px;
    padding-left: 40px;
  }

  .digest-job-separator {
    opacity: 0.5;
  }

  .digest-job-apply {
    display: inline-block;
    font-size: 14px;
    font-weight: 500;
    padding: 8px 16px;
    background-color: ${colors.accent};
    color: #ffffff;
    text-decoration: none;
    border-radius: 6px;
    margin-left: 40px;
    transition: opacity 180ms ease-in-out;
  }

  .digest-job-apply:hover {
    opacity: 0.9;
  }

  .digest-footer {
    padding: ${spacing[24]}px ${spacing[40]}px;
    background-color: ${colors.background};
    border-top: 1px solid ${colors.borderSubtle};
    text-align: center;
  }

  .digest-footer p {
    font-size: 14px;
    color: ${colors.textMuted};
    margin: 0;
  }

  .digest-actions {
    display: flex;
    gap: ${spacing[16]}px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .digest-action-btn {
    font-family: ${typography.fontFamilySans};
    font-size: 14px;
    font-weight: 500;
    padding: 12px 24px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 180ms ease-in-out;
    text-decoration: none;
    text-align: center;
  }

  .digest-action-btn--primary {
    background-color: ${colors.accent};
    color: #ffffff;
    border: none;
  }

  .digest-action-btn--primary:hover {
    opacity: 0.9;
  }

  .digest-action-btn--secondary {
    background-color: #ffffff;
    color: ${colors.text};
    border: 1px solid ${colors.borderSubtle};
  }

  .digest-action-btn--secondary:hover {
    border-color: ${colors.borderStrong};
  }

  .digest-status-section {
    margin-top: ${spacing[40]}px;
    padding-top: ${spacing[40]}px;
    border-top: 1px solid ${colors.borderSubtle};
  }

  .digest-status-title {
    font-family: ${typography.fontFamilySerif};
    font-size: 20px;
    font-weight: 600;
    color: ${colors.text};
    margin: 0 0 ${spacing[24]}px;
  }

  .digest-status-list {
    display: flex;
    flex-direction: column;
    gap: ${spacing[16]}px;
  }

  .digest-status-item {
    display: flex;
    align-items: center;
    gap: ${spacing[16]}px;
    padding: ${spacing[16]}px;
    background-color: #ffffff;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 8px;
  }

  .digest-status-info {
    flex: 1;
    min-width: 0;
  }

  .digest-status-job {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: ${colors.text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .digest-status-company {
    display: block;
    font-size: 13px;
    color: ${colors.textMuted};
  }

  .digest-status-badge {
    font-size: 12px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 4px;
    border: 1px solid transparent;
    white-space: nowrap;
  }

  .digest-status-time {
    font-size: 12px;
    color: ${colors.textMuted};
    white-space: nowrap;
  }

  @media (max-width: 768px) {
    .digest-status-item {
      flex-wrap: wrap;
    }

    .digest-status-time {
      width: 100%;
      text-align: right;
    }
    .digest-jobs {
      padding: ${spacing[16]}px ${spacing[24]}px;
    }

    .digest-header {
      padding: ${spacing[24]}px;
    }

    .digest-title {
      font-size: 20px;
    }

    .digest-job-meta,
    .digest-job-apply {
      margin-left: 0;
    }
  }
`

