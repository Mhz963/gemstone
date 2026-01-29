import React from 'react'
import { motion } from 'framer-motion'
import './ClosedNotice.css'

const ClosedNotice = () => {
  return (
    <motion.div 
      className="closed-notice"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <p>We are currently closed. We will be Re-opening Last Week of November.</p>
        <div className="notice-links">
          <a href="#contact">Contact</a>
          <a href="#chat">Chat</a>
          <a href="#email">Email</a>
        </div>
      </div>
    </motion.div>
  )
}

export default ClosedNotice
