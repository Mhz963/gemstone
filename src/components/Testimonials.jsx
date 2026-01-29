import React from 'react'
import { motion } from 'framer-motion'
import './Testimonials.css'

const Testimonials = () => {
  const mediaLogos = [
    'Empowered', 'ELLE', 'Vanity Fair', 'Forbes', 'USA Today', 'GQ', 'LA Weekly'
  ]

  const certifications = [
    { name: 'GIA', description: 'GEM-A ACCREDITED GEMOLOGISTS ON STAFF' },
    { name: 'GIA', description: '' },
    { name: 'GemA', description: '' }
  ]

  return (
    <section className="testimonials-section">
      <div className="container">
        <motion.h2 
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          See What Our Customers Are Saying
        </motion.h2>
        <motion.h3 
          className="subsection-heading"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We're the talk of the town
        </motion.h3>
        <motion.div 
          className="media-logos"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {mediaLogos.map((logo, index) => (
            <motion.div
              key={index}
              className="media-logo"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.1, color: 'var(--secondary-color)' }}
            >
              {logo}
            </motion.div>
          ))}
        </motion.div>
        <motion.div 
          className="certifications"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="cert-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <h4>{cert.name}</h4>
              {cert.description && <p>{cert.description}</p>}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
