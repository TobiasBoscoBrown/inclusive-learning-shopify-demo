export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="9" fill="#bf5a34" />
        <path
          d="M16 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-5 9.5C11 15 13.2 14 16 14s5 1 5 2.5V25h-3v-7c0-.6-.9-1-2-1s-2 .4-2 1v7h-3v-8.5Z"
          fill="#faf6f0"
        />
      </svg>
      <span className="font-display text-xl font-600 font-semibold tracking-tight text-ink">
        Inclura
      </span>
    </span>
  )
}
