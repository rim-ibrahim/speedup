import { ImageOff } from 'lucide-react'

// Renders a product image, or an elegant "image coming soon" placeholder when
// no image URL is set — so products without a photo (yet) look intentional
// rather than broken. Pass the same sizing className you'd give an <img>
// (e.g. "h-full w-full object-cover"). Use `compact` for small thumbnails.
export default function ProductImage({ src, alt = '', className = '', compact = false }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={className} />
  }
  return (
    <div
      role="img"
      aria-label={alt || 'Image coming soon'}
      className={`flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-cream-dark to-cream text-noir/30 ${className}`}
    >
      <ImageOff size={compact ? 16 : 26} strokeWidth={1.5} />
      {!compact && (
        <span className="px-2 text-center font-sans text-[10px] uppercase leading-tight tracking-luxe">
          Image coming soon
        </span>
      )}
    </div>
  )
}
