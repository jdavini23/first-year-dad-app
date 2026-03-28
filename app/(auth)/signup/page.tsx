'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleEmailSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      // Carry over preview data to onboarding
      router.push('/onboarding')
      router.refresh()
    }
  }

  async function handleGoogleSignup() {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/auth/callback` },
    })
  }

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-lg">
          first year dad
        </p>
        <h1 className="font-serif text-[32px] leading-tight text-primary mb-xs">
          save this moment.
        </h1>
        <p className="font-sans text-[14px] text-muted">free. no credit card.</p>
      </div>

      {/* Google */}
      <button
        onClick={handleGoogleSignup}
        className="w-full bg-surface border border-rule text-primary font-sans text-[14px] font-medium py-sm px-md hover:border-accent transition-colors"
        style={{ borderRadius: '8px' }}
      >
        continue with google
      </button>

      <div className="flex items-center gap-md">
        <div className="flex-1 h-px bg-rule" />
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">or</span>
        <div className="flex-1 h-px bg-rule" />
      </div>

      {/* Email + password */}
      <form onSubmit={handleEmailSignup} className="flex flex-col gap-md">
        <div className="flex flex-col gap-xs">
          <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="bg-surface border border-rule text-primary font-sans text-[15px] px-md py-sm outline-none focus:border-accent transition-colors"
            style={{ borderRadius: '8px' }}
          />
        </div>

        <div className="flex flex-col gap-xs">
          <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            className="bg-surface border border-rule text-primary font-sans text-[15px] px-md py-sm outline-none focus:border-accent transition-colors"
            style={{ borderRadius: '8px' }}
          />
        </div>

        {error && <p className="font-sans text-[13px] text-danger">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-bg font-sans text-[14px] font-medium px-md py-sm transition-opacity hover:opacity-90 active:opacity-80 disabled:opacity-50"
          style={{ borderRadius: '8px' }}
        >
          {loading ? 'creating account...' : 'start free →'}
        </button>
      </form>

      <p className="font-sans text-[13px] text-muted">
        already have an account?{' '}
        <Link href="/login" className="text-primary underline underline-offset-2">
          sign in
        </Link>
      </p>
    </div>
  )
}
