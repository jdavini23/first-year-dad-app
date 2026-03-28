'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { isFutureDob } from '@/lib/utils/weekCalc'

type Step = 1 | 2 | 3

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [, setSex] = useState<'male' | 'female' | null>(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // Pre-fill from localStorage preview if available
  useEffect(() => {
    const raw = localStorage.getItem('fyd_baby_preview')
    if (raw) {
      try {
        const preview = JSON.parse(raw)
        if (preview.name) setName(preview.name)
        if (preview.dob) setDob(preview.dob)
      } catch {
        // ignore
      }
    }
  }, [])

  function nextStep() {
    setError('')
    if (step === 1) {
      if (!name.trim()) { setError("what's your baby's name?"); return }
      setStep(2)
    } else if (step === 2) {
      if (!dob) { setError('when were they born?'); return }
      if (isFutureDob(dob)) { setError("birthday can't be in the future"); return }
      setStep(3)
    }
  }

  async function handleFinish(selectedSex: 'male' | 'female' | null) {
    setSex(selectedSex)
    setSaving(true)
    setError('')

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    const { error: insertError } = await supabase.from('babies').insert({
      user_id: user.id,
      name: name.trim(),
      date_of_birth: dob,
      sex: selectedSex,
    })

    if (insertError) {
      setError('something went wrong. try again.')
      setSaving(false)
      return
    }

    // Clear preview from localStorage
    localStorage.removeItem('fyd_baby_preview')
    router.push('/home')
    router.refresh()
  }

  return (
    <main
      className="min-h-screen bg-bg flex flex-col justify-center px-md"
      style={{ maxWidth: '430px', margin: '0 auto' }}
    >
      {/* Wordmark */}
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-2xl">
        first year dad
      </p>

      {/* Step content */}
      {step === 1 && (
        <div className="flex flex-col gap-md">
          <h1 className="font-serif text-[32px] leading-tight text-primary">
            what&apos;s your baby&apos;s name?
          </h1>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && nextStep()}
            placeholder="Owen"
            autoFocus
            className="bg-surface border border-rule text-primary font-sans text-[15px] px-md py-sm outline-none focus:border-accent transition-colors placeholder:text-muted"
            style={{ borderRadius: '8px' }}
          />
          {error && <p className="font-sans text-[13px] text-danger">{error}</p>}
          <button
            onClick={nextStep}
            className="bg-primary text-bg font-sans text-[14px] font-medium px-md py-sm transition-opacity hover:opacity-90"
            style={{ borderRadius: '8px' }}
          >
            next →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-md">
          <h1 className="font-serif text-[32px] leading-tight text-primary">
            when were they born?
          </h1>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            autoFocus
            className="bg-surface border border-rule text-primary font-sans text-[15px] px-md py-sm outline-none focus:border-accent transition-colors"
            style={{ borderRadius: '8px', colorScheme: 'dark' }}
          />
          {error && <p className="font-sans text-[13px] text-danger">{error}</p>}
          <div className="flex gap-sm">
            <button
              onClick={() => setStep(1)}
              className="flex-1 bg-surface border border-rule text-muted font-sans text-[14px] px-md py-sm hover:border-primary transition-colors"
              style={{ borderRadius: '8px' }}
            >
              ← back
            </button>
            <button
              onClick={nextStep}
              className="flex-1 bg-primary text-bg font-sans text-[14px] font-medium px-md py-sm transition-opacity hover:opacity-90"
              style={{ borderRadius: '8px' }}
            >
              next →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-md">
          <h1 className="font-serif text-[32px] leading-tight text-primary">
            boy or girl?
          </h1>
          <p className="font-sans text-[14px] text-muted -mt-xs">optional — helps with guide language.</p>
          {error && <p className="font-sans text-[13px] text-danger">{error}</p>}
          <div className="flex flex-col gap-sm">
            {(['boy', 'girl', 'skip'] as const).map((option) => (
              <button
                key={option}
                onClick={() => handleFinish(option === 'boy' ? 'male' : option === 'girl' ? 'female' : null)}
                disabled={saving}
                className="w-full bg-surface border border-rule text-primary font-sans text-[14px] font-medium px-md py-sm hover:border-accent transition-colors disabled:opacity-50"
                style={{ borderRadius: '8px' }}
              >
                {saving && option !== 'skip' ? 'saving...' : option}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Progress dots */}
      <div className="flex gap-xs mt-2xl">
        {([1, 2, 3] as Step[]).map((s) => (
          <div
            key={s}
            className={`w-[6px] h-[6px] rounded-pill transition-colors ${s === step ? 'bg-primary' : 'bg-rule'}`}
          />
        ))}
      </div>
    </main>
  )
}
