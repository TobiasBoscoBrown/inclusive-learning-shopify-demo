import { useId, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export function NewsletterForm() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!valid) {
      setError('Please enter a valid email address, e.g. you@example.com.')
      return
    }
    setError('')
    setDone(true)
  }

  if (done) {
    return (
      <p
        className="flex items-center gap-2 rounded-xl2 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-700"
        role="status"
      >
        <CheckCircle2 width={18} height={18} aria-hidden="true" />
        Thanks — you are on the list. Check your inbox to confirm.
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex-1">
        <label htmlFor={id} className="field-label">
          Email address
        </label>
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          placeholder="you@example.com"
          className="field-input"
        />
        {error && (
          <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-clay-700">
            {error}
          </p>
        )}
      </div>
      <button type="submit" className="btn-primary sm:mt-[1.85rem]">
        Subscribe
      </button>
    </form>
  )
}
