import React from 'react'
import { motion } from 'framer-motion'
import './Articles.css'

const Articles = () => {
  const articles = [
    {
      title: "Color Change Garnet from Kenya - An Exciting New D...",
      excerpt: "A new discovery in the renowned Taita district of Kenya has taken the gem world by st...",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=300&fit=crop",
      link: "#"
    },
    {
      title: "African Rubies The Main Sources and How They Are M...",
      excerpt: "Some of the world's finest and rarest Rubies are now mined in Africa. The traditional...",
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=300&fit=crop",
      link: "#"
    },
    {
      title: "Tanzanite Mining – Large Scale or Small Scale and ...",
      excerpt: "There is a great deal of misinformation currently online regarding what \"ethical\" Tan...",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
      link: "#"
    },
    {
      title: "The Definitive Aquamarine Buying Guide",
      excerpt: "Everything you need to know about Aquamarine Gemstones. Learn all about this beautifu...",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=300&fit=crop",
      link: "#"
    }
  ]

  return (
    <section className="articles-section">
      <div className="container">
        <motion.h2 
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Latest Articles
        </motion.h2>
        <div className="articles-grid">
          {articles.map((article, index) => (
            <motion.article
              key={index}
              className="article-card card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="article-image">
                <img src={article.image} alt={article.title} />
                <div className="article-overlay"></div>
              </div>
              <div className="article-content">
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <a href={article.link} className="read-more-link">
                  Read More <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Articles
