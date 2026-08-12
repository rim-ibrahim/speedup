export default function SectionTitle({ eyebrow, title, subtitle, align = 'center', light = false }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center'
  return (
    <div className={`flex flex-col ${alignment} gap-3`}>
      {eyebrow && (
        <span className="font-sans text-xs uppercase tracking-luxe text-gold">{eyebrow}</span>
      )}
      <h2
        className={`font-display text-4xl md:text-5xl font-medium ${
          light ? 'text-cream' : 'text-noir'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl font-sans text-sm leading-relaxed ${
            light ? 'text-cream/60' : 'text-noir/60'
          }`}
        >
          {subtitle}
        </p>
      )}
      <span className="mt-2 h-px w-16 bg-gold/60" />
    </div>
  )
}
