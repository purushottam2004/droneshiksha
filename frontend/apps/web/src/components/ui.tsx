import { Link } from 'react-router-dom'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light'

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-electric text-white hover:bg-[#0063cc] shadow-[0_10px_30px_rgba(0,123,255,0.35)]',
  secondary:
    'border border-cyan/50 text-cyan hover:bg-cyan/10 bg-transparent',
  ghost: 'border border-white/20 text-white hover:bg-white/10 bg-transparent',
  light: 'bg-white text-navy hover:bg-mist',
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold tracking-wide transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${buttonStyles[variant]} ${className}`}
      {...props}
    />
  )
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: ButtonVariant
  className?: string
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold tracking-wide transition duration-200 ${buttonStyles[variant]} ${className}`}
    >
      {children}
    </Link>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow?: string
  title: string
  description?: string
  light?: boolean
}) {
  return (
    <div className="mb-10 max-w-3xl">
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-semibold tracking-[0.22em] uppercase ${light ? 'text-cyan' : 'text-electric'}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-bold md:text-4xl ${light ? 'text-white' : 'text-navy'}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? 'text-white/75' : 'text-muted'}`}>
          {description}
        </p>
      ) : null}
    </div>
  )
}

export function PageHero({
  title,
  description,
  actions,
  imageSrc,
}: {
  title: string
  description: string
  actions?: ReactNode
  imageSrc?: string
}) {
  return (
    <section className="grid-atmosphere relative overflow-hidden text-white">
      {imageSrc ? (
        <>
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/45" />
        </>
      ) : null}
      <div className="scanlines pointer-events-none absolute inset-0" />
      <div className="container-ds relative py-16 md:py-24">
        <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-cyan uppercase">
          DroneShiksha Technologies
        </p>
        <h1 className="max-w-4xl text-4xl font-extrabold md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base text-white/75 md:text-lg">{description}</p>
        {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  )
}

export function VisualPanel({
  label,
  tone = '#007BFF',
  className = '',
  imageSrc,
  hideCaption = false,
}: {
  label: string
  tone?: string
  className?: string
  imageSrc?: string
  /** Hide overlay caption — use for full marketing cards that already include titles */
  hideCaption?: boolean
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 ${className}`}
      style={{
        background: imageSrc
          ? undefined
          : `linear-gradient(145deg, ${tone} 0%, #0B192F 70%)`,
        minHeight: '12rem',
      }}
    >
      {imageSrc ? (
        <>
          <img
            src={imageSrc}
            alt={label}
            className="absolute inset-0 h-full w-full object-cover"
          />
          {hideCaption ? null : (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-display text-sm font-semibold tracking-wide text-white/95">{label}</p>
              </div>
            </>
          )}
        </>
      ) : (
        <>
          <div className="absolute inset-0 opacity-40 scanlines" />
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan/20 blur-2xl animate-pulse-glow" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="font-display text-sm font-semibold tracking-wide text-white/90">{label}</p>
            <p className="mt-1 text-xs text-white/55">Stock-style placeholder — replace with company media</p>
          </div>
          <svg
            className="absolute right-6 top-1/2 h-16 w-16 -translate-y-1/2 text-white/30 animate-float"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden
          >
            <circle cx="32" cy="32" r="5" fill="currentColor" />
            <path d="M32 12v12M32 40v12M12 32h12M40 32h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="48" cy="16" r="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="16" cy="48" r="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="48" cy="48" r="4" stroke="currentColor" strokeWidth="2" />
          </svg>
        </>
      )}
    </div>
  )
}
