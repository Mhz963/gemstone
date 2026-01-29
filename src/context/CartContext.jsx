import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [items, setItems] = useState([])

  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)
  const toggleCart = () => setIsOpen(!isOpen)

  const addToCart = (item) => {
    setItems([...items, item])
  }

  const removeFromCart = (id) => {
    setItems(items.filter(item => item.id !== id))
  }

  const getTotal = () => {
    return items.reduce((total, item) => total + (item.price || 0), 0)
  }

  const getItemCount = () => items.length

  return (
    <CartContext.Provider
      value={{
        isOpen,
        items,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        removeFromCart,
        getTotal,
        getItemCount
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
