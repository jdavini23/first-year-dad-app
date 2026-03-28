import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getCurrentWeek } from '@/lib/utils/weekCalc'
import { getWeekContent } from '@/lib/utils/getWeekContent'
import HomeScreenAuthed from './HomeScreenAuthed'
import HomeScreenPreview from './HomeScreenPreview'

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    const { data: baby } = await supabase
      .from('babies')
      .select('name, date_of_birth')
      .eq('user_id', user.id)
      .single()

    if (!baby) redirect('/onboarding')

    const week = getCurrentWeek(baby.date_of_birth)
    const content = await getWeekContent(week)

    return (
      <HomeScreenAuthed
        babyName={baby.name}
        week={week}
        content={content}
      />
    )
  }

  // No-auth: client component reads from localStorage
  return <HomeScreenPreview />
}
