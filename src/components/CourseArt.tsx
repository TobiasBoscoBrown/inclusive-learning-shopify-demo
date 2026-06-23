import { topics } from '../data/courses'
import type { Course } from '../data/types'

/**
 * Deterministic, lightweight inline SVG "course cover" art.
 * Avoids external image dependencies while still giving each course a
 * distinct, on-brand visual. Decorative by default (aria-hidden) because
 * the meaningful description is provided via the alt prop on the wrapper.
 */
const palettes: Record<Course['topic'], { a: string; b: string; c: string }> = {
  Accessibility: { a: '#2f7568', b: '#a9d0c6', c: '#eef5f3' },
  'Inclusive Leadership': { a: '#bf5a34', b: '#eec4b3', c: '#fbf2ee' },
  Neurodiversity: { a: '#235a50', b: '#74b1a3', c: '#eef5f3' },
  'Anti-Bias': { a: '#a44826', b: '#e29c82', c: '#fbf2ee' },
  Communication: { a: '#2f7568', b: '#d6e8e3', c: '#eef5f3' },
}

export function CourseArt({
  topic,
  seed,
  alt,
  className,
}: {
  topic: Course['topic']
  seed: number
  alt: string
  className?: string
}) {
  const p = palettes[topic]
  const idx = topics.indexOf(topic)
  const id = `g${seed}-${idx}`
  const rot = (seed * 37) % 360

  return (
    <div className={className} role="img" aria-label={alt}>
      <svg
        viewBox="0 0 400 300"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.c} />
            <stop offset="100%" stopColor={p.b} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        <g transform={`rotate(${rot} 200 150)`} opacity="0.9">
          <circle cx="110" cy="90" r="58" fill={p.a} opacity="0.85" />
          <circle cx="300" cy="210" r="84" fill={p.b} opacity="0.7" />
          <rect
            x="200"
            y="40"
            width="120"
            height="120"
            rx="28"
            fill={p.a}
            opacity="0.5"
            transform="rotate(18 260 100)"
          />
        </g>
        <g opacity="0.95">
          <circle cx="200" cy="150" r="34" fill="#ffffff" />
          <circle cx="200" cy="128" r="11" fill={p.a} />
          <path
            d="M178 178c0-13 10-22 22-22s22 9 22 22v6h-44z"
            fill={p.a}
          />
        </g>
      </svg>
    </div>
  )
}
