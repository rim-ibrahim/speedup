export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-sans uppercase tracking-luxe text-gold ${className}`}
    >
      {children}
    </span>
  )
}
