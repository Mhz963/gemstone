import React from 'react'
import { motion } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import ClosedNotice from './components/ClosedNotice'
import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import MediaSection from './components/MediaSection'
import DesignTools from './components/DesignTools'
import GemstoneCategories from './components/GemstoneCategories'
import JewelryCollections from './components/JewelryCollections'
import Provenance from './components/Provenance'
import Gemological from './components/Gemological'
import InstagramSection from './components/InstagramSection'
import Articles from './components/Articles'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import CartSidebar from './components/CartSidebar'
import './App.css'

function App() {
  return (
    <CartProvider>
      <div className="App">
        <ClosedNotice />
        <TopBar />
        <Header />
        <CartSidebar />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Hero />
          <MediaSection />
          <DesignTools />
          <GemstoneCategories />
          <JewelryCollections />
          <Provenance />
          <Gemological />
          <InstagramSection />
          <Articles />
          <Testimonials />
        </motion.main>
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
