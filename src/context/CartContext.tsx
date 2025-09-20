import React, { createContext, useContext, useMemo, useState } from 'react'

export type CartItem = {
  id: string
  name: string
  price: number
  image?: string
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  totalQty: number
  totalPrice: number
  addItem: (item: Omit<CartItem, 'quantity'>, qty?: number) => void
  updateQty: (id: string, qty: number) => void
  removeItem: (id: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)
const STORAGE_KEY = 'ec_cart'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as CartItem[]) : []
    } catch {
      return []
    }
  })

  const value = useMemo<CartContextValue>(() => {
    const totalQty = items.reduce((s, i) => s + i.quantity, 0)
    const totalPrice = items.reduce((s, i) => s + i.quantity * i.price, 0)

    function persist(next: CartItem[]) {
      setItems(next)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    }

    return {
      items,
      totalQty,
      totalPrice,
      addItem: (item, qty = 1) => {
        const existing = items.find((i) => i.id === item.id)
        if (existing) {
          persist(items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + qty } : i)))
        } else {
          persist([...items, { ...item, quantity: qty }])
        }
      },
      updateQty: (id, qty) => {
        if (qty <= 0) return persist(items.filter((i) => i.id !== id))
        persist(items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)))
      },
      removeItem: (id) => persist(items.filter((i) => i.id !== id)),
      clear: () => persist([]),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
