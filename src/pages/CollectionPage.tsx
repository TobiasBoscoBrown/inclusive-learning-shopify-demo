import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { courses, topics, levels } from '../data/courses'
import { CourseCard } from '../components/CourseCard'

type SortKey = 'popular' | 'rating' | 'price-asc' | 'price-desc'

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export function CollectionPage() {
  const [params, setParams] = useSearchParams()
  const topic = params.get('topic') ?? ''
  const level = params.get('level') ?? ''
  const sort = (params.get('sort') as SortKey) ?? 'popular'

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const toggleParam = (key: string, value: string) => {
    setParam(key, params.get(key) === value ? '' : value)
  }

  const filtered = useMemo(() => {
    let list = courses.filter((c) => {
      if (topic && c.topic !== topic) return false
      if (level && c.level !== level) return false
      return true
    })
    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'rating':
          return b.rating - a.rating
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        default:
          return b.learnerCount - a.learnerCount
      }
    })
    return list
  }, [topic, level, sort])

  const hasFilters = !!topic || !!level

  return (
    <>
      <section className="border-b border-ink/10 bg-cream-deep">
        <div className="container-pad py-12">
          <nav aria-label="Breadcrumb" className="mb-3 text-sm text-ink-muted">
            <ol className="flex gap-2">
              <li>Courses</li>
              {topic && (
                <>
                  <li aria-hidden="true">/</li>
                  <li className="text-ink">{topic}</li>
                </>
              )}
            </ol>
          </nav>
          <h1 className="text-4xl font-semibold text-ink">
            {topic || 'All courses'}
          </h1>
          <p className="mt-2 max-w-prose2 text-ink-soft">
            Browse our catalogue of accessible, certified training. Filter by topic and level to
            find the right fit for you or your team.
          </p>
        </div>
      </section>

      <div className="container-pad grid gap-10 py-10 lg:grid-cols-[260px_1fr]">
        {/* Filters */}
        <aside aria-label="Filter courses">
          <div className="lg:sticky lg:top-20">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                <SlidersHorizontal width={18} height={18} aria-hidden="true" />
                Filters
              </h2>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => setParams(sort !== 'popular' ? { sort } : {}, { replace: true })}
                  className="inline-flex items-center gap-1 text-sm font-medium text-clay-700 hover:underline"
                >
                  <X width={14} height={14} aria-hidden="true" />
                  Clear all
                </button>
              )}
            </div>

            <fieldset className="mb-6">
              <legend className="mb-2 text-sm font-semibold uppercase tracking-wide text-ink-muted">
                Topic
              </legend>
              <ul className="flex flex-wrap gap-2">
                {topics.map((t) => {
                  const active = topic === t
                  return (
                    <li key={t}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleParam('topic', t)}
                        className={`chip ${active ? 'chip-active' : 'hover:bg-cream-deep'}`}
                      >
                        {t}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold uppercase tracking-wide text-ink-muted">
                Level
              </legend>
              <ul className="flex flex-wrap gap-2">
                {levels.map((l) => {
                  const active = level === l
                  return (
                    <li key={l}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleParam('level', l)}
                        className={`chip ${active ? 'chip-active' : 'hover:bg-cream-deep'}`}
                      >
                        {l}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </fieldset>
          </div>
        </aside>

        {/* Results */}
        <section aria-label="Course results">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-ink-soft" aria-live="polite">
              Showing <span className="font-semibold text-ink">{filtered.length}</span>{' '}
              {filtered.length === 1 ? 'course' : 'courses'}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm font-medium text-ink-soft">
                Sort by
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setParam('sort', e.target.value)}
                className="rounded-full border border-ink/15 bg-cream-card px-4 py-2 text-sm font-medium text-ink"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl2 border border-dashed border-ink/20 bg-cream-card p-10 text-center">
              <p className="font-semibold text-ink">No courses match these filters.</p>
              <p className="mt-1 text-sm text-ink-soft">Try clearing a filter to see more.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((course, i) => (
                <CourseCard key={course.slug} course={course} index={i} />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
