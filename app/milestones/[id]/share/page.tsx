'use client'

import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { toPng } from 'html-to-image'

export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase/client'
import { getCurrentWeek } from '@/lib/utils/weekCalc'

interface MilestoneData {
  id: string
  name: string
  milestone_date: string
  photo_url: string | null
  note: string | null
  babies: {
    name: string
    date_of_birth: string
  }
}

function truncateName(name: string, max = 20): string {
  return name.length > max ? name.slice(0, max) + '…' : name
}

export default function ShareCardPage() {
  const params = useParams()
  const router = useRouter()
  const cardRef = useRef<HTMLDivElement>(null)

  const [milestone, setMilestone] = useState<MilestoneData | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('milestones')
        .select('id, name, milestone_date, photo_url, note, babies(name, date_of_birth)')
        .eq('id', params.id as string)
        .single()

      if (error || !data) {
        setError('milestone not found')
      } else {
        setMilestone(data as unknown as MilestoneData)
      }
      setLoading(false)
    }
    load()
  }, [params.id])

  async function handleExport() {
    if (!cardRef.current || !milestone) return
    setGenerating(true)
    setError('')

    try {
      const blob = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      })

      const file = new File([await (await fetch(blob)).blob()], 'milestone.png', {
        type: 'image/png',
      })

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${milestone.name} — first year dad`,
        })
      } else {
        // Fallback: download link
        const link = document.createElement('a')
        link.href = blob
        link.download = 'milestone.png'
        link.click()
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') {
        setError('could not export card. try again.')
      }
    } finally {
      setGenerating(false)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-bg flex items-center justify-center" style={{ maxWidth: '430px', margin: '0 auto' }}>
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">loading...</p>
      </main>
    )
  }

  if (!milestone) {
    return (
      <main className="min-h-screen bg-bg flex items-center justify-center px-md" style={{ maxWidth: '430px', margin: '0 auto' }}>
        <p className="font-sans text-[14px] text-danger">{error}</p>
      </main>
    )
  }

  const week = getCurrentWeek(milestone.babies.date_of_birth)
  const displayName = truncateName(milestone.babies.name)

  return (
    <main className="min-h-screen bg-bg px-md pt-lg pb-2xl" style={{ maxWidth: '430px', margin: '0 auto' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-lg">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          first year dad
        </p>
        <button
          onClick={() => router.push('/home')}
          className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted hover:text-primary transition-colors"
        >
          ← home
        </button>
      </div>

      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
        shareable card
      </p>
      <h1 className="font-serif text-[32px] leading-tight text-primary mb-2xl">
        {milestone.name}.
      </h1>

      {/* Card preview — this is the off-screen node that gets captured */}
      <div className="relative mb-lg">
        {/* Visible preview */}
        <div
          className="bg-bg border border-rule overflow-hidden"
          style={{ borderRadius: '12px', aspectRatio: '4/5' }}
        >
          {milestone.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={milestone.photo_url}
              alt={milestone.name}
              crossOrigin="anonymous"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-surface-2 flex items-center justify-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">no photo</p>
            </div>
          )}
        </div>

        {/* Card text overlay (visible + captured) */}
        <div className="mt-md">
          <p className="font-serif text-[24px] leading-tight text-primary mb-xs">
            {milestone.name}.
          </p>
          <p className="font-mono text-[11px] text-muted">
            {displayName} · {week} weeks old
          </p>
        </div>
      </div>

      {/* Off-screen card for html-to-image capture */}
      <div
        ref={cardRef}
        style={{
          position: 'absolute',
          left: '-9999px',
          top: '-9999px',
          width: '600px',
          backgroundColor: '#111315',
          padding: '40px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Photo */}
        <div style={{ width: '520px', height: '400px', overflow: 'hidden', marginBottom: '24px', borderRadius: '8px' }}>
          {milestone.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={milestone.photo_url}
              alt={milestone.name}
              crossOrigin="anonymous"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', backgroundColor: '#242228' }} />
          )}
        </div>

        {/* Milestone name */}
        <p style={{ color: '#F2EDE6', fontSize: '28px', fontStyle: 'italic', marginBottom: '8px', lineHeight: 1.2 }}>
          {milestone.name}.
        </p>

        {/* Baby + week */}
        <p style={{ color: '#7A7572', fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '32px' }}>
          {displayName} · {week} weeks old
        </p>

        {/* Watermark */}
        <p style={{ color: '#7A7572', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          firstyeardad.app
        </p>
      </div>

      {error && <p className="font-sans text-[13px] text-danger mb-md">{error}</p>}

      {/* Export button */}
      <button
        onClick={handleExport}
        disabled={generating}
        className="w-full bg-primary text-bg font-sans text-[14px] font-medium px-md py-sm mb-sm transition-opacity hover:opacity-90 disabled:opacity-50"
        style={{ borderRadius: '8px' }}
      >
        {generating ? 'generating...' : 'save to photos →'}
      </button>

      {/* Watermark note */}
      <p className="font-sans text-[12px] text-muted text-center">
        free cards include a watermark.{' '}
        <button
          onClick={() => alert('pro coming soon')}
          className="text-primary underline underline-offset-2"
        >
          remove it →
        </button>
      </p>
    </main>
  )
}
