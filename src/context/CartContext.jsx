import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  function addToCart(product, quantity = 1) {
    if (product.stock < 1) return false
    let added = false
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id)
      const currentQuantity = existing ? existing.quantity : 0
      const nextQuantity = Math.min(product.stock, currentQuantity + quantity)
      if (nextQuantity === currentQuantity) return items
      added = true
      if (existing) return items.map((item) => item.id === product.id ? { ...item, quantity: nextQuantity } : item)
      return [...items, { ...product, quantity: nextQuantity }]
    })
    return added
  }

  function changeQuantity(productId, amount) {
    setCartItems((items) => items.map((item) => {
      if (item.id !== productId) return item
      return { ...item, quantity: Math.max(1, Math.min(item.stock, item.quantity + amount)) }
    }))
  }

  function removeFromCart(productId) {
    setCartItems((items) => items.filter((item) => item.id !== productId))
  }

  function clearCart() {
    setCartItems([])
  }

  let itemCount = 0
  let subtotal = 0
  for (const item of cartItems) {
    itemCount += item.quantity
    subtotal += item.price * item.quantity
  }
  const delivery = subtotal === 0 || subtotal >= 500 ? 0 : 40
  const total = subtotal + delivery

  return <CartContext.Provider value={{ cartItems, itemCount, subtotal, delivery, total, addToCart, changeQuantity, removeFromCart, clearCart }}>{children}</CartContext.Provider>
}

// The cart hook is exported beside its provider so beginners can find both together.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext)
}
