'use client'

import { createClient } from '@/lib/supabase/client'

interface Props {
  onDismiss: () => void
}

export default function AuthSheet({ onDismiss }: Props) {
  async function handleGoogle() {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/auth/callback` },
    })
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-bg/80 z-40" onClick={onDismiss} />

      {/* Sheet */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-rule px-md pt-lg pb-2xl"
        style={{ maxWidth: '430px', margin: '0 auto', borderRadius: '20px 20px 0 0' }}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
          sign in to save
        </p>
        <h2 className="font-serif text-[28px] leading-tight text-primary mb-sm">
          sign in to save this moment.
        </h2>
        <p className="font-sans text-[14px] text-muted mb-lg leading-relaxed">
          free. your milestones are yours forever.
        </p>

        <button
          onClick={handleGoogle}
          className="w-full bg-surface border border-rule text-primary font-sans text-[14px] font-medium py-sm px-md mb-sm hover:border-accent transition-colors"
          style={{ borderRadius: '8px' }}
        >
          continue with google
        </button>

        <a
          href="/signup"
          className="block w-full text-center font-sans text-[14px] text-muted py-sm transition-colors hover:text-primary"
        >
          sign up with email →
        </a>

        <button
          onClick={onDismiss}
          className="w-full font-sans text-[13px] text-muted py-xs transition-colors hover:text-primary mt-xs"
        >
          maybe later
        </button>
      </div>
    </>
  )
}
