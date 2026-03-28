import Link from 'next/link'

interface Props {
  active: 'home' | 'guide' | 'milestones' | 'profile'
  isAuthed: boolean
}

export default function BottomNav({ active, isAuthed }: Props) {
  const tabs = [
    { key: 'home', label: 'home', href: '/home' },
    { key: 'guide', label: 'guide', href: '/guide' },
    { key: 'milestones', label: 'milestones', href: '/milestones/new' },
    { key: 'profile', label: 'profile', href: isAuthed ? '/profile' : '/login' },
  ] as const

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-rule flex" style={{ maxWidth: '430px', margin: '0 auto' }}>
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          href={tab.href}
          className={`flex-1 py-sm flex flex-col items-center font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
            active === tab.key ? 'text-primary' : 'text-muted hover:text-primary'
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  )
}
