'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function SignOutButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSignOut() {
    setLoading(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={loading}
      className="w-full bg-surface border border-rule text-primary font-sans text-[14px] font-medium px-md py-sm hover:border-primary transition-colors disabled:opacity-50"
      style={{ borderRadius: '8px' }}
    >
      {loading ? 'signing out...' : 'sign out'}
    </button>
  )
}
