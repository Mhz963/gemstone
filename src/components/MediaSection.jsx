import React from 'react'
import { motion } from 'framer-motion'
import './MediaSection.css'

const MediaSection = () => {
  const mediaItems = [
    {
      text: "How the Rare Gemstone Company's Provenance blockchain changes the game in fine jewelry"
    },
    {
      text: "Inside the Rare Gemstone Company's Design your own jewelry that's reshaping experiences"
    }
  ]

  return (
    <section className="media-section">
      <div className="container">
        <motion.h3 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          AIRED ON
        </motion.h3>
        <div className="media-items">
          {mediaItems.map((item, index) => (
            <motion.div
              key={index}
              className="media-item card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MediaSection
