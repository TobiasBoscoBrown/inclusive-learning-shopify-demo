import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Target, Eye, CheckCircle2 } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'People first',
    body: 'We design for the full range of human difference — disability, neurodivergence, culture, and circumstance — because that is who teams are made of.',
  },
  {
    icon: Target,
    title: 'Practical over performative',
    body: 'Inclusion is a set of habits, not a poster. Everything we teach is something you can do on Monday morning.',
  },
  {
    icon: Eye,
    title: 'Accessible by default',
    body: 'If a course is not usable by everyone, it has failed at the thing it teaches. Accessibility is our baseline, never an upgrade.',
  },
]

function ContactForm() {
  const id = useId()
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const next: typeof errors = {}
    if (!name) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.'
    if (message.length < 10) next.message = 'Please add a little more detail (at least 10 characters).'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  if (sent) {
    return (
      <p className="flex items-center gap-2 rounded-xl2 bg-teal-50 px-4 py-4 font-medium text-teal-700" role="status">
        <CheckCircle2 width={20} height={20} aria-hidden="true" />
        Thanks for reaching out — we’ll reply within one working day.
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <div>
        <label htmlFor={`${id}-name`} className="field-label">Name</label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${id}-name-err` : undefined}
          className="field-input"
        />
        {errors.name && <p id={`${id}-name-err`} role="alert" className="mt-1.5 text-sm font-medium text-clay-700">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="field-label">Email</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `${id}-email-err` : undefined}
          className="field-input"
        />
        {errors.email && <p id={`${id}-email-err`} role="alert" className="mt-1.5 text-sm font-medium text-clay-700">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="field-label">How can we help?</label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${id}-message-err` : undefined}
          className="field-input resize-y"
        />
        {errors.message && <p id={`${id}-message-err`} role="alert" className="mt-1.5 text-sm font-medium text-clay-700">{errors.message}</p>}
      </div>
      <button type="submit" className="btn-primary justify-self-start">Send message</button>
    </form>
  )
}

export function AboutPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream-deep">
        <div className="container-pad py-16">
          <p className="mb-3 inline-flex rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">
            About Inclura
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            We help teams turn good intentions into everyday inclusion
          </h1>
          <p className="mt-5 max-w-prose2 text-lg leading-relaxed text-ink-soft">
            Inclura was founded by accessibility practitioners and inclusion specialists who were
            tired of training that talked a good game but excluded the very people it described. So
            we built the opposite: warm, practical, certified courses that are accessible from the
            first lesson — and that actually change how teams work.
          </p>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="container-pad py-16">
        <h2 id="values-heading" className="text-3xl font-semibold text-ink">What we believe</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl2 border border-ink/10 bg-cream-card p-6 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-clay-50 text-clay-600">
                <v.icon width={22} height={22} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="accessibility-heading" id="accessibility" className="scroll-mt-20 bg-cream-deep">
        <div className="container-pad grid gap-10 py-16 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 id="accessibility-heading" className="text-3xl font-semibold text-ink">
              Accessibility statement
            </h2>
            <p className="mt-3 text-ink-soft">
              We hold our own storefront to the standard we teach.
            </p>
          </div>
          <div className="rounded-xl2 border border-ink/10 bg-cream-card p-6 shadow-soft">
            <ul className="flex flex-col gap-3">
              {[
                'Conforms to WCAG 2.2 AA, verified with manual and automated testing.',
                'Fully operable with a keyboard, with a visible focus indicator on every control.',
                'Tested with NVDA, VoiceOver, and JAWS screen readers.',
                'Colour contrast meets or exceeds AA across the entire palette.',
                'Respects your reduced-motion and contrast preferences.',
                'Captions and transcripts on all video. Adjustments available on request.',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-soft">
                  <CheckCircle2 width={20} height={20} className="mt-0.5 flex-shrink-0 text-teal-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-heading" id="contact" className="scroll-mt-20 container-pad py-16">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 id="contact-heading" className="text-3xl font-semibold text-ink">Talk to our team</h2>
            <p className="mt-3 max-w-prose2 text-ink-soft">
              Planning a rollout, need bespoke content, or want to talk about adjustments? Send us a
              note and a real person will reply within one working day.
            </p>
            <p className="mt-4 text-sm text-ink-soft">
              Or browse the{' '}
              <Link to="/courses" className="link-underline font-semibold text-clay-700">full catalogue</Link>.
            </p>
          </div>
          <div className="rounded-xl2 border border-ink/10 bg-cream-card p-6 shadow-soft">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
