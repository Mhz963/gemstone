import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Header.css'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  const menuItems = [
    {
      name: 'RARE GEMSTONES',
      submenu: [
        { title: 'Tanzanite', link: '#' },
        { title: 'Tsavorite', link: '#' },
        { title: 'Fancy Tanzanite', link: '#' },
        { title: 'Tourmaline', link: '#' },
        { title: 'Aquamarine', link: '#' },
        { title: 'Malaia Garnet', link: '#' },
        { title: 'Other Rarities', link: '#' },
        { title: 'Rhodolite Garnet', link: '#' },
        { title: 'Fancy Sapphire', link: '#' },
        { title: 'Ruby', link: '#' },
        { title: 'Spinel', link: '#' },
        { title: 'Morganite', link: '#' },
        { title: 'Dragon Garnet', link: '#' },
        { title: 'Color Change Garnet', link: '#' },
      ]
    },
    {
      name: 'FINE JEWELRY',
      submenu: [
        { title: 'Tanzanite Jewelry', link: '#' },
        { title: 'Tsavorite Jewelry', link: '#' },
        { title: 'Gemstone Jewelry', link: '#' },
        { title: 'The Designer', link: '#' },
      ]
    },
    {
      name: 'DESIGN YOUR OWN',
      submenu: [
        { title: 'Design Your Own Jewelry', link: '#' },
      ]
    },
    {
      name: 'CUSTOM BESPOKE DESIGN',
      submenu: [
        { title: 'Custom CAD Jewelry Design', link: '#' },
      ]
    },
    {
      name: 'LEARNING CENTER',
      submenu: [
        { title: 'Gemologist Written Articles', link: '#' },
        { title: 'Blog Articles', link: '#' },
      ]
    },
    {
      name: 'ABOUT THE COMPANY',
      submenu: [
        { title: 'About the Company', link: '#' },
        { title: 'In the Media', link: '#' },
        { title: 'Why Choose Us?', link: '#' },
        { title: 'Company Policies', link: '#' },
        { title: 'Testimonials', link: '#' },
      ]
    },
  ]

  return (
    <header className="main-header">
      <div className="container">
        <div className="header-content">
          <motion.div 
            className="logo"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200&h=60&fit=crop" 
              alt="The Rare Gemstone Company"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'block'
              }}
            />
            <span style={{display: 'none'}}>The Rare Gemstone Company</span>
          </motion.div>

          <nav className={`main-nav ${mobileMenuOpen ? 'active' : ''}`}>
            <ul className="nav-menu">
              {menuItems.map((item, index) => (
                <li 
                  key={index}
                  className="has-dropdown"
                  onMouseEnter={() => setActiveDropdown(index)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a href="#">
                    {item.name} <i className="fas fa-chevron-down"></i>
                  </a>
                  <AnimatePresence>
                    {activeDropdown === index && (
                      <motion.div
                        className="dropdown-menu"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="dropdown-content">
                          {item.submenu.map((sub, subIndex) => (
                            <div key={subIndex} className="dropdown-section">
                              <a href={sub.link}>{sub.title}</a>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href="#" className="header-link">WORLDWIDE SHIPPING</a>
            <a href="#" className="header-link">LOGIN / REGISTER</a>
            <button 
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
