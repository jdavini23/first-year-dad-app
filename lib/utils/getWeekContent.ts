import week1 from '@/content/weeks/week-1.json'
import week4 from '@/content/weeks/week-4.json'
import week8 from '@/content/weeks/week-8.json'
import week14 from '@/content/weeks/week-14.json'

export interface WeekContent {
  week: number
  title: string
  tips: string[]
  watchFor: string[]
}

const WEEK_CONTENT: Record<number, WeekContent> = {
  1: week1,
  4: week4,
  8: week8,
  14: week14,
}

const AVAILABLE_WEEKS = [1, 4, 8, 14]

export function isWeekAvailable(week: number): boolean {
  return AVAILABLE_WEEKS.includes(week)
}

export function getAvailableWeeks(): WeekContent[] {
  return AVAILABLE_WEEKS.map((w) => WEEK_CONTENT[w])
}

export async function getWeekContent(week: number): Promise<WeekContent | null> {
  return WEEK_CONTENT[week] ?? null
}
