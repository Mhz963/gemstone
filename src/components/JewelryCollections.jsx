import React from 'react'
import { motion } from 'framer-motion'
import './JewelryCollections.css'

const JewelryCollections = () => {
  const collections = [
    {
      name: 'TANZANITE JEWELRY COLLECTION',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop'
    },
    {
      name: 'TSAVORITE JEWELRY COLLECTION',
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop'
    },
    {
      name: 'GEMSTONE JEWELRY COLLECTION',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop'
    }
  ]

  return (
    <section className="jewelry-collections">
      <div className="container">
        <motion.h2 
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Explore our unique jewelry
        </motion.h2>
        <div className="collections-grid">
          {collections.map((collection, index) => (
            <motion.div
              key={index}
              className="collection-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -15 }}
            >
              <div className="collection-image">
                <img src={collection.image} alt={collection.name} />
                <div className="collection-overlay">
                  <a href="#" className="collection-link">
                    Explore Collection <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              <h3>{collection.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default JewelryCollections
