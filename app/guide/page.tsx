import { createClient } from '@/lib/supabase/server'
import { getCurrentWeek } from '@/lib/utils/weekCalc'
import { getAvailableWeeks, getWeekContent } from '@/lib/utils/getWeekContent'
import WeekCard from '../home/WeekCard'
import BottomNav from '../home/BottomNav'

export default async function GuidePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  let currentWeek: number | null = null
  if (user) {
    const { data: baby } = await supabase
      .from('babies')
      .select('date_of_birth')
      .eq('user_id', user.id)
      .maybeSingle()
    if (baby) currentWeek = getCurrentWeek(baby.date_of_birth)
  }

  const current = currentWeek ? await getWeekContent(currentWeek) : null
  const weeks = getAvailableWeeks().filter((w) => w.week !== currentWeek)

  return (
    <div className="min-h-screen bg-bg flex flex-col" style={{ maxWidth: '430px', margin: '0 auto' }}>
      <main className="flex-1 px-md pt-lg pb-[80px]">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-lg">
          first year dad
        </p>

        <h1 className="font-sans text-[18px] font-semibold text-primary mb-md">guide</h1>

        {currentWeek && (
          <div className="mb-lg">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
              this week
            </p>
            <WeekCard week={currentWeek} content={current} />
          </div>
        )}

        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
          {currentWeek ? 'other weeks' : 'weeks'}
        </p>
        <div className="flex flex-col gap-sm">
          {weeks.map((w) => (
            <details
              key={w.week}
              className="bg-surface border border-rule"
              style={{ borderRadius: '12px' }}
            >
              <summary className="cursor-pointer list-none px-md py-sm">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted block mb-2xs">
                  week {w.week}
                </span>
                <span className="font-sans text-[14px] text-primary">{w.title}</span>
              </summary>
              <div className="px-md pb-md">
                <WeekCard week={w.week} content={w} />
              </div>
            </details>
          ))}
        </div>
      </main>

      <BottomNav active="guide" isAuthed={!!user} />
    </div>
  )
}
