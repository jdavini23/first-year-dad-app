'use client'

interface Props {
  babyName: string
  onDismiss: () => void
}

export default function UpgradeSheet({ babyName, onDismiss }: Props) {
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-bg/80 z-40"
        onClick={onDismiss}
      />

      {/* Sheet */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-rule px-md pt-lg pb-2xl"
        style={{ maxWidth: '430px', margin: '0 auto', borderRadius: '20px 20px 0 0' }}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
          milestone limit
        </p>
        <h2 className="font-serif text-[28px] leading-tight text-primary mb-sm">
          you&apos;ve captured 10 moments with {babyName}.
        </h2>
        <p className="font-sans text-[14px] text-muted mb-lg leading-relaxed">
          free accounts hold 10 milestones. go unlimited to keep logging every first.
        </p>

        <button
          onClick={() => alert('upgrade coming soon — tap to get notified')}
          className="w-full bg-accent text-bg font-sans text-[14px] font-medium px-md py-sm mb-sm transition-opacity hover:opacity-90"
          style={{ borderRadius: '8px' }}
        >
          go unlimited
        </button>

        <button
          onClick={onDismiss}
          className="w-full font-sans text-[14px] text-muted py-sm transition-colors hover:text-primary"
        >
          maybe later
        </button>
      </div>
    </>
  )
}
