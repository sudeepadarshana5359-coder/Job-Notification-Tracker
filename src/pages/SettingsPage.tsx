import { useState, useEffect, useCallback } from 'react'
import { RouteShell } from '../routes/RouteShell'
import { colors, spacing, typography } from '../design-system/tokens'
import { getUniqueLocations } from '../data/jobs'
import type { JobMode, JobExperience } from '../data/jobs'
import {
  getPreferences,
  savePreferences,
  DEFAULT_PREFERENCES,
  type UserPreferences
} from '../utils/preferences'

const locations = getUniqueLocations()
const modes: JobMode[] = ['Remote', 'Hybrid', 'Onsite']
const experiences: JobExperience[] = ['Fresher', '0-1', '1-3', '3-5']

export function SettingsPage() {
  const [roleKeywords, setRoleKeywords] = useState('')
  const [preferredLocations, setPreferredLocations] = useState<string[]>([])
  const [preferredMode, setPreferredMode] = useState<JobMode[]>([])
  const [experienceLevel, setExperienceLevel] = useState<JobExperience | ''>('')
  const [skills, setSkills] = useState('')
  const [minMatchScore, setMinMatchScore] = useState(40)
  const [saved, setSaved] = useState(false)

  // Load preferences on mount
  useEffect(() => {
    const prefs = getPreferences()
    if (prefs) {
      setRoleKeywords(prefs.roleKeywords.join(', '))
      setPreferredLocations(prefs.preferredLocations)
      setPreferredMode(prefs.preferredMode)
      setExperienceLevel(prefs.experienceLevel)
      setSkills(prefs.skills.join(', '))
      setMinMatchScore(prefs.minMatchScore)
    }
  }, [])

  const handleLocationToggle = useCallback((location: string) => {
    setPreferredLocations(prev =>
      prev.includes(location)
        ? prev.filter(l => l !== location)
        : [...prev, location]
    )
  }, [])

  const handleModeToggle = useCallback((mode: JobMode) => {
    setPreferredMode(prev =>
      prev.includes(mode)
        ? prev.filter(m => m !== mode)
        : [...prev, mode]
    )
  }, [])

  const handleSave = useCallback(() => {
    const preferences: UserPreferences = {
      roleKeywords: roleKeywords.split(',').map(s => s.trim()).filter(Boolean),
      preferredLocations,
      preferredMode,
      experienceLevel,
      skills: skills.split(',').map(s => s.trim()).filter(Boolean),
      minMatchScore
    }
    savePreferences(preferences)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }, [roleKeywords, preferredLocations, preferredMode, experienceLevel, skills, minMatchScore])

  const handleClear = useCallback(() => {
    setRoleKeywords('')
    setPreferredLocations([])
    setPreferredMode([])
    setExperienceLevel('')
    setSkills('')
    setMinMatchScore(40)
    savePreferences(DEFAULT_PREFERENCES)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }, [])

  return (
    <RouteShell title="Settings" subtitle="Configure your job preferences.">
      <div className="settings-form">
        <div className="settings-field">
          <label className="settings-label">Role Keywords (comma-separated)</label>
          <input
            type="text"
            className="settings-input"
            placeholder="e.g. SDE, Developer, Engineer, Analyst"
            value={roleKeywords}
            onChange={e => setRoleKeywords(e.target.value)}
          />
          <span className="settings-hint">
            Matches in title (+25) and description (+15)
          </span>
        </div>

        <div className="settings-field">
          <label className="settings-label">Preferred Locations</label>
          <div className="settings-multi-select">
            {locations.map(location => (
              <label key={location} className="settings-checkbox-label">
                <input
                  type="checkbox"
                  checked={preferredLocations.includes(location)}
                  onChange={() => handleLocationToggle(location)}
                />
                {location}
              </label>
            ))}
          </div>
          <span className="settings-hint">Match gives +15 points</span>
        </div>

        <div className="settings-field">
          <label className="settings-label">Preferred Work Mode</label>
          <div className="settings-options">
            {modes.map(mode => (
              <label key={mode} className="settings-option">
                <input
                  type="checkbox"
                  checked={preferredMode.includes(mode)}
                  onChange={() => handleModeToggle(mode)}
                />
                {mode}
              </label>
            ))}
          </div>
          <span className="settings-hint">Match gives +10 points</span>
        </div>

        <div className="settings-field">
          <label className="settings-label">Experience Level</label>
          <select
            className="settings-select"
            value={experienceLevel}
            onChange={e => setExperienceLevel(e.target.value as JobExperience | '')}
          >
            <option value="">Select experience level</option>
            {experiences.map(exp => (
              <option key={exp} value={exp}>{exp} years</option>
            ))}
          </select>
          <span className="settings-hint">Match gives +10 points</span>
        </div>

        <div className="settings-field">
          <label className="settings-label">Skills (comma-separated)</label>
          <input
            type="text"
            className="settings-input"
            placeholder="e.g. React, Python, Java, SQL"
            value={skills}
            onChange={e => setSkills(e.target.value)}
          />
          <span className="settings-hint">Any skill match gives +15 points</span>
        </div>

        <div className="settings-field">
          <label className="settings-label">
            Minimum Match Score Threshold: {minMatchScore}
          </label>
          <input
            type="range"
            className="settings-slider"
            min="0"
            max="100"
            value={minMatchScore}
            onChange={e => setMinMatchScore(parseInt(e.target.value))}
          />
          <div className="settings-slider-labels">
            <span>0</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100</span>
          </div>
          <span className="settings-hint">
            Jobs below this score will be hidden when "Show only matches" is enabled
          </span>
        </div>

        <div className="settings-actions">
          <button className="settings-save-btn" onClick={handleSave}>
            {saved ? 'Saved!' : 'Save Preferences'}
          </button>
          <button className="settings-clear-btn" onClick={handleClear}>
            Clear All
          </button>
        </div>

        <div className="settings-info">
          <h4>Scoring Rules:</h4>
          <ul>
            <li>+25: Role keyword in title</li>
            <li>+15: Role keyword in description</li>
            <li>+15: Location match</li>
            <li>+10: Work mode match</li>
            <li>+10: Experience level match</li>
            <li>+15: Any skill overlap</li>
            <li>+5: Posted within 2 days</li>
            <li>+5: LinkedIn source</li>
          </ul>
          <p>Maximum score: 100</p>
        </div>
      </div>
    </RouteShell>
  )
}

export const settingsPageStyles = `
  .settings-form {
    display: flex;
    flex-direction: column;
    gap: ${spacing[24]}px;
    max-width: 560px;
  }

  .settings-field {
    display: flex;
    flex-direction: column;
    gap: ${spacing[8]}px;
  }

  .settings-label {
    font-size: 14px;
    font-weight: 500;
    color: ${colors.text};
  }

  .settings-hint {
    font-size: 12px;
    color: ${colors.textMuted};
    margin-top: 4px;
  }

  .settings-input,
  .settings-select {
    padding: ${spacing[16]}px;
    border: 1px solid ${colors.borderSubtle};
    border-radius: 8px;
    background-color: #ffffff;
    font-family: ${typography.fontFamilySans};
    font-size: 15px;
    color: ${colors.text};
  }

  .settings-input::placeholder {
    color: ${colors.textMuted};
  }

  .settings-input:focus,
  .settings-select:focus {
    outline: none;
    border-color: ${colors.borderStrong};
  }

  .settings-multi-select {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: ${spacing[8]}px;
    padding: ${spacing[16]}px;
    background-color: ${colors.background};
    border-radius: 8px;
    max-height: 200px;
    overflow-y: auto;
  }

  .settings-checkbox-label {
    display: flex;
    align-items: center;
    gap: ${spacing[8]}px;
    font-size: 14px;
    color: ${colors.text};
    cursor: pointer;
  }

  .settings-checkbox-label input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: ${colors.accent};
    cursor: pointer;
  }

  .settings-options {
    display: flex;
    gap: ${spacing[24]}px;
    padding: ${spacing[8]}px 0;
  }

  .settings-option {
    display: flex;
    align-items: center;
    gap: ${spacing[8]}px;
    font-size: 15px;
    color: ${colors.text};
    cursor: pointer;
  }

  .settings-option input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: ${colors.accent};
    cursor: pointer;
  }

  .settings-select {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 16px center;
    padding-right: 40px;
  }

  .settings-slider {
    width: 100%;
    height: 6px;
    border-radius: 3px;
    background: ${colors.borderSubtle};
    outline: none;
    -webkit-appearance: none;
    cursor: pointer;
  }

  .settings-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: ${colors.accent};
    cursor: pointer;
  }

  .settings-slider::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: ${colors.accent};
    cursor: pointer;
    border: none;
  }

  .settings-slider-labels {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: ${colors.textMuted};
    margin-top: 4px;
  }

  .settings-actions {
    display: flex;
    gap: ${spacing[16]}px;
    margin-top: ${spacing[16]}px;
  }

  .settings-save-btn {
    font-family: ${typography.fontFamilySans};
    font-size: 15px;
    font-weight: 500;
    padding: 12px 24px;
    background-color: ${colors.accent};
    color: #ffffff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: opacity 180ms ease-in-out;
  }

  .settings-save-btn:hover {
    opacity: 0.9;
  }

  .settings-clear-btn {
    font-family: ${typography.fontFamilySans};
    font-size: 15px;
    font-weight: 500;
    padding: 12px 24px;
    background-color: transparent;
    color: ${colors.textMuted};
    border: 1px solid ${colors.borderSubtle};
    border-radius: 8px;
    cursor: pointer;
    transition: all 180ms ease-in-out;
  }

  .settings-clear-btn:hover {
    border-color: ${colors.textMuted};
    color: ${colors.text};
  }

  .settings-info {
    margin-top: ${spacing[24]}px;
    padding: ${spacing[24]}px;
    background-color: ${colors.background};
    border-radius: 8px;
  }

  .settings-info h4 {
    font-family: ${typography.fontFamilySerif};
    font-size: 16px;
    margin: 0 0 ${spacing[16]}px;
    color: ${colors.text};
  }

  .settings-info ul {
    margin: 0 0 ${spacing[16]}px;
    padding-left: ${spacing[24]}px;
    color: ${colors.text};
    font-size: 14px;
    line-height: 1.8;
  }

  .settings-info p {
    margin: 0;
    font-size: 14px;
    color: ${colors.textMuted};
  }
`

