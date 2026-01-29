import React from 'react'
import { motion } from 'framer-motion'
import './Footer.css'

const Footer = () => {
  const footerColumns = [
    {
      title: 'RARE GEMSTONES',
      links: [
        'Tanzanite', 'Fancy Tanzanite', 'Tsavorite', 'Tourmaline', 'Aquamarine',
        'Fancy Sapphire', 'Malaia Garnet', 'Rhodolite Garnet', 'Ruby',
        'African Spinel', 'Morganite', 'Dragon Garnet', 'Color Change Garnet', 'Other Rarities'
      ]
    },
    {
      title: 'CUSTOMER SERVICE',
      links: [
        'CONTACT US', 'GEM SEARCH REQUESTS', 'PRIVATE OWNER REGISTRATION',
        'AGENT LOGIN', '100 PERCENT REFUND GUARANTEE', 'PAYMENTS',
        'CUSTOMS & TAXES', 'PRIVACY POLICY'
      ]
    },
    {
      title: 'FINE JEWELRY',
      links: [
        'DESIGN YOUR OWN', 'CUSTOM BESPOKE JEWELRY', 'TANZANITE JEWELRY',
        'TSAVORITE JEWELRY', 'GEMSTONE JEWELRY'
      ]
    },
    {
      title: 'COMPANY',
      links: [
        'ABOUT THE COMPANY', 'WHY CHOOSE US', 'TESTIMONIALS', 'COMPANY POLICIES'
      ]
    }
  ]

  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-content">
          {footerColumns.map((column, index) => (
            <motion.div
              key={index}
              className="footer-column"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
          <motion.div
            className="footer-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4>BECOME A MEMBER</h4>
            <a href="#" className="footer-link">WHY BE A MEMBER?</a>
            <h4 style={{ marginTop: '30px' }}>FOLLOW US</h4>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" aria-label="Pinterest"><i className="fab fa-pinterest"></i></a>
            </div>
          </motion.div>
        </div>
        <div className="footer-bottom">
          <div className="footer-contact">
            <motion.div
              className="contact-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h5><i className="fas fa-phone"></i> PHONE</h5>
              <p>Call Us (Toll Free)</p>
              <ul>
                <li>USA : 1 888 281 3678</li>
                <li>Canada : 1 888 281 3678</li>
                <li>United Kingdom : 0800 368 6128</li>
                <li>Australia : 1 800 940 788</li>
              </ul>
              <p>Direct : +254 20 2641700</p>
              <p>Office Hours 9am to 5:30pm Monday to Friday</p>
            </motion.div>
            <motion.div
              className="contact-item"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h5><i className="fas fa-envelope"></i> EMAIL</h5>
              <p>Customer Service Dept</p>
              <a href="mailto:customerservice@theraregemstonecompany.com">
                customerservice@theraregemstonecompany.com
              </a>
              <p>Direct your questions about shipping, returns, payments and any other queries</p>
            </motion.div>
          </div>
          <motion.div
            className="footer-copyright"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>&copy; 2026 theraregemstonecompany</p>
            <div className="payment-methods">
              <i className="fab fa-cc-visa"></i>
              <i className="fab fa-cc-mastercard"></i>
              <i className="fab fa-cc-discover"></i>
              <i className="fab fa-cc-amex"></i>
              <i className="fab fa-cc-paypal"></i>
            </div>
            <p>49 Reviews</p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
