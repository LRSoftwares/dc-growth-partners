import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/consulting', label: 'Consulting' },
  { to: '/coaching', label: 'Coaching' },
  { to: '/capital', label: 'Capital' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18">
        <Link to="/" className="flex items-center gap-3">
          <span className="font-heading text-2xl font-bold tracking-tight text-charcoal">
            DC<span className="text-gold-dark">GP</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium transition-colors hover:text-gold-dark ${
                pathname === l.to ? 'text-gold-dark' : 'text-charcoal/70'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-charcoal text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-gold-deep transition-colors"
          >
            Work With Us
          </Link>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 pb-6">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`block py-3 text-sm font-medium border-b border-gray-50 ${
                pathname === l.to ? 'text-gold-dark' : 'text-charcoal/70'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="block mt-4 text-center bg-charcoal text-white text-sm font-medium px-5 py-2.5 rounded-lg"
          >
            Work With Us
          </Link>
        </div>
      )}
    </nav>
  )
}
