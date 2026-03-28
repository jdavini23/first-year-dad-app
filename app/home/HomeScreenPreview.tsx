'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getCurrentWeek } from '@/lib/utils/weekCalc'
import { getWeekContent, type WeekContent } from '@/lib/utils/getWeekContent'
import WeekCard from './WeekCard'
import BottomNav from './BottomNav'

export default function HomeScreenPreview() {
  const router = useRouter()
  const [babyName, setBabyName] = useState<string | null>(null)
  const [week, setWeek] = useState<number | null>(null)
  const [content, setContent] = useState<WeekContent | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem('fyd_baby_preview')
    if (!raw) {
      router.replace('/')
      return
    }
    try {
      const preview = JSON.parse(raw)
      const w = getCurrentWeek(preview.dob)
      setBabyName(preview.name)
      setWeek(w)
      getWeekContent(w).then(setContent)
    } catch {
      router.replace('/')
    }
  }, [router])

  if (!babyName || !week) return null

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

        {/* Milestones — prompt to sign up */}
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
            milestones
          </p>
          <div className="bg-surface border border-rule p-md" style={{ borderRadius: '12px' }}>
            <p className="font-sans text-[14px] text-muted mb-xs">
              sign in to log and keep your milestones.
            </p>
            <Link
              href="/milestones/new"
              className="font-sans text-[14px] text-primary underline underline-offset-2"
            >
              log your first →
            </Link>
          </div>
        </div>
      </main>

      <BottomNav active="home" isAuthed={false} />
    </div>
  )
}
