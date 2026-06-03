// UN SDG badges the platform aligns with. Colours follow the official SDG palette.
const SDGS = [
  { n: 2, label: 'Zero Hunger', color: '#DDA63A' },
  { n: 6, label: 'Clean Water', color: '#26BDE2' },
  { n: 12, label: 'Responsible Consumption', color: '#BF8B2E' },
  { n: 13, label: 'Climate Action', color: '#3F7E44' },
  { n: 15, label: 'Life on Land', color: '#56C02B' },
]

function SdgBadges({ compact = false }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {SDGS.map((s) => (
        <span
          key={s.n}
          className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm"
          style={{ backgroundColor: s.color }}
          title={`SDG ${s.n}: ${s.label}`}
        >
          <span className="grid h-5 w-5 place-items-center rounded bg-white/25 text-[11px] font-bold">{s.n}</span>
          {!compact && s.label}
        </span>
      ))}
    </div>
  )
}

export default SdgBadges
