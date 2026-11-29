import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { ButtonLink } from './ui'

const solutionLinks = [
  { to: '/solutions/training', label: 'Drone Training & Education' },
  { to: '/solutions/manufacturing', label: 'Drone Manufacturing & AI Solutions' },
  { to: '/solutions/services', label: 'Drone Services & Data Analytics' },
  { to: '/solutions/institutional', label: 'Institutional Solutions & CoE' },
  { to: '/solutions/sports', label: 'Drone Sports & Experiential Learning' },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition ${isActive ? 'text-cyan' : 'text-white/80 hover:text-white'}`

export function Header() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 text-white backdrop-blur-md">
      <div className="container-ds flex items-center justify-between gap-4 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric/20 ring-1 ring-cyan/40">
            <svg viewBox="0 0 32 32" className="h-6 w-6 text-cyan" aria-hidden>
              <circle cx="16" cy="16" r="3" fill="currentColor" />
              <path d="M16 4v6M16 22v6M4 16h6M22 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="font-display block text-sm font-bold tracking-wide md:text-base">
              DroneShiksha
            </span>
            <span className="hidden text-[11px] text-white/55 sm:block">Technologies</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About Us
          </NavLink>
          <div className="relative">
            <button
              type="button"
              className="text-sm font-medium text-white/80 hover:text-white"
              onMouseEnter={() => setSolutionsOpen(true)}
              onFocus={() => setSolutionsOpen(true)}
              onClick={() => setSolutionsOpen((v) => !v)}
              aria-expanded={solutionsOpen}
            >
              Our Solutions
            </button>
            {solutionsOpen ? (
              <div
                className="absolute left-0 top-full z-50 mt-3 w-80 rounded-lg border border-white/10 bg-navy-deep p-2 shadow-xl"
                onMouseLeave={() => setSolutionsOpen(false)}
              >
                {solutionLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-cyan"
                    onClick={() => setSolutionsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <NavLink to="/industries" className={linkClass}>
            Industries
          </NavLink>
          <NavLink to="/shop" className={linkClass}>
            Shop
          </NavLink>
          <NavLink to="/gallery" className={linkClass}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative rounded-md border border-white/15 px-3 py-2 text-sm text-white/85 hover:bg-white/5"
            aria-label={`Shopping cart, ${count} items`}
          >
            Cart
            {count > 0 ? (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan px-1 text-[11px] font-bold text-navy">
                {count}
              </span>
            ) : null}
          </Link>
          <ButtonLink to="/quote" className="hidden sm:inline-flex">
            Get a Quote
          </ButtonLink>
          <button
            type="button"
            className="rounded-md border border-white/15 px-3 py-2 text-sm lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-navy-deep lg:hidden">
          <div className="container-ds flex flex-col gap-1 py-4">
            {[
              ['/', 'Home'],
              ['/about', 'About Us'],
              ...solutionLinks.map((s) => [s.to, s.label] as const),
              ['/industries', 'Industries We Serve'],
              ['/shop', 'Shop / Products'],
              ['/batches', 'Upcoming Batches'],
              ['/gallery', 'Gallery & Projects'],
              ['/downloads', 'Downloads'],
              ['/contact', 'Contact Us'],
              ['/quote', 'Get a Quote'],
              ['/cart', 'Shopping Cart'],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="rounded-md px-2 py-2 text-sm text-white/85 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}
