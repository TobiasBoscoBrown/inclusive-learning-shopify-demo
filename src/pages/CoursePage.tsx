import { Link, useParams } from 'react-router-dom'
import {
  Check,
  Clock,
  Award,
  Users,
  BarChart3,
  Layers,
  ArrowLeft,
  ShoppingBag,
} from 'lucide-react'
import { courses, getCourse } from '../data/courses'
import { CourseArt } from '../components/CourseArt'
import { CourseCard } from '../components/CourseCard'
import { Stars } from '../components/Stars'
import { Accordion } from '../components/Accordion'
import { NotFoundPage } from './NotFoundPage'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'

export function CoursePage() {
  const { slug } = useParams()
  const course = slug ? getCourse(slug) : undefined
  const { addItem } = useCart()

  if (!course) return <NotFoundPage />

  const index = courses.findIndex((c) => c.slug === course.slug)
  const related = course.related
    .map((s) => getCourse(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .slice(0, 3)

  const totalMinutes = course.modules.reduce((n, m) => n + m.minutes, 0)
  const totalLessons = course.modules.reduce((n, m) => n + m.lessons.length, 0)

  const handleAdd = () =>
    addItem({
      slug: course.slug,
      title: course.title,
      price: course.price,
      format: course.format,
      accent: course.accent,
    })

  const facts = [
    { icon: BarChart3, label: 'Level', value: course.level },
    { icon: Clock, label: 'Duration', value: `${course.durationHours} hours` },
    { icon: Layers, label: 'Format', value: course.format },
    { icon: Users, label: 'Learners', value: course.learnerCount.toLocaleString() },
    { icon: Award, label: 'Certificate', value: `Yes · ${course.cpdPoints} CPD pts` },
  ]

  return (
    <>
      <div className="container-pad pt-8">
        <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
          <ArrowLeft width={16} height={16} aria-hidden="true" />
          Back to all courses
        </Link>
      </div>

      <article className="container-pad grid gap-10 py-8 lg:grid-cols-[1.5fr_1fr]">
        {/* Main column */}
        <div>
          {/* Hero / gallery */}
          <div className="overflow-hidden rounded-xl2 border border-ink/10 shadow-soft">
            <CourseArt
              topic={course.topic}
              seed={index + 1}
              alt={course.heroAlt}
              className="aspect-[16/9] w-full"
            />
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
              <span className="chip chip-active">{course.topic}</span>
              <span className="rounded-full bg-cream-deep px-2.5 py-1">{course.level}</span>
              <span className="rounded-full bg-cream-deep px-2.5 py-1">{course.format}</span>
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-ink">{course.title}</h1>
            <p className="mt-2 text-lg text-ink-soft">{course.tagline}</p>
            <div className="mt-3">
              <Stars rating={course.rating} count={course.reviewCount} />
            </div>
            <p className="mt-5 max-w-prose2 leading-relaxed text-ink-soft">{course.summary}</p>
          </div>

          {/* What you'll learn */}
          <section aria-labelledby="outcomes-heading" className="mt-10">
            <h2 id="outcomes-heading" className="text-2xl font-semibold text-ink">
              What you’ll be able to do
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.outcomes.map((o) => (
                <li key={o} className="flex gap-3 rounded-xl border border-ink/10 bg-cream-card p-4">
                  <Check width={20} height={20} className="mt-0.5 flex-shrink-0 text-teal-600" aria-hidden="true" />
                  <span className="text-sm text-ink-soft">{o}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Curriculum */}
          <section aria-labelledby="curriculum-heading" className="mt-10">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="curriculum-heading" className="text-2xl font-semibold text-ink">
                Curriculum
              </h2>
              <p className="text-sm text-ink-muted">
                {course.modules.length} modules · {totalLessons} lessons ·{' '}
                {Math.round(totalMinutes / 60)}h {totalMinutes % 60}m
              </p>
            </div>
            <Accordion
              defaultOpen={0}
              items={course.modules.map((m) => ({
                title: m.title,
                meta: `${m.lessons.length} lessons · ${m.minutes} min`,
                content: (
                  <ul className="flex flex-col gap-2">
                    {m.lessons.map((lesson) => (
                      <li key={lesson} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-clay-400" aria-hidden="true" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
          </section>

          {/* Instructor */}
          <section aria-labelledby="instructor-heading" className="mt-10">
            <h2 id="instructor-heading" className="text-2xl font-semibold text-ink">
              Your instructor
            </h2>
            <div className="mt-4 flex gap-4 rounded-xl2 border border-ink/10 bg-cream-card p-5">
              <span
                className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-clay-100 font-display text-xl font-semibold text-clay-700"
                aria-hidden="true"
              >
                {course.instructor.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </span>
              <div>
                <p className="font-semibold text-ink">{course.instructor.name}</p>
                <p className="text-sm text-clay-700">{course.instructor.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{course.instructor.bio}</p>
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section aria-labelledby="reviews-heading" className="mt-10">
            <div className="mb-4 flex items-center gap-3">
              <h2 id="reviews-heading" className="text-2xl font-semibold text-ink">
                Learner reviews
              </h2>
              <Stars rating={course.rating} count={course.reviewCount} />
            </div>
            <ul className="flex flex-col gap-4">
              {course.reviews.map((r) => (
                <li key={r.name} className="rounded-xl2 border border-ink/10 bg-cream-card p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-ink">{r.name}</p>
                      <p className="text-sm text-ink-muted">{r.role}</p>
                    </div>
                    <Stars rating={r.rating} size={14} />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">“{r.body}”</p>
                  <p className="mt-2 text-xs text-ink-muted">
                    <time dateTime={r.date}>
                      {new Date(r.date).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </time>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky purchase column */}
        <aside aria-label="Purchase">
          <div className="lg:sticky lg:top-20">
            <div className="rounded-xl2 border border-ink/10 bg-cream-card p-6 shadow-lift">
              <p className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-ink">{formatPrice(course.price)}</span>
                {course.compareAt && (
                  <span className="text-base text-ink-muted line-through">
                    <span className="sr-only">Was </span>
                    {formatPrice(course.compareAt)}
                  </span>
                )}
              </p>
              {course.compareAt && (
                <p className="mt-1 text-sm font-semibold text-teal-700">
                  Save {formatPrice(course.compareAt - course.price)} · limited offer
                </p>
              )}

              <button type="button" onClick={handleAdd} className="btn-primary mt-5 w-full">
                <ShoppingBag width={18} height={18} aria-hidden="true" />
                Add to cart
              </button>
              <p className="mt-3 text-center text-xs text-ink-muted">
                30-day money-back guarantee · Team licences available
              </p>

              <dl className="mt-6 divide-y divide-ink/10">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-center justify-between gap-3 py-3">
                    <dt className="flex items-center gap-2 text-sm text-ink-soft">
                      <f.icon width={16} height={16} aria-hidden="true" />
                      {f.label}
                    </dt>
                    <dd className="text-sm font-semibold text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 rounded-xl bg-teal-50 p-4">
                <p className="text-sm font-semibold text-teal-700">Included in every course</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {course.includes.map((inc) => (
                    <li key={inc} className="flex gap-2 text-sm text-ink-soft">
                      <Check width={16} height={16} className="mt-0.5 flex-shrink-0 text-teal-600" aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-cream-deep">
          <div className="container-pad py-14">
            <h2 id="related-heading" className="mb-6 text-2xl font-semibold text-ink">
              Learners also chose
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => {
                const ri = courses.findIndex((x) => x.slug === c.slug)
                return <CourseCard key={c.slug} course={c} index={ri} />
              })}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
