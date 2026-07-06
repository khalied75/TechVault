import { useCallback, useEffect, useMemo, useState } from 'react'
import { getProductById } from '../data/products.js'
import { CartContext } from './cartContextValue.js'

const STORAGE_KEY = 'techvault-cart'

function readInitialItems() {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)

    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialItems)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [checkoutSuccess, setCheckoutSuccess] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const enrichedItems = useMemo(
    () =>
      items
        .map((item) => {
          const product = getProductById(item.productId)

          if (!product) {
            return null
          }

          return {
            ...item,
            product,
            lineTotal: product.price * item.quantity,
          }
        })
        .filter(Boolean),
    [items],
  )

  const itemCount = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.quantity, 0),
    [enrichedItems],
  )

  const subtotal = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [enrichedItems],
  )

  const addItem = useCallback((productId) => {
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId)

      if (existing) {
        return current.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...current, { productId, quantity: 1 }]
    })

    setCheckoutSuccess('')
    setIsCartOpen(true)
  }, [])

  const removeItem = useCallback((productId) => {
    setItems((current) => current.filter((item) => item.productId !== productId))
  }, [])

  const updateQuantity = useCallback(
    (productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }

    setItems((current) =>
      current.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
    )
    },
    [removeItem],
  )

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const openCart = useCallback(() => {
    setIsCartOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setIsCartOpen(false)
  }, [])

  const openCheckout = useCallback(() => {
    if (!enrichedItems.length) {
      return
    }

    setCheckoutSuccess('')
    setIsCheckoutOpen(true)
  }, [enrichedItems.length])

  const closeCheckout = useCallback(() => {
    setIsCheckoutOpen(false)
  }, [])

  const completeCheckout = useCallback((customerName) => {
    clearCart()
    setIsCheckoutOpen(false)
    setIsCartOpen(false)
    setCheckoutSuccess(customerName ? `Order placed for ${customerName}.` : 'Order placed successfully.')
  }, [clearCart])

  const value = useMemo(
    () => ({
      items: enrichedItems,
      itemCount,
      subtotal,
      isCartOpen,
      isCheckoutOpen,
      checkoutSuccess,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      openCheckout,
      closeCheckout,
      completeCheckout,
    }),
    [
      enrichedItems,
      itemCount,
      subtotal,
      isCartOpen,
      isCheckoutOpen,
      checkoutSuccess,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      openCheckout,
      closeCheckout,
      completeCheckout,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
