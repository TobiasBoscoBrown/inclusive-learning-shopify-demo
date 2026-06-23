import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { Logo } from './Logo'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/courses?topic=Inclusive+Leadership', label: 'For Leaders' },
  { to: '/about', label: 'About' },
]

export function Header() {
  const { count, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/90 backdrop-blur supports-[backdrop-filter]:bg-cream/80">
      <div className="container-pad flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 focus-visible:outline-none" aria-label="Inclura, home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-cream-deep text-ink'
                        : 'text-ink-soft hover:bg-cream-deep hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream-card px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-cream-deep"
            aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag width={18} height={18} aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span
                className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-clay-500 px-1.5 text-xs font-bold text-white"
                aria-hidden="true"
              >
                {count}
              </span>
            )}
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-cream-card p-2.5 text-ink md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? (
              <X width={20} height={20} aria-hidden="true" />
            ) : (
              <Menu width={20} height={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink/10 bg-cream md:hidden">
          <ul className="container-pad flex flex-col py-2">
            {nav.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium ${
                      isActive ? 'bg-cream-deep text-ink' : 'text-ink-soft hover:bg-cream-deep'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
