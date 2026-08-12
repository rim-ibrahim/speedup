import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 font-sans text-sm uppercase tracking-luxe transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed'

const variants = {
  primary:
    'bg-gold text-noir px-7 py-3 hover:bg-gold-light shadow-card',
  outline:
    'border border-gold/60 text-gold px-7 py-3 hover:bg-gold hover:text-noir',
  ghost: 'text-cream/80 px-4 py-2 hover:text-gold',
  dark: 'bg-noir text-cream px-7 py-3 hover:bg-noir-700 border border-cream/10',
}

export default function Button({
  as = 'button',
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant] || variants.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  const Tag = as
  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}
