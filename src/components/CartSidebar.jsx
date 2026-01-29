import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import './CartSidebar.css'

const CartSidebar = () => {
  const { isOpen, closeCart, items, getTotal } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            className="cart-sidebar"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ type: "spring", damping: 25 }}
          >
            <div className="cart-header">
              <h2>Your Cart</h2>
              <button className="close-cart" onClick={() => setIsOpen(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="cart-content">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <i className="fas fa-shopping-cart"></i>
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div className="cart-items">
                  {items.map((item, index) => (
                    <div key={index} className="cart-item">
                      <p>{item.name || 'Item'}</p>
                      <p>${item.price || 0}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="cart-summary">
                <p className="cart-subtotal">Sub Total: US${getTotal().toFixed(2)}</p>
                <button className="checkout-btn" disabled={items.length === 0}>
                  checkout
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default CartSidebar
