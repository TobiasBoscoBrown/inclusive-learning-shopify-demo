import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { formatPrice } from '../lib/format'

export function CartDrawer() {
  const { isOpen, closeCart, items, subtotal, count, setQuantity, removeItem, clearCart } = useCart()
  const panelRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useFocusTrap(panelRef, isOpen, closeCart)

  const t = reduced ? { duration: 0 } : { type: 'tween' as const, duration: 0.28 }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50" role="presentation">
          <motion.div
            className="absolute inset-0 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={t}
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-heading"
            tabIndex={-1}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-lift outline-none"
            initial={{ x: reduced ? 0 : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: reduced ? 0 : '100%' }}
            transition={t}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <h2 id="cart-heading" className="flex items-center gap-2 text-lg font-semibold text-ink">
                <ShoppingBag width={20} height={20} aria-hidden="true" />
                Your cart
                <span className="text-sm font-normal text-ink-muted">
                  ({count} {count === 1 ? 'item' : 'items'})
                </span>
              </h2>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-full p-2 text-ink-soft transition-colors hover:bg-cream-deep"
                aria-label="Close cart"
              >
                <X width={20} height={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <ShoppingBag width={40} height={40} className="text-ink-muted/50" aria-hidden="true" />
                  <p className="text-ink-soft">Your cart is empty.</p>
                  <Link to="/courses" onClick={closeCart} className="btn-secondary">
                    Browse courses
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-4">
                  {items.map((item) => (
                    <li key={item.slug} className="flex gap-3 rounded-xl2 border border-ink/10 bg-cream-card p-3">
                      <div
                        className={`mt-0.5 h-12 w-12 flex-shrink-0 rounded-lg ${
                          item.accent === 'clay' ? 'bg-clay-100' : 'bg-teal-100'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/courses/${item.slug}`}
                          onClick={closeCart}
                          className="block truncate font-semibold text-ink hover:text-clay-600"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-ink-muted">{item.format}</p>
                        <p className="mt-1 font-semibold text-ink">{formatPrice(item.price)}</p>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-ink/15">
                            <button
                              type="button"
                              onClick={() => setQuantity(item.slug, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="rounded-l-full p-1.5 text-ink-soft transition-colors hover:bg-cream-deep disabled:opacity-40"
                              aria-label={`Decrease quantity of ${item.title}`}
                            >
                              <Minus width={14} height={14} aria-hidden="true" />
                            </button>
                            <span
                              className="min-w-8 px-1 text-center text-sm font-semibold tabular-nums"
                              aria-label={`Quantity: ${item.quantity}`}
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQuantity(item.slug, item.quantity + 1)}
                              className="rounded-r-full p-1.5 text-ink-soft transition-colors hover:bg-cream-deep"
                              aria-label={`Increase quantity of ${item.title}`}
                            >
                              <Plus width={14} height={14} aria-hidden="true" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.slug)}
                            className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-clay-700 transition-colors hover:bg-clay-50"
                            aria-label={`Remove ${item.title} from cart`}
                          >
                            <Trash2 width={14} height={14} aria-hidden="true" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-ink/10 px-5 py-4">
                <div className="mb-1 flex items-center justify-between text-sm text-ink-soft">
                  <span>Subtotal</span>
                  <span className="text-lg font-semibold text-ink">{formatPrice(subtotal)}</span>
                </div>
                <p className="mb-3 text-xs text-ink-muted">
                  Taxes calculated at checkout. Team licences available.
                </p>
                <button type="button" className="btn-primary w-full" onClick={() => alert('This is a demo storefront — checkout is not connected.')}>
                  Checkout
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-2 w-full rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-cream-deep"
                >
                  Clear cart
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
