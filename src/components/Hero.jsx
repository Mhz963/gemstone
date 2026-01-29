import React from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="hero-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop" 
          alt="Gemstone background"
          className="hero-bg-image"
        />
      </div>
      <div className="container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Our Story
          </motion.h1>
          <motion.p 
            className="hero-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            The Rare Gemstone Company has been a leading miner and cutter of fine gemstones since 1974. 
            Based at the source of one of the world's most exciting gem producing areas we are in the 
            enviable position to be able to select out the very best rough crystals as they come out of the mines.
          </motion.p>
          <motion.p 
            className="hero-subtext"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            With almost half a century in the industry, in-house cutting center and master cutters, close 
            connections with mine owners in East Africa and long experience running colored stone mines, 
            we offer a vertically integrated service from the mine to the end consumer bypassing the 
            established old chain of distribution and its many built in markups. Our extensive network of 
            miners provide us with the opportunity to have first viewing and selection of all new strikes 
            and production from the mines.
          </motion.p>
          <motion.h2 
            className="hero-tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            Fine Gemstones are our Passion not just our Business
          </motion.h2>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
