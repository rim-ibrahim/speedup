import logoSvg from '../../assets/speedup-logo.svg?raw'

// The real "Speed up" signature, vectorised from the source artwork so it is an
// exact match and stays crisp at any size. The SVG uses fill="currentColor", so
// `tone` simply sets the ink colour for the surface it sits on. `height` (a
// Tailwind h-* class) controls the size; width scales automatically.
export default function Logo({ tone = 'gold', height = 'h-10', className = '' }) {
  const color =
    tone === 'dark' ? 'text-noir' : tone === 'cream' ? 'text-cream' : 'text-gold'
  return (
    <span
      role="img"
      aria-label="Speed up"
      className={`inline-block ${height} ${color} ${className}`}
      dangerouslySetInnerHTML={{ __html: logoSvg }}
    />
  )
}
