import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

// Sepetteki bir ürün satırı
export type CartItem = {
  id: string // varyant id'si (aynı varyant tekrar eklenince adet artar)
  name: string
  aroma: string
  size: string
  price: number // birim fiyat
  quantity: number
  image: string
}

type CartContextType = {
  items: CartItem[]
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: CartItem) => void
  updateQty: (id: string, delta: number) => void
  removeItem: (id: string) => void
  total: number
  count: number
}

const CartContext = createContext<CartContextType | null>(null)

// Başlangıçta bir örnek ürün (tasarımdaki "Sepet Dolu" gibi görünsün)
const initialItems: CartItem[] = [
  {
    id: 'ornek-collagen',
    name: 'COLLAGEN',
    aroma: 'Ahududu',
    size: '250g',
    price: 499,
    quantity: 1,
    image: '/img/products/whey.png',
  },
]

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const [isOpen, setIsOpen] = useState(false)

  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)

  // Ürün ekle: aynı varyant zaten varsa adedini artır, yoksa yeni satır ekle
  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.id === item.id)
      if (existing) {
        return prev.map((it) =>
          it.id === item.id
            ? { ...it, quantity: it.quantity + item.quantity }
            : it,
        )
      }
      return [...prev, item]
    })
  }

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? { ...it, quantity: Math.max(1, it.quantity + delta) }
          : it,
      ),
    )
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }

  // Toplam tutar ve toplam adet (türetilmiş değerler)
  const total = items.reduce((sum, it) => sum + it.price * it.quantity, 0)
  const count = items.reduce((sum, it) => sum + it.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addItem,
        updateQty,
        removeItem,
        total,
        count,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// Kolay kullanım için özel hook
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart, CartProvider içinde kullanılmalı')
  return ctx
}
