import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getCurrentWeek } from '@/lib/utils/weekCalc'
import BottomNav from '../home/BottomNav'
import SignOutButton from './SignOutButton'

function formatDob(dob: string): string {
  return new Date(dob + 'T00:00:00Z').toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export default async function ProfilePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: baby } = await supabase
    .from('babies')
    .select('name, date_of_birth')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!baby) redirect('/onboarding')

  const rows = [
    { label: 'baby', value: baby.name },
    { label: 'born', value: formatDob(baby.date_of_birth) },
    { label: 'age', value: `week ${getCurrentWeek(baby.date_of_birth)}` },
    { label: 'account', value: user.email ?? '' },
  ]

  return (
    <div className="min-h-screen bg-bg flex flex-col" style={{ maxWidth: '430px', margin: '0 auto' }}>
      <main className="flex-1 px-md pt-lg pb-[80px]">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-lg">
          first year dad
        </p>

        <h1 className="font-sans text-[18px] font-semibold text-primary mb-md">profile</h1>

        <div className="bg-surface border border-rule mb-lg" style={{ borderRadius: '12px' }}>
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`px-md py-sm ${i < rows.length - 1 ? 'border-b border-rule' : ''}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-2xs">
                {row.label}
              </p>
              <p className="font-sans text-[15px] text-primary break-words">{row.value}</p>
            </div>
          ))}
        </div>

        <SignOutButton />
      </main>

      <BottomNav active="profile" isAuthed />
    </div>
  )
}
