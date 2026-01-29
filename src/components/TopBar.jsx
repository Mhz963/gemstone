import React from 'react'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import './TopBar.css'

const TopBar = () => {
  const { openCart, getItemCount } = useCart()

  return (
    <motion.div 
      className="top-bar"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <div className="container">
        <div className="top-bar-left">
          <span>
            <i className="fas fa-shipping-fast"></i> 
            FREE WORLDWIDE SHIPPING & RETURNS
          </span>
          <span>
            <i className="fas fa-shield-alt"></i> 
            100% MONEY BACK GUARANTEE
          </span>
        </div>
        <div className="top-bar-right">
          <div className="user-menu">
            <span>Welcome</span>
            <span>Dashboard</span>
            <span>Logout</span>
          </div>
          <a href="#" className="cart-icon" onClick={(e) => { e.preventDefault(); openCart(); }}>
            <i className="fas fa-shopping-cart"></i> 
            <span className="cart-count">{getItemCount()}</span>
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default TopBar
