import { Star } from 'lucide-react'

export function Stars({
  rating,
  count,
  size = 16,
}: {
  rating: number
  count?: number
  size?: number
}) {
  const rounded = Math.round(rating * 2) / 2
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => {
          const filled = i <= Math.floor(rounded)
          const half = !filled && i - 0.5 === rounded
          return (
            <Star
              key={i}
              width={size}
              height={size}
              className={
                filled || half ? 'fill-clay-400 text-clay-400' : 'fill-none text-ink-muted/40'
              }
              strokeWidth={1.5}
            />
          )
        })}
      </span>
      <span className="text-sm font-semibold text-ink">
        {rating.toFixed(1)}
        <span className="sr-only"> out of 5 stars</span>
      </span>
      {typeof count === 'number' && (
        <span className="text-sm text-ink-muted">({count.toLocaleString()})</span>
      )}
    </span>
  )
}
