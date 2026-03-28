'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { isFutureDob } from '@/lib/utils/weekCalc'

export default function EntryScreen() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError("what's your baby's name?")
      return
    }
    if (!dob) {
      setError('when were they born?')
      return
    }
    if (isFutureDob(dob)) {
      setError("birthday can't be in the future")
      return
    }

    localStorage.setItem('fyd_baby_preview', JSON.stringify({ name: name.trim(), dob }))
    router.push('/home')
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

      {/* Headline */}
      <h1 className="font-serif text-[38px] leading-tight text-primary mb-xs">
        built for dads.
      </h1>
      <p className="font-serif italic text-[38px] leading-tight text-muted mb-2xl">
        not helpers.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-md">
        {/* Baby name */}
        <div className="flex flex-col gap-xs">
          <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            baby&apos;s name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Owen"
            autoFocus
            className="bg-surface border border-rule text-primary font-sans text-[15px] px-md py-sm outline-none focus:border-accent transition-colors placeholder:text-muted"
            style={{ borderRadius: '8px' }}
          />
        </div>

        {/* Date of birth */}
        <div className="flex flex-col gap-xs">
          <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            date of birth
          </label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="bg-surface border border-rule text-primary font-sans text-[15px] px-md py-sm outline-none focus:border-accent transition-colors"
            style={{ borderRadius: '8px', colorScheme: 'dark' }}
          />
        </div>

        {/* Error */}
        {error && <p className="font-sans text-[13px] text-danger">{error}</p>}

        {/* Submit */}
        <button
          type="submit"
          className="bg-primary text-bg font-sans text-[14px] font-medium px-md py-sm mt-xs transition-opacity hover:opacity-90 active:opacity-80"
          style={{ borderRadius: '8px' }}
        >
          see your week →
        </button>
      </form>

      {/* Sign in link */}
      <p className="font-sans text-[13px] text-muted mt-lg">
        already have an account?{' '}
        <a href="/login" className="text-primary underline underline-offset-2">
          sign in
        </a>
      </p>
    </main>
  )
}
