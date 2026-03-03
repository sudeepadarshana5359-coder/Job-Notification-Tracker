import type { Job } from '../data/jobs'
import type { UserPreferences } from './preferences'
import { calculateMatchScore } from './matchScoring'

export interface DigestJob {
  id: string
  title: string
  company: string
  location: string
  experience: string
  matchScore: number
  applyUrl: string
}

export interface DailyDigest {
  date: string
  generatedAt: string
  jobs: DigestJob[]
}

const DIGEST_KEY_PREFIX = 'jobTrackerDigest_'

function getDigestKey(date: string): string {
  return `${DIGEST_KEY_PREFIX}${date}`
}

function getTodayKey(): string {
  return new Date().toISOString().split('T')[0]
}

export function getTodayDigest(): DailyDigest | null {
  try {
    const key = getDigestKey(getTodayKey())
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export function hasTodayDigest(): boolean {
  return getTodayDigest() !== null
}

export function saveDigest(digest: DailyDigest): void {
  const key = getDigestKey(digest.date)
  localStorage.setItem(key, JSON.stringify(digest))
}

export function generateDigest(
  jobs: Job[],
  preferences: UserPreferences
): DailyDigest {
  // Score all jobs
  const scoredJobs = jobs.map(job => ({
    ...job,
    matchScore: calculateMatchScore(job, preferences)
  }))

  // Sort by matchScore descending, then postedDaysAgo ascending
  const sortedJobs = scoredJobs.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore
    }
    return a.postedDaysAgo - b.postedDaysAgo
  })

  // Take top 10
  const topJobs = sortedJobs.slice(0, 10).map(job => ({
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    experience: job.experience,
    matchScore: job.matchScore,
    applyUrl: job.applyUrl
  }))

  const today = getTodayKey()
  
  return {
    date: today,
    generatedAt: new Date().toISOString(),
    jobs: topJobs
  }
}

export function getOrCreateDigest(
  jobs: Job[],
  preferences: UserPreferences
): DailyDigest {
  const existing = getTodayDigest()
  if (existing) {
    return existing
  }
  
  const newDigest = generateDigest(jobs, preferences)
  saveDigest(newDigest)
  return newDigest
}

export function formatDigestForClipboard(digest: DailyDigest): string {
  const date = new Date(digest.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  
  let text = `Top 10 Jobs For You — 9AM Digest\n`
  text += `${date}\n`
  text += `=`.repeat(50) + `\n\n`
  
  digest.jobs.forEach((job, index) => {
    text += `${index + 1}. ${job.title}\n`
    text += `   ${job.company} — ${job.location}\n`
    text += `   Experience: ${job.experience}\n`
    text += `   Match Score: ${job.matchScore}/100\n`
    text += `   Apply: ${job.applyUrl}\n\n`
  })
  
  text += `=`.repeat(50) + `\n`
  text += `This digest was generated based on your preferences.\n`
  
  return text
}

export function createMailtoLink(digest: DailyDigest): string {
  const date = new Date(digest.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })
  
  const subject = encodeURIComponent(`My 9AM Job Digest — ${date}`)
  const body = encodeURIComponent(formatDigestForClipboard(digest))
  
  return `mailto:?subject=${subject}&body=${body}`
}

export async function copyDigestToClipboard(digest: DailyDigest): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(formatDigestForClipboard(digest))
    return true
  } catch {
    return false
  }
}
