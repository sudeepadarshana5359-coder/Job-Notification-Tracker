import { useState, useCallback } from 'react'
import { colors, spacing, typography } from '../../design-system/tokens'
import type { JobMode, JobExperience, JobSource } from '../../data/jobs'
import type { JobStatus } from '../../utils/jobStatus'
import { STATUS_OPTIONS } from '../../utils/jobStatus'

export interface FilterState {
  keyword: string
  location: string
  mode: JobMode | ''
  experience: JobExperience | ''
  source: JobSource | ''
  status: JobStatus | 'All'
  sort: 'latest' | 'salary' | 'company' | 'matchScore'
}

interface FilterBarProps {
  locations: string[]
  onFilterChange: (filters: FilterState) => void
}

const modes: JobMode[] = ['Remote', 'Hybrid', 'Onsite']
const experiences: JobExperience[] = ['Fresher', '0-1', '1-3', '3-5']
const sources: JobSource[] = ['LinkedIn', 'Naukri', 'Indeed']

export function FilterBar({ locations, onFilterChange }: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({
    keyword: '',
    location: '',
    mode: '',
    experience: '',
    source: '',
    status: 'All',
    sort: 'latest'
  })

  const updateFilter = useCallback(<K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }, [filters, onFilterChange])

  const clearFilters = useCallback(() => {
    const cleared: FilterState = {
      keyword: '',
      location: '',
      mode: '',
      experience: '',
      source: '',
      status: 'All',
      sort: 'latest'
    }
    setFilters(cleared)
    onFilterChange(cleared)
  }, [onFilterChange])

  const hasActiveFilters = filters.keyword || filters.location || filters.mode || 
    filters.experience || filters.source || (filters.status !== 'All')

  return (
    <div className="filter-bar">
      <div className="filter-row">
        <div className="filter-search">
          <input
            type="text"
            className="filter-input"
            placeholder="Search by title or company..."
            value={filters.keyword}
            onChange={e => updateFilter('keyword', e.target.value)}
          />
        </div>
        
        <select
          className="filter-select"
          value={filters.location}
          onChange={e => updateFilter('location', e.target.value)}
        >
          <option value="">All Locations</option>
          {locations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
        
        <select
          className="filter-select"
          value={filters.mode}
          onChange={e => updateFilter('mode', e.target.value as JobMode | '')}
        >
          <option value="">All Modes</option>
          {modes.map(mode => (
            <option key={mode} value={mode}>{mode}</option>
          ))}
        </select>
      </div>
      
      <div className="filter-row">
        <select
          className="filter-select"
          value={filters.experience}
          onChange={e => updateFilter('experience', e.target.value as JobExperience | '')}
        >
          <option value="">All Experience</option>
          {experiences.map(exp => (
            <option key={exp} value={exp}>{exp} years</option>
          ))}
        </select>
        
        <select
          className="filter-select"
          value={filters.source}
          onChange={e => updateFilter('source', e.target.value as JobSource | '')}
        >
          <option value="">All Sources</option>
          {sources.map(src => (
            <option key={src} value={src}>{src}</option>
          ))}
        </select>
        
        <select
          className="filter-select"
          value={filters.status}
          onChange={e => updateFilter('status', e.target.value as JobStatus | 'All')}
        >
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        
        <select
          className="filter-select filter-select--sort"
          value={filters.sort}
          onChange={e => updateFilter('sort', e.target.value as FilterState['sort'])}
        >
          <option value="latest">Sort: Latest</option>
          <option value="matchScore">Sort: Match Score</option>
          <option value="salary">Sort: Salary</option>
          <option value="company">Sort: Company</option>
        </select>
        
        {hasActiveFilters && (
          <button className="filter-clear" onClick={clearFilters}>
            Clear
          </button>
        )}
      </div>
    </div>
  )
}

export const filterBarStyles = `
  .filter-bar {
    display: flex;
    flex-direction: column;
    gap: ${spacing[16]}px;
    padding: ${spacing[24]}px;
    background-color: #ffffff;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 8px;
    margin-bottom: ${spacing[24]}px;
  }

  .filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing[16]}px;
    align-items: center;
  }

  .filter-search {
    flex: 1;
    min-width: 240px;
  }

  .filter-input,
  .filter-select {
    font-family: ${typography.fontFamilySans};
    font-size: 14px;
    padding: 10px ${spacing[16]}px;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 6px;
    background-color: ${colors.background};
    color: ${colors.text};
    width: 100%;
  }

  .filter-input:focus,
  .filter-select:focus {
    outline: none;
    border-color: ${colors.borderStrong};
  }

  .filter-input::placeholder {
    color: ${colors.textMuted};
  }

  .filter-select {
    min-width: 140px;
    flex: 0 1 auto;
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 32px;
  }

  .filter-select--sort {
    min-width: 150px;
  }

  .filter-clear {
    font-family: ${typography.fontFamilySans};
    font-size: 14px;
    font-weight: 500;
    padding: 10px ${spacing[16]}px;
    background-color: transparent;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 6px;
    color: ${colors.textMuted};
    cursor: pointer;
    transition: all 180ms ease-in-out;
  }

  .filter-clear:hover {
    border-color: ${colors.accent};
    color: ${colors.accent};
  }

  @media (max-width: 768px) {
    .filter-row {
      flex-direction: column;
      align-items: stretch;
    }

    .filter-search {
      min-width: auto;
    }

    .filter-select {
      width: 100%;
    }
  }
`
