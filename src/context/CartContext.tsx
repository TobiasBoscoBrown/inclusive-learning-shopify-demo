import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'

export interface CartItem {
  slug: string
  title: string
  price: number
  format: string
  accent: 'clay' | 'teal'
  quantity: number
}

interface CartState {
  items: CartItem[]
}

type Action =
  | { type: 'ADD'; item: Omit<CartItem, 'quantity'>; quantity?: number }
  | { type: 'REMOVE'; slug: string }
  | { type: 'SET_QTY'; slug: string; quantity: number }
  | { type: 'CLEAR' }

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.slug === action.item.slug)
      const add = action.quantity ?? 1
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.slug === action.item.slug ? { ...i, quantity: i.quantity + add } : i,
          ),
        }
      }
      return { items: [...state.items, { ...action.item, quantity: add }] }
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.slug !== action.slug) }
    case 'SET_QTY':
      return {
        items: state.items
          .map((i) => (i.slug === action.slug ? { ...i, quantity: Math.max(1, action.quantity) } : i))
          .filter((i) => i.quantity > 0),
      }
    case 'CLEAR':
      return { items: [] }
    default:
      return state
  }
}

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  isOpen: boolean
  announcement: string
  openCart: () => void
  closeCart: () => void
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  removeItem: (slug: string) => void
  setQuantity: (slug: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] })
  const [isOpen, setIsOpen] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    dispatch({ type: 'ADD', item, quantity })
    setAnnouncement(`${item.title} added to your cart.`)
    setIsOpen(true)
  }, [])

  const removeItem = useCallback((slug: string) => {
    const removed = state.items.find((i) => i.slug === slug)
    dispatch({ type: 'REMOVE', slug })
    if (removed) setAnnouncement(`${removed.title} removed from your cart.`)
  }, [state.items])

  const setQuantity = useCallback((slug: string, quantity: number) => {
    dispatch({ type: 'SET_QTY', slug, quantity })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
    setAnnouncement('Cart cleared.')
  }, [])

  const count = useMemo(() => state.items.reduce((n, i) => n + i.quantity, 0), [state.items])
  const subtotal = useMemo(
    () => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [state.items],
  )

  const value: CartContextValue = {
    items: state.items,
    count,
    subtotal,
    isOpen,
    announcement,
    openCart,
    closeCart,
    addItem,
    removeItem,
    setQuantity,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
