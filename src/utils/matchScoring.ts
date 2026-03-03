import type { Job } from '../data/jobs'
import type { UserPreferences } from './preferences'

export interface ScoredJob extends Job {
  matchScore: number
}

export function calculateMatchScore(job: Job, preferences: UserPreferences): number {
  let score = 0

  // +25 if any roleKeyword appears in job.title (case-insensitive)
  if (preferences.roleKeywords.length > 0) {
    const titleLower = job.title.toLowerCase()
    const hasRoleMatch = preferences.roleKeywords.some(keyword =>
      keyword.trim() && titleLower.includes(keyword.toLowerCase().trim())
    )
    if (hasRoleMatch) score += 25
  }

  // +15 if any roleKeyword appears in job.description
  if (preferences.roleKeywords.length > 0) {
    const descLower = job.description.toLowerCase()
    const hasDescMatch = preferences.roleKeywords.some(keyword =>
      keyword.trim() && descLower.includes(keyword.toLowerCase().trim())
    )
    if (hasDescMatch) score += 15
  }

  // +15 if job.location matches preferredLocations
  if (preferences.preferredLocations.length > 0) {
    if (preferences.preferredLocations.includes(job.location)) {
      score += 15
    }
  }

  // +10 if job.mode matches preferredMode
  if (preferences.preferredMode.length > 0) {
    if (preferences.preferredMode.includes(job.mode)) {
      score += 10
    }
  }

  // +10 if job.experience matches experienceLevel
  if (preferences.experienceLevel) {
    if (job.experience === preferences.experienceLevel) {
      score += 10
    }
  }

  // +15 if overlap between job.skills and user.skills (any match)
  if (preferences.skills.length > 0) {
    const hasSkillMatch = preferences.skills.some(userSkill =>
      userSkill.trim() && job.skills.some(jobSkill =>
        jobSkill.toLowerCase().includes(userSkill.toLowerCase().trim()) ||
        userSkill.toLowerCase().trim().includes(jobSkill.toLowerCase())
      )
    )
    if (hasSkillMatch) score += 15
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    score += 5
  }

  // +5 if source is LinkedIn
  if (job.source === 'LinkedIn') {
    score += 5
  }

  // Cap score at 100
  return Math.min(score, 100)
}

export function getScoreColor(score: number): {
  tone: 'success' | 'warning' | 'neutral' | 'muted'
  label: string
} {
  if (score >= 80) {
    return { tone: 'success', label: 'Excellent' }
  } else if (score >= 60) {
    return { tone: 'warning', label: 'Good' }
  } else if (score >= 40) {
    return { tone: 'neutral', label: 'Fair' }
  } else {
    return { tone: 'muted', label: 'Low' }
  }
}

export function scoreToBadgeClass(score: number): string {
  if (score >= 80) return 'job-score--excellent'
  if (score >= 60) return 'job-score--good'
  if (score >= 40) return 'job-score--fair'
  return 'job-score--low'
}
