import React from 'react'
import { motion } from 'framer-motion'
import './Provenance.css'

const Provenance = () => {
  return (
    <section className="provenance-section">
      <div className="container">
        <motion.h2 
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          From the Mouth of the Mine to You
        </motion.h2>
        <motion.p 
          className="section-description"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          This rare, beautiful gemstone has experienced a unique journey from the wilds of Africa to its eventual owner. 
          We catalog this journey from the mouth of the mine to the far reaches of the earth where it finds it way into 
          the hands of its eventual owner.
        </motion.p>
        <motion.div 
          className="video-container"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="video-placeholder">
            <img 
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&h=675&fit=crop" 
              alt="Provenance video"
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

export default Provenance
