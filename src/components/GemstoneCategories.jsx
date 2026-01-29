import React from 'react'
import { motion } from 'framer-motion'
import './GemstoneCategories.css'

const GemstoneCategories = () => {
  const gemstones = [
    { name: 'Tanzanite', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&h=300&fit=crop' },
    { name: 'TSAVORITE', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop' },
    { name: 'Fancy TANZANITE', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&h=300&fit=crop' },
    { name: 'TOURMALINE', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop' },
    { name: 'AQUAMARINE', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&h=300&fit=crop' },
    { name: 'MALAIA GARNET', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop' },
    { name: 'RHODOLITE GARNET', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&h=300&fit=crop' },
    { name: 'FANCY SAPPHIRE', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop' },
    { name: 'RUBY', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&h=300&fit=crop' },
    { name: 'Spinel', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop' },
    { name: 'Morganite', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&h=300&fit=crop' },
    { name: 'Dragon Garnet', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop' },
    { name: 'Color Change Garnet', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&h=300&fit=crop' },
    { name: 'OTHER RARITIES', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop' },
  ]

  return (
    <section className="gemstone-categories">
      <div className="container">
        <motion.h2 
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Explore our rare Gemstones
        </motion.h2>
        <div className="gemstone-grid">
          {gemstones.map((gem, index) => (
            <motion.div
              key={index}
              className="gemstone-item"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <div className="gemstone-image">
                <img src={gem.image} alt={gem.name} />
                <div className="gemstone-overlay">
                  <i className="fas fa-gem"></i>
                </div>
              </div>
              <h3>{gem.name}</h3>
            </motion.div>
          ))}
        </div>
        <motion.p 
          className="certification-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          All gems micro laser inscribed & professionally certified.
        </motion.p>
        <motion.a 
          href="#" 
          className="read-more-link"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
        >
          READ MORE
        </motion.a>
      </div>
    </section>
  )
}

export default GemstoneCategories
