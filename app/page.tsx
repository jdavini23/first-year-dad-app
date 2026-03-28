export default function Home() {
  return (
    <main className="min-h-screen bg-bg px-md py-2xl" style={{ maxWidth: "430px" }}>

      {/* Eyebrow label — Geist Mono */}
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-sm">
        week 14
      </p>

      {/* Hero moment — Instrument Serif only */}
      <h1 className="font-serif text-[44px] leading-tight text-primary">
        week 14 with Owen.
      </h1>
      <p className="font-serif italic text-[44px] leading-tight text-muted">
        with Owen.
      </p>

      {/* Surface card — Geist body */}
      <div
        className="mt-lg bg-surface p-md border border-rule"
        style={{ borderRadius: "12px" }}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-xs">
          this week
        </p>
        <p className="font-sans text-[15px] text-primary leading-relaxed">
          Body text in Geist. Clean, left-aligned, dark background. No centering.
          No illustrations. No decorative shapes. Just type and space.
        </p>
      </div>

      {/* Accent element — one per screen maximum */}
      <div className="mt-md flex items-center gap-sm">
        <span className="text-accent font-sans text-[14px] font-medium">→</span>
        <span className="font-sans text-[14px] text-primary">
          Accent arrow — #C8903A, one per screen max
        </span>
      </div>

      {/* Color swatch row — verify tokens */}
      <div className="mt-2xl flex flex-col gap-xs">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-xs">
          color tokens
        </p>
        <div className="flex gap-sm flex-wrap">
          {[
            { label: "bg", color: "bg-bg" },
            { label: "surface", color: "bg-surface" },
            { label: "surface-2", color: "bg-surface-2" },
            { label: "accent", color: "bg-accent" },
            { label: "success", color: "bg-success" },
            { label: "danger", color: "bg-danger" },
          ].map(({ label, color }) => (
            <div key={label} className="flex flex-col items-start gap-xs">
              <div
                className={`${color} w-[40px] h-[40px] border border-rule`}
                style={{ borderRadius: "4px" }}
              />
              <span className="font-mono text-[9px] text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>

    </main>
  );
}
