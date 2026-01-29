import React from 'react'
import { motion } from 'framer-motion'
import './InstagramSection.css'

const InstagramSection = () => {
  const instagramPosts = [
    { id: 0, image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=400&fit=crop' },
    { id: 1, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop' },
    { id: 2, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop' },
    { id: 3, image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=400&fit=crop' },
    { id: 4, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop' },
    { id: 5, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop' }
  ]

  return (
    <section className="instagram-section">
      <div className="container">
        <motion.h2 
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Latest from Instagram
        </motion.h2>
        <div className="instagram-grid">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={post.id}
              className="instagram-item"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
            >
              <img src={post.image} alt={`Instagram post ${post.id + 1}`} />
              <div className="instagram-overlay">
                <i className="fab fa-instagram"></i>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default InstagramSection
