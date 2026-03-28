'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export const dynamic = 'force-dynamic'
import AuthSheet from '@/components/AuthSheet'
import UpgradeSheet from '@/components/UpgradeSheet'

const COMMON_MILESTONES = [
  'first smile',
  'rolled over',
  'laughed out loud',
  'held head up',
  'grabbed a toy',
  'slept through the night',
  'said dada',
  'said mama',
]

const MAX_FILE_SIZE_MB = 10

export default function LogMilestonePage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [selectedChip, setSelectedChip] = useState<string | null>(null)
  const [customName, setCustomName] = useState('')
  const [note, setNote] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)
  const [showAuthSheet, setShowAuthSheet] = useState(false)
  const [showUpgradeSheet, setShowUpgradeSheet] = useState(false)
  const [babyName, setBabyName] = useState('your baby')

  const milestoneName = showCustomInput ? customName : selectedChip

  function handleChipSelect(chip: string) {
    setSelectedChip(chip)
    setShowCustomInput(false)
    setCustomName('')
  }

  function handleCustomSelect() {
    setSelectedChip(null)
    setShowCustomInput(true)
  }

  async function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const sizeMB = file.size / (1024 * 1024)
    if (sizeMB > MAX_FILE_SIZE_MB) {
      setError(`photo must be under ${MAX_FILE_SIZE_MB}MB`)
      return
    }

    setError('')
    const preview = URL.createObjectURL(file)
    setPhotoPreview(preview)
    setPhotoFile(file)
  }

  async function handleSave() {
    if (!milestoneName?.trim()) {
      setError('pick or name a milestone first')
      return
    }
    setError('')
    setSaving(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setSaving(false)
      setShowAuthSheet(true)
      return
    }

    // Get baby
    const { data: baby } = await supabase
      .from('babies')
      .select('id, name')
      .eq('user_id', user.id)
      .single()

    if (!baby) {
      router.push('/onboarding')
      return
    }

    setBabyName(baby.name)

    // Upload photo if present
    let photoUrl: string | null = null
    if (photoFile) {
      try {
        const { default: imageCompression } = await import('browser-image-compression')
        const compressed = await imageCompression(photoFile, {
          maxSizeMB: 1,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        })
        const ext = compressed.type === 'image/png' ? 'png' : 'jpg'
        const path = `${user.id}/${Date.now()}.${ext}`
        const { error: uploadError } = await supabase.storage
          .from('milestone-photos')
          .upload(path, compressed, { contentType: compressed.type })

        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from('milestone-photos')
            .getPublicUrl(path)
          photoUrl = urlData.publicUrl
        }
        // If upload fails, continue without photo (non-blocking)
      } catch {
        // compress or upload failed — save without photo
      }
    }

    // Insert milestone
    const { data: milestone, error: insertError } = await supabase
      .from('milestones')
      .insert({
        user_id: user.id,
        baby_id: baby.id,
        name: milestoneName!.trim(),
        note: note.trim() || null,
        photo_url: photoUrl,
        milestone_date: date,
      })
      .select('id')
      .single()

    setSaving(false)

    if (insertError) {
      if (insertError.message.includes('milestone_limit_reached')) {
        setShowUpgradeSheet(true)
        return
      }
      setError('something went wrong. try again.')
      return
    }

    router.push(`/milestones/${milestone.id}/share`)
  }

  return (
    <main
      className="min-h-screen bg-bg px-md pt-lg pb-2xl"
      style={{ maxWidth: '430px', margin: '0 auto' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-lg">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          first year dad
        </p>
        <button
          onClick={() => router.back()}
          className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted hover:text-primary transition-colors"
        >
          ← back
        </button>
      </div>

      <h1 className="font-serif text-[32px] leading-tight text-primary mb-2xl">
        what happened?
      </h1>

      {/* Milestone chips */}
      <div className="mb-lg">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
          milestone
        </p>
        <div className="flex flex-wrap gap-xs">
          {COMMON_MILESTONES.map((chip) => (
            <button
              key={chip}
              onClick={() => handleChipSelect(chip)}
              className={`px-sm py-xs font-sans text-[13px] border transition-colors ${
                selectedChip === chip
                  ? 'border-accent text-primary bg-accent/10'
                  : 'border-rule text-muted hover:border-primary hover:text-primary'
              }`}
              style={{ borderRadius: '9999px' }}
            >
              {chip}
            </button>
          ))}
          <button
            onClick={handleCustomSelect}
            className={`px-sm py-xs font-sans text-[13px] border transition-colors ${
              showCustomInput
                ? 'border-accent text-primary bg-accent/10'
                : 'border-rule text-muted hover:border-primary hover:text-primary'
            }`}
            style={{ borderRadius: '9999px' }}
          >
            something else
          </button>
        </div>

        {showCustomInput && (
          <input
            type="text"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="name this milestone"
            autoFocus
            className="mt-sm w-full bg-surface border border-rule text-primary font-sans text-[15px] px-md py-sm outline-none focus:border-accent transition-colors placeholder:text-muted"
            style={{ borderRadius: '8px' }}
          />
        )}
      </div>

      {/* Photo upload */}
      <div className="mb-lg">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
          photo <span className="normal-case tracking-normal">(optional)</span>
        </p>
        {photoPreview ? (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoPreview}
              alt="milestone preview"
              className="w-full object-cover border border-rule"
              style={{ borderRadius: '8px', maxHeight: '240px' }}
            />
            <button
              onClick={() => { setPhotoFile(null); setPhotoPreview(null) }}
              className="absolute top-sm right-sm bg-bg/80 font-mono text-[9px] uppercase tracking-[0.12em] text-muted px-xs py-xs border border-rule hover:text-primary transition-colors"
              style={{ borderRadius: '4px' }}
            >
              remove
            </button>
          </div>
        ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full bg-surface border border-rule text-muted font-sans text-[14px] py-lg hover:border-primary hover:text-primary transition-colors"
            style={{ borderRadius: '8px' }}
          >
            + add photo
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handlePhotoChange}
          className="hidden"
        />
      </div>

      {/* Note */}
      <div className="mb-lg">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
          note <span className="normal-case tracking-normal">(optional)</span>
        </p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="what was it like?"
          rows={3}
          className="w-full bg-surface border border-rule text-primary font-sans text-[14px] px-md py-sm outline-none focus:border-accent transition-colors placeholder:text-muted resize-none"
          style={{ borderRadius: '8px' }}
        />
      </div>

      {/* Date */}
      <div className="mb-lg">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
          date
        </p>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={new Date().toISOString().split('T')[0]}
          className="w-full bg-surface border border-rule text-primary font-sans text-[15px] px-md py-sm outline-none focus:border-accent transition-colors"
          style={{ borderRadius: '8px', colorScheme: 'dark' }}
        />
      </div>

      {error && <p className="font-sans text-[13px] text-danger mb-md">{error}</p>}

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full bg-primary text-bg font-sans text-[14px] font-medium px-md py-sm transition-opacity hover:opacity-90 active:opacity-80 disabled:opacity-50"
        style={{ borderRadius: '8px' }}
      >
        {saving ? 'saving...' : 'save milestone →'}
      </button>

      {/* Sheets */}
      {showAuthSheet && <AuthSheet onDismiss={() => setShowAuthSheet(false)} />}
      {showUpgradeSheet && (
        <UpgradeSheet
          babyName={babyName}
          onDismiss={() => setShowUpgradeSheet(false)}
        />
      )}
    </main>
  )
}
