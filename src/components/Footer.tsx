import { Link } from 'react-router-dom'
import { Logo } from './Logo'

const cols = [
  {
    heading: 'Courses',
    links: [
      { label: 'All courses', to: '/courses' },
      { label: 'Accessibility', to: '/courses?topic=Accessibility' },
      { label: 'Inclusive Leadership', to: '/courses?topic=Inclusive+Leadership' },
      { label: 'Neurodiversity', to: '/courses?topic=Neurodiversity' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Inclura', to: '/about' },
      { label: 'For teams', to: '/courses?format=team' },
      { label: 'Accessibility statement', to: '/about#accessibility' },
      { label: 'Contact', to: '/about#contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="mt-20 border-t border-ink/10 bg-cream-deep">
      <div className="container-pad grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Practical, genuinely accessible digital training that helps teams build inclusive
            workplaces — for everyone, by design.
          </p>
        </div>
        {cols.map((col) => (
          <nav key={col.heading} aria-label={col.heading}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-muted">
              {col.heading}
            </h2>
            <ul className="flex flex-col gap-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-ink-soft hover:text-ink hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-ink/10">
        <div className="container-pad flex flex-col items-start justify-between gap-2 py-5 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Inclura Learning Ltd. A demo storefront.</p>
          <p>WCAG 2.2 AA · Built accessible by default.</p>
        </div>
      </div>
    </footer>
  )
}
