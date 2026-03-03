import { useState, useMemo, useCallback, useEffect } from 'react'
import { RouteShell } from '../routes/RouteShell'
import { colors, spacing, typography } from '../design-system/tokens'
import { jobs, getUniqueLocations, type Job } from '../data/jobs'
import { JobCard } from '../components/jobs/JobCard'
import { JobModal } from '../components/jobs/JobModal'
import { FilterBar, type FilterState } from '../components/jobs/FilterBar'
import { Toast } from '../components/feedback/Toast'
import { getPreferences, hasPreferences, type UserPreferences } from '../utils/preferences'
import { calculateMatchScore, type ScoredJob } from '../utils/matchScoring'
import { getJobStatus, type JobStatus } from '../utils/jobStatus'

export function DashboardPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [preferences, setPreferences] = useState<UserPreferences | null>(null)
  const [showOnlyMatches, setShowOnlyMatches] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    keyword: '',
    location: '',
    mode: '',
    experience: '',
    source: '',
    status: 'All',
    sort: 'latest'
  })
  const [toastMessage, setToastMessage] = useState('')
  const [showToast, setShowToast] = useState(false)

  // Load preferences on mount
  useEffect(() => {
    setPreferences(getPreferences())
  }, [])

  const locations = useMemo(() => getUniqueLocations(), [])
  const hasPrefs = useMemo(() => hasPreferences(), [])

  // Calculate scored jobs
  const scoredJobs = useMemo((): ScoredJob[] => {
    return jobs.map(job => ({
      ...job,
      matchScore: preferences ? calculateMatchScore(job, preferences) : 0
    }))
  }, [preferences])

  const filteredJobs = useMemo(() => {
    let result = scoredJobs.filter(job => {
      // Apply manual filters with AND logic
      if (filters.keyword) {
        const searchTerm = filters.keyword.toLowerCase()
        const matchesTitle = job.title.toLowerCase().includes(searchTerm)
        const matchesCompany = job.company.toLowerCase().includes(searchTerm)
        if (!matchesTitle && !matchesCompany) return false
      }
      if (filters.location && job.location !== filters.location) return false
      if (filters.mode && job.mode !== filters.mode) return false
      if (filters.experience && job.experience !== filters.experience) return false
      if (filters.source && job.source !== filters.source) return false
      
      // Apply status filter
      if (filters.status !== 'All') {
        const jobStatus = getJobStatus(job.id)
        if (jobStatus !== filters.status) return false
      }
      
      // Apply threshold filter if enabled
      if (showOnlyMatches && preferences) {
        if (job.matchScore < preferences.minMatchScore) return false
      }
      
      return true
    })

    // Sort
    switch (filters.sort) {
      case 'latest':
        result = result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo)
        break
      case 'matchScore':
        result = result.sort((a, b) => b.matchScore - a.matchScore)
        break
      case 'company':
        result = result.sort((a, b) => a.company.localeCompare(b.company))
        break
      case 'salary':
        // Simple sort by extracting first number from salary range
        result = result.sort((a, b) => {
          const getMinSalary = (s: string) => {
            const match = s.match(/(\d+)/)
            return match ? parseInt(match[1]) : 0
          }
          return getMinSalary(b.salaryRange) - getMinSalary(a.salaryRange)
        })
        break
    }

    return result
  }, [scoredJobs, filters, showOnlyMatches, preferences])

  const handleView = useCallback((job: Job) => {
    setSelectedJob(job)
    setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setSelectedJob(null)
  }, [])

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters)
  }, [])

  const handleToggleMatches = useCallback(() => {
    setShowOnlyMatches(prev => !prev)
  }, [])

  const handleStatusChange = useCallback((jobId: string, status: JobStatus) => {
    setToastMessage(`Status updated: ${status}`)
    setShowToast(true)
  }, [])

  const handleCloseToast = useCallback(() => {
    setShowToast(false)
  }, [])

  const isEmpty = filteredJobs.length === 0
  const noMatchesDueToThreshold = isEmpty && showOnlyMatches && preferences && scoredJobs.some(j => j.matchScore > 0)

  return (
    <RouteShell title="Dashboard" subtitle="Your personalized job matches.">
      {!hasPrefs && (
        <div className="preferences-banner">
          <p>Set your preferences to activate intelligent matching.</p>
          <a href="#/settings" className="preferences-banner-link">Go to Settings</a>
        </div>
      )}

      <FilterBar locations={locations} onFilterChange={handleFilterChange} />
      
      {hasPrefs && (
        <div className="match-toggle">
          <label className="match-toggle-label">
            <input
              type="checkbox"
              checked={showOnlyMatches}
              onChange={handleToggleMatches}
            />
            <span>Show only jobs above my threshold ({preferences?.minMatchScore || 40})</span>
          </label>
        </div>
      )}
      
      {isEmpty ? (
        <div className="dashboard-empty">
          <p className="dashboard-empty-text">
            {noMatchesDueToThreshold 
              ? "No roles match your criteria. Adjust filters or lower threshold."
              : "No jobs match your search."}
          </p>
        </div>
      ) : (
        <div className="jobs-grid">
          {filteredJobs.map(job => (
            <JobCard 
              key={job.id} 
              job={job} 
              onView={handleView}
              showScore={hasPrefs}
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

export const dashboardPageStyles = `
  .preferences-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${spacing[16]}px;
    padding: ${spacing[16]}px ${spacing[24]}px;
    background-color: #fff8e1;
    border: 1px solid #ffe082;
    border-radius: 8px;
    margin-bottom: ${spacing[24]}px;
  }

  .preferences-banner p {
    margin: 0;
    font-size: 14px;
    color: ${colors.text};
  }

  .preferences-banner-link {
    font-size: 14px;
    font-weight: 500;
    color: ${colors.accent};
    text-decoration: none;
    white-space: nowrap;
  }

  .preferences-banner-link:hover {
    text-decoration: underline;
  }

  .match-toggle {
    margin-bottom: ${spacing[24]}px;
    padding: ${spacing[16]}px ${spacing[24]}px;
    background-color: #ffffff;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 8px;
  }

  .match-toggle-label {
    display: flex;
    align-items: center;
    gap: ${spacing[16]}px;
    font-size: 14px;
    color: ${colors.text};
    cursor: pointer;
  }

  .match-toggle-label input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: ${colors.accent};
    cursor: pointer;
  }

  .jobs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: ${spacing[24]}px;
  }

  .dashboard-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${spacing[64]}px ${spacing[40]}px;
    text-align: center;
  }

  .dashboard-empty-text {
    font-size: 16px;
    line-height: 1.6;
    color: ${colors.textMuted};
    margin: 0;
  }

  @media (max-width: 768px) {
    .jobs-grid {
      grid-template-columns: 1fr;
    }

    .preferences-banner {
      flex-direction: column;
      text-align: center;
    }
  }
`

