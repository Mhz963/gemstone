import React from 'react'
import { motion } from 'framer-motion'
import './DesignTools.css'

const DesignTools = () => {
  const tools = [
    {
      title: "Design your own",
      description: "Use our state-of-the-art Jewelry Design Wizard to match rare gemstones with setting styles in different metal colors. Complete your creation and our system will auto-calculate the price to custom make it for you.",
      buttonText: "GET STARTED NOW",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop"
    },
    {
      title: "Custom bespoke design",
      description: "A completely custom process where you work directly with our designers to create something entirely unique and bespoke.",
      buttonText: "GET STARTED NOW",
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=400&fit=crop"
    }
  ]

  return (
    <section className="design-tools-section">
      <div className="container">
        <div className="design-tools-grid">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              className="design-tool-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="tool-image">
                <img src={tool.image} alt={tool.title} />
                <div className="image-overlay"></div>
              </div>
              <div className="tool-content">
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
                <a href="#" className="btn-primary">{tool.buttonText}</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DesignTools
