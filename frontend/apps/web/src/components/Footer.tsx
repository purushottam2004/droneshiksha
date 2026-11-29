import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { verticals } from '../data/verticals'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <div className="container-ds grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold">{site.name}</p>
          <p className="mt-2 text-sm text-cyan">{site.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            End-to-end drone technology across training, manufacturing & AI, aerial services,
            institutional excellence and drone sports — Pan-India, based in Maharashtra.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
            Quick links
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link to="/about" className="hover:text-cyan">About Us</Link></li>
            <li><Link to="/shop" className="hover:text-cyan">Shop / Products</Link></li>
            <li><Link to="/batches" className="hover:text-cyan">Upcoming Batches</Link></li>
            <li><Link to="/gallery" className="hover:text-cyan">Gallery & Projects</Link></li>
            <li><Link to="/downloads" className="hover:text-cyan">Downloads</Link></li>
            <li><Link to="/contact" className="hover:text-cyan">Contact Us</Link></li>
            <li><Link to="/quote" className="hover:text-cyan">Get a Quote</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
            Business verticals
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            {verticals.map((v) => (
              <li key={v.id}>
                <Link to={v.href} className="hover:text-cyan">
                  {v.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            <li>{site.contact.headOffice}</li>
            <li>Email: {site.contact.emailLabel}</li>
            <li>Phone: {site.contact.phoneLabel}</li>
            <li>WhatsApp: {site.contact.whatsappLabel}</li>
            <li>Hours: {site.contact.hours}</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a href={site.contact.social.linkedin} className="text-cyan hover:underline">LinkedIn</a>
            <a href={site.contact.social.instagram} className="text-cyan hover:underline">Instagram</a>
            <a href={site.contact.social.facebook} className="text-cyan hover:underline">Facebook</a>
            <a href={site.contact.social.youtube} className="text-cyan hover:underline">YouTube</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-ds flex flex-col gap-3 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/legal/privacy" className="hover:text-cyan">Privacy Policy</Link>
            <Link to="/legal/terms" className="hover:text-cyan">Terms & Conditions</Link>
            <Link to="/legal/shipping" className="hover:text-cyan">Shipping</Link>
            <Link to="/legal/cancellation" className="hover:text-cyan">Cancellation & Refund</Link>
            <Link to="/legal/warranty" className="hover:text-cyan">Warranty</Link>
            <Link to="/downloads" className="hover:text-cyan">Company Brochure</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
