import Link from 'next/link'
import type { WeekContent } from '@/lib/utils/getWeekContent'
import WeekCard from './WeekCard'
import BottomNav from './BottomNav'

interface Props {
  babyName: string
  week: number
  content: WeekContent | null
}

export default function HomeScreenAuthed({ babyName, week, content }: Props) {
  return (
    <div className="min-h-screen bg-bg flex flex-col" style={{ maxWidth: '430px', margin: '0 auto' }}>
      <main className="flex-1 px-md pt-lg pb-[80px]">

        {/* Wordmark */}
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-lg">
          first year dad
        </p>

        {/* Hero */}
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-xs">
          week {week}
        </p>
        <h1 className="font-serif text-[44px] leading-[1.05] text-primary mb-xs">
          week {week}
        </h1>
        <p className="font-serif italic text-[44px] leading-[1.05] text-muted mb-2xl">
          with {babyName}.
        </p>

        {/* Quick actions */}
        <div className="flex border border-rule mb-lg overflow-hidden" style={{ borderRadius: '8px' }}>
          {[
            { label: 'this week', href: '#week-card' },
            { label: 'log milestone', href: '/milestones/new' },
            { label: 'symptoms', href: '/symptoms' },
          ].map((action, i) => (
            <Link
              key={action.label}
              href={action.href}
              className={`flex-1 py-sm text-center font-sans text-[12px] text-muted hover:text-primary hover:bg-surface-2 transition-colors ${i < 2 ? 'border-r border-rule' : ''}`}
            >
              {action.label}
            </Link>
          ))}
        </div>

        {/* Week card */}
        <div id="week-card" className="mb-lg">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
            this week
          </p>
          <WeekCard week={week} content={content} />
        </div>

        {/* Recent milestones strip */}
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
            milestones
          </p>
          <div className="bg-surface border border-rule p-md" style={{ borderRadius: '12px' }}>
            <p className="font-sans text-[14px] text-muted">
              no milestones yet.{' '}
              <Link href="/milestones/new" className="text-primary underline underline-offset-2">
                log your first →
              </Link>
            </p>
          </div>
        </div>
      </main>

      <BottomNav active="home" isAuthed />
    </div>
  )
}
