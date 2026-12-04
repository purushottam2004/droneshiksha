import type { ReactNode } from 'react'
import type { CourseIconId } from '../data/courses'

const iconTone: Record<CourseIconId, string> = {
  dgca: '#007BFF',
  building: '#0B192F',
  cinema: '#5AC8FA',
  agriculture: '#1B4D3E',
  gis: '#003A75',
  survey: '#123556',
  fpv: '#00A3C4',
  workshop: '#245B8A',
}

function SvgShell({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      className={`h-12 w-12 text-white/95 ${className}`}
    >
      {children}
    </svg>
  )
}

function IconGlyph({ id }: { id: CourseIconId }) {
  switch (id) {
    case 'dgca':
      return (
        <SvgShell className="animate-float">
          <circle cx="32" cy="32" r="5" fill="currentColor" />
          <path d="M32 14v10M32 40v10M14 32h10M40 32h10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="18" cy="18" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="46" cy="18" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="18" cy="46" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="46" cy="46" r="4" stroke="currentColor" strokeWidth="2" />
        </SvgShell>
      )
    case 'building':
      return (
        <SvgShell className="animate-float">
          <path d="M18 44V28l14-10 14 10v16" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 44V34h12v10" stroke="currentColor" strokeWidth="2.5" />
          <path d="M22 22h8M34 18l6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="46" cy="40" r="6" stroke="currentColor" strokeWidth="2" />
          <path d="M46 37v6M43 40h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </SvgShell>
      )
    case 'cinema':
      return (
        <SvgShell className="animate-float">
          <rect x="12" y="20" width="28" height="22" rx="3" stroke="currentColor" strokeWidth="2.5" />
          <path d="M40 26l12-6v24l-12-6V26z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="22" cy="31" r="3" fill="currentColor" />
        </SvgShell>
      )
    case 'agriculture':
      return (
        <SvgShell className="animate-float">
          <path d="M32 48V28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 30c-10-2-16-10-16-18 10 2 16 10 16 18z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 34c10-2 16-10 16-18-10 2-16 10-16 18z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="20" cy="46" r="3" fill="currentColor" />
          <circle cx="44" cy="46" r="3" fill="currentColor" />
        </SvgShell>
      )
    case 'gis':
      return (
        <SvgShell className="animate-float">
          <rect x="12" y="14" width="40" height="28" rx="3" stroke="currentColor" strokeWidth="2.5" />
          <path d="M12 36h40" stroke="currentColor" strokeWidth="2" />
          <path d="M18 20h10M18 26h16M18 32h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 20l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="24" y="44" width="16" height="4" rx="1" fill="currentColor" />
        </SvgShell>
      )
    case 'survey':
      return (
        <SvgShell className="animate-float">
          <path d="M16 44l8-20 8 12 8-18 8 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="18" r="5" stroke="currentColor" strokeWidth="2.5" />
          <path d="M32 23v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="48" cy="16" r="3" fill="currentColor" className="animate-pulse-glow" />
        </SvgShell>
      )
    case 'fpv':
      return (
        <SvgShell className="animate-float">
          <path d="M14 28h36v12c0 4-4 8-10 8H24c-6 0-10-4-10-8V28z" stroke="currentColor" strokeWidth="2.5" />
          <path d="M22 28V22a10 10 0 0120 0v6" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="26" cy="36" r="3" fill="currentColor" />
          <circle cx="38" cy="36" r="3" fill="currentColor" />
        </SvgShell>
      )
    case 'workshop':
      return (
        <SvgShell className="animate-float">
          <path d="M20 40l8-16h8l8 16" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="20" r="6" stroke="currentColor" strokeWidth="2.5" />
          <path d="M18 46h28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 32h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </SvgShell>
      )
  }
}

export function CourseVisual({
  icon,
  image,
  title,
  className = '',
}: {
  icon: CourseIconId
  image?: string
  title: string
  className?: string
}) {
  const tone = iconTone[icon]

  if (image) {
    return (
      <div className={`relative overflow-hidden bg-navy ${className}`}>
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" />
      </div>
    )
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(145deg, ${tone} 0%, #06101f 72%)`,
      }}
    >
      <div className="scanlines absolute inset-0 opacity-40" />
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-cyan/15 blur-2xl animate-pulse-glow" />
      <div className="absolute inset-0 flex items-center justify-center">
        <IconGlyph id={icon} />
      </div>
      <p className="absolute bottom-3 left-4 right-4 text-[11px] font-semibold tracking-[0.16em] text-white/70 uppercase">
        {title}
      </p>
    </div>
  )
}
