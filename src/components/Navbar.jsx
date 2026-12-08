import { useState, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import {
  FaBars,
  FaTimes
} from 'react-icons/fa';
import './Navbar.css';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
  { id: 'cv', label: 'CV / Resume' },
];

export default function Navbar({ currentPage, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <motion.nav
        className="liquid-navbar"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="liquid-glass-highlight"></div>

        {/* Brand Logo */}
        <button
          className="navbar-brand"
          onClick={() => handleNavClick('home')}
          aria-label="Go to Home"
        >
        </button>

        {/* Desktop Navigation Links */}
        <LayoutGroup id="navbar-liquid">
          <div className="navbar-links">
            {navLinks.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  whileTap={{ scale: 0.96 }}
                >
                  <span className="nav-link-label">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="nav-active-bubble"
                      transition={{
                        type: 'spring',
                        stiffness: 280,
                        damping: 26,
                        mass: 0.85
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Phini Chat CTA */}
        <div className="navbar-actions">
          <button
            className={`ai-assistant-btn ${currentPage === 'ai-chat' ? 'active' : ''}`}
            onClick={() => handleNavClick('ai-chat')}
            aria-label="Open Phini Chat"
          >
            <span className="ai-btn-inner">
              <img src="/Phini.jpg" alt="" className="navbar-ai-icon" />
              <span className="ai-btn-text">Phini</span>
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-liquid-menu"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-links-container">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`mobile-link ${currentPage === item.id ? 'active' : ''}`}
                >
                  <span className="mobile-link-text">{item.label}</span>
                </button>
              ))}

              <div className="mobile-divider"></div>

              <button
                className={`mobile-ai-btn ${currentPage === 'ai-chat' ? 'active' : ''}`}
                onClick={() => handleNavClick('ai-chat')}
              >
                <img src="/Phini.jpg" alt="" className="navbar-ai-icon" />
                <span>Ask Phini</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
