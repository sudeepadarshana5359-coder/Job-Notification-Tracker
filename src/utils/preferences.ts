import type { JobMode, JobExperience } from '../data/jobs'

export interface UserPreferences {
  roleKeywords: string[]
  preferredLocations: string[]
  preferredMode: JobMode[]
  experienceLevel: JobExperience | ''
  skills: string[]
  minMatchScore: number
}

const PREFERENCES_KEY = 'jobTrackerPreferences'

export const DEFAULT_PREFERENCES: UserPreferences = {
  roleKeywords: [],
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: '',
  skills: [],
  minMatchScore: 40
}

export function getPreferences(): UserPreferences | null {
  try {
    const saved = localStorage.getItem(PREFERENCES_KEY)
    if (!saved) return null
    return JSON.parse(saved) as UserPreferences
  } catch {
    return null
  }
}

export function savePreferences(preferences: UserPreferences): void {
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences))
}

export function hasPreferences(): boolean {
  return getPreferences() !== null
}

export function clearPreferences(): void {
  localStorage.removeItem(PREFERENCES_KEY)
}
