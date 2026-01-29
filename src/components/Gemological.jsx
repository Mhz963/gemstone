import React from 'react'
import { motion } from 'framer-motion'
import './Gemological.css'

const Gemological = () => {
  return (
    <section className="gemological-section">
      <div className="container">
        <motion.h2 
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Gemological Professionalism
        </motion.h2>
        <motion.p 
          className="section-description"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your beautiful gemstone will be accompanied with world class professional gemological reports and provenance documentation.
        </motion.p>
        <motion.h3 
          className="subsection-heading"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Provenance - Track Your Gemstone Back to The Mine
        </motion.h3>
        <motion.p 
          className="section-description"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Our Proximity to the mines where our rare gemstones are unearthed and our unique and groundbreaking blockchain 
          system allow us to provide each gemstone with its full Provenance
        </motion.p>
        <motion.div 
          className="video-container"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="video-placeholder">
            <img 
              src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&h=675&fit=crop" 
              alt="Gemological video"
            />
            <div className="play-button">
              <i className="fas fa-play"></i>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Gemological
