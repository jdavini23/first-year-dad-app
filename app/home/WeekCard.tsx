import type { WeekContent } from '@/lib/utils/getWeekContent'

interface Props {
  week: number
  content: WeekContent | null
}

export default function WeekCard({ week, content }: Props) {
  if (week > 52) {
    return (
      <div className="bg-surface border border-rule p-md" style={{ borderRadius: '12px' }}>
        <p className="font-sans text-[15px] text-primary">
          first year almost complete. you showed up every week.
        </p>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="bg-surface border border-rule p-md" style={{ borderRadius: '12px' }}>
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-xs">
          week {week}
        </p>
        <p className="font-sans text-[15px] text-primary">week {week} content coming soon.</p>
      </div>
    )
  }

  return (
    <div className="bg-surface border border-rule p-md" style={{ borderRadius: '12px' }}>
      <h2 className="font-sans text-[18px] font-semibold text-primary mb-md leading-snug">
        {content.title}
      </h2>
      <ul className="flex flex-col gap-sm mb-md">
        {content.tips.map((tip, i) => (
          <li key={i} className="flex gap-sm">
            <span className="text-accent font-sans text-[14px] mt-[1px] shrink-0">→</span>
            <span className="font-sans text-[14px] text-primary leading-relaxed">{tip}</span>
          </li>
        ))}
      </ul>
      {content.watchFor.length > 0 && (
        <div className="border-t border-rule pt-sm">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted mb-sm">
            watch for
          </p>
          <ul className="flex flex-col gap-xs">
            {content.watchFor.map((item, i) => (
              <li key={i} className="font-sans text-[13px] text-muted leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
