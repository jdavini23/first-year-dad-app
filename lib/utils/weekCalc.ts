/**
 * Returns the baby's current age in weeks (1–52).
 * Parses DOB as UTC midnight to avoid timezone drift.
 */
export function getCurrentWeek(dob: string): number {
  const dobUtc = new Date(dob + 'T00:00:00Z').getTime()
  const now = new Date()
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  const diffMs = todayUtc - dobUtc
  const diffWeeks = Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000))
  return Math.max(1, Math.min(52, diffWeeks + 1))
}

/**
 * Returns true if the DOB is in the future.
 */
export function isFutureDob(dob: string): boolean {
  const dobUtc = new Date(dob + 'T00:00:00Z').getTime()
  const now = new Date()
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  return dobUtc > todayUtc
}
