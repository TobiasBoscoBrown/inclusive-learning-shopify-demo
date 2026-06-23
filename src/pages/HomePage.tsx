import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Accessibility,
  Users,
  ShieldCheck,
  Sparkles,
  Quote,
  PlayCircle,
} from 'lucide-react'
import { courses } from '../data/courses'
import { CourseCard } from '../components/CourseCard'
import { NewsletterForm } from '../components/NewsletterForm'
import { Accordion } from '../components/Accordion'
import { Stars } from '../components/Stars'
import { useReducedMotion } from '../hooks/useReducedMotion'

const stats = [
  { value: '120k+', label: 'learners trained' },
  { value: '4.8/5', label: 'average rating' },
  { value: '640+', label: 'organisations' },
  { value: 'WCAG AA', label: 'on every course' },
]

const benefits = [
  {
    icon: Accessibility,
    title: 'Accessible by default',
    body: 'Every course is captioned, transcribed, keyboard-operable, and screen-reader tested. Inclusion is the product, not an afterthought.',
  },
  {
    icon: Sparkles,
    title: 'Practical, not preachy',
    body: 'Short, evidence-based lessons focused on the real moments at work — feedback, hiring, meetings — and exactly what to do.',
  },
  {
    icon: Users,
    title: 'Built for whole teams',
    body: 'Self-paced courses, live cohorts, and facilitated workshops. Roll out across a team with shared playbooks and progress.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified & CPD-accredited',
    body: 'Learners earn a certificate and CPD points they can show — recognised across sectors and easy to evidence.',
  },
]

const trustLogos = ['Northwind', 'Brightline', 'Meridian', 'Foxglove', 'Aria Health', 'Cedar & Co']

const faqs = [
  {
    title: 'Are the courses really accessible?',
    content:
      'Yes — accessibility is the whole point. Videos are captioned and transcribed, the interface is fully keyboard-operable and screen-reader tested, colour contrast meets WCAG 2.2 AA, and we provide adjustments on request. If anything is ever a barrier, we will fix it.',
  },
  {
    title: 'Do learners get a certificate?',
    content:
      'Every course includes a certificate of completion and CPD points. Certificates are easy to download, verify, and add to a professional profile.',
  },
  {
    title: 'Can we train a whole team?',
    content:
      'Absolutely. Choose self-paced licences for flexibility, live cohorts for shared momentum, or a facilitated team workshop run on your own content. Volume pricing applies from five seats.',
  },
  {
    title: 'How long do we have access?',
    content:
      'Self-paced courses come with lifetime access, including future updates. Live cohorts and workshops are scheduled with your team and include all materials to keep.',
  },
]

export function HomePage() {
  const reduced = useReducedMotion()
  const featured = courses.slice(0, 3)

  const fadeUp = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.5 },
      }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-heading">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(60% 60% at 80% 0%, #f6e2da 0%, rgba(246,226,218,0) 60%), radial-gradient(50% 50% at 0% 30%, #d6e8e3 0%, rgba(214,232,227,0) 55%)',
          }}
        />
        <div className="container-pad grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <motion.div {...(reduced ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 } })}>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">
              <Accessibility width={16} height={16} aria-hidden="true" />
              Inclusion you can practise, not just promise
            </p>
            <h1 id="hero-heading" className="text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Accessible training for genuinely inclusive workplaces
            </h1>
            <p className="mt-5 max-w-prose2 text-lg leading-relaxed text-ink-soft">
              Inclura turns good intentions into everyday habits. Practical, certified courses on
              accessibility, inclusive leadership, neurodiversity, and bias — built accessible by
              default, for everyone on your team.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/courses" className="btn-primary">
                Browse courses
                <ArrowRight width={18} height={18} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn-secondary">
                <PlayCircle width={18} height={18} aria-hidden="true" />
                Why Inclura
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-ink-soft">
              <Stars rating={4.8} />
              <span>from 1,900+ verified learners</span>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            {...(reduced ? {} : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.6, delay: 0.1 } })}
          >
            <div className="rounded-xl2 border border-ink/10 bg-cream-card p-5 shadow-lift">
              <div
                className="aspect-[4/3] rounded-xl"
                aria-hidden="true"
                style={{
                  background:
                    'linear-gradient(135deg, #eef5f3 0%, #a9d0c6 100%)',
                }}
              >
                <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
                  <circle cx="120" cy="110" r="60" fill="#2f7568" opacity="0.85" />
                  <circle cx="290" cy="200" r="80" fill="#bf5a34" opacity="0.55" />
                  <g>
                    <circle cx="200" cy="150" r="38" fill="#fff" />
                    <circle cx="200" cy="126" r="12" fill="#2f7568" />
                    <path d="M176 182c0-14 11-24 24-24s24 10 24 24v6h-48z" fill="#2f7568" />
                  </g>
                </svg>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-ink">Accessible by Design</p>
                  <p className="text-sm text-ink-muted">Foundational · 6 hours</p>
                </div>
                <Stars rating={4.9} />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 hidden rounded-xl2 border border-ink/10 bg-cream-card px-4 py-3 shadow-soft sm:block">
              <p className="text-2xl font-semibold text-ink">120k+</p>
              <p className="text-xs text-ink-muted">learners trained</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust bar */}
      <section aria-label="Trusted by" className="border-y border-ink/10 bg-cream-deep">
        <div className="container-pad py-8">
          <p className="mb-5 text-center text-sm font-medium uppercase tracking-wide text-ink-muted">
            Trusted by inclusive teams at
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustLogos.map((name) => (
              <li key={name} className="font-display text-lg font-semibold text-ink/55">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Key statistics" className="container-pad py-12">
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl2 border border-ink/10 bg-cream-card p-5 text-center shadow-soft">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-3xl font-semibold text-clay-600">{s.value}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Featured */}
      <section aria-labelledby="featured-heading" className="container-pad py-12">
        <motion.div {...fadeUp} className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="text-3xl font-semibold text-ink">
              Featured programmes
            </h2>
            <p className="mt-2 max-w-prose2 text-ink-soft">
              Start where it matters most. Each course is practical, certified, and accessible from
              the first lesson.
            </p>
          </div>
          <Link to="/courses" className="link-underline text-sm font-semibold text-clay-700">
            View all courses
          </Link>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course, i) => (
            <motion.div key={course.slug} {...fadeUp} transition={reduced ? undefined : { duration: 0.5, delay: i * 0.08 }}>
              <CourseCard course={course} index={i} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-heading" className="bg-cream-deep">
        <div className="container-pad py-16">
          <motion.h2 {...fadeUp} id="benefits-heading" className="text-3xl font-semibold text-ink">
            Why teams choose Inclura
          </motion.h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {benefits.map((b) => (
              <motion.div
                key={b.title}
                {...fadeUp}
                className="flex gap-4 rounded-xl2 border border-ink/10 bg-cream-card p-6 shadow-soft"
              >
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <b.icon width={22} height={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{b.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section aria-label="What learners say" className="container-pad py-16">
        <motion.figure
          {...fadeUp}
          className="mx-auto max-w-3xl rounded-xl2 border border-ink/10 bg-cream-card p-8 text-center shadow-soft sm:p-12"
        >
          <Quote width={36} height={36} className="mx-auto text-clay-300" aria-hidden="true" />
          <blockquote className="mt-4">
            <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">
              “Inclura is the first training our team actually finished — and then kept talking
              about. The accessibility work is exceptional, and the lessons stuck.”
            </p>
          </blockquote>
          <figcaption className="mt-6 text-sm text-ink-soft">
            <span className="font-semibold text-ink">Rachel Adeyemi</span> · Head of People,
            Brightline
          </figcaption>
        </motion.figure>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="bg-cream-deep">
        <div className="container-pad grid gap-10 py-16 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="faq-heading" className="text-3xl font-semibold text-ink">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-ink-soft">
              Can’t find what you need?{' '}
              <Link to="/about#contact" className="link-underline font-semibold text-clay-700">
                Talk to our team
              </Link>
              .
            </p>
          </div>
          <Accordion items={faqs} defaultOpen={0} />
        </div>
      </section>

      {/* Newsletter */}
      <section aria-labelledby="newsletter-heading" className="container-pad py-16">
        <div className="mx-auto max-w-2xl rounded-xl2 border border-ink/10 bg-clay-50 p-8 text-center shadow-soft sm:p-10">
          <h2 id="newsletter-heading" className="text-2xl font-semibold text-ink">
            Inclusion ideas, monthly
          </h2>
          <p className="mx-auto mt-2 max-w-prose2 text-ink-soft">
            Practical tips, new courses, and free resources. No spam, unsubscribe any time.
          </p>
          <div className="mx-auto mt-6 max-w-lg text-left">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  )
}
