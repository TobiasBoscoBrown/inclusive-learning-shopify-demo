import { Link } from 'react-router-dom'
import { Clock, Award } from 'lucide-react'
import type { Course } from '../data/types'
import { CourseArt } from './CourseArt'
import { Stars } from './Stars'
import { formatPrice } from '../lib/format'

export function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-ink/10 bg-cream-card shadow-soft transition-shadow duration-200 hover:shadow-lift focus-within:shadow-lift">
      <Link
        to={`/courses/${course.slug}`}
        className="block focus-visible:outline-none"
        aria-label={`${course.title} — ${course.tagline}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <CourseArt
            topic={course.topic}
            seed={index + 1}
            alt={course.heroAlt}
            className="h-full w-full transition-transform duration-300 motion-reduce:transition-none group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 chip bg-cream-card/95 backdrop-blur">
            {course.topic}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
          <span className="rounded-full bg-cream-deep px-2.5 py-1">{course.level}</span>
          <span className="rounded-full bg-cream-deep px-2.5 py-1">{course.format}</span>
        </div>

        <h3 className="text-lg font-semibold leading-snug text-ink">
          <Link
            to={`/courses/${course.slug}`}
            className="after:absolute focus-visible:outline-none hover:text-clay-600"
          >
            {course.title}
          </Link>
        </h3>
        <p className="text-sm text-ink-soft">{course.tagline}</p>

        <div className="mt-1">
          <Stars rating={course.rating} count={course.reviewCount} />
        </div>

        <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
          <div className="flex items-center gap-1.5">
            <Clock width={14} height={14} aria-hidden="true" />
            <dt className="sr-only">Duration</dt>
            <dd>{course.durationHours} hours</dd>
          </div>
          {course.certificate && (
            <div className="flex items-center gap-1.5">
              <Award width={14} height={14} aria-hidden="true" />
              <dt className="sr-only">Certification</dt>
              <dd>Certificate</dd>
            </div>
          )}
        </dl>

        <div className="mt-auto flex items-end justify-between pt-3">
          <p className="flex items-baseline gap-2">
            <span className="text-xl font-semibold text-ink">{formatPrice(course.price)}</span>
            {course.compareAt && (
              <span className="text-sm text-ink-muted line-through">
                <span className="sr-only">Was </span>
                {formatPrice(course.compareAt)}
              </span>
            )}
          </p>
          <span
            aria-hidden="true"
            className="text-sm font-semibold text-clay-600 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          >
            View course →
          </span>
        </div>
      </div>
    </article>
  )
}
