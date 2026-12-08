import { motion } from 'framer-motion';
import { FaFileAlt, FaProjectDiagram, FaArrowRight } from 'react-icons/fa';
import './Hero.css';

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >


          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Kawsar Ahmad</span>
          </h1>
          <h2 className="hero-subtitle">Senior Software Engineer & Full-Stack Architect</h2>
          <p className="hero-description">
            Engineering scalable microservices, intuitive modern user interfaces, and applied AI workflows.
            Blending solid architectural patterns with pixel-perfect liquid aesthetics.
          </p>

          <div className="hero-actions-stack">
            <div className="hero-cta-group">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate && onNavigate('projects')}
              >
                <FaProjectDiagram className="btn-cta-icon" />
                <span>View Projects</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary hero-cv-btn"
                onClick={() => onNavigate && onNavigate('cv')}
              >
                <FaFileAlt className="btn-cta-icon" />
                <span>View CV</span>
              </button>
            </div>

            <button
              type="button"
              className="hero-ask-trigger mt-5"
              onClick={() => onNavigate && onNavigate('ai-chat')}
            >
              <img src="/Phini.jpg" alt="" className="hero-ask-icon" />
              <span className="hero-ask-text">Ask Phini about projects, skills, CV or Anything</span>
              <span className="hero-ask-action">
                <FaArrowRight />
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      <div className="hero-image-container">
        <motion.div
          className="animated-container glass-panel"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Decorative glowing background behind the image */}
          <div className="glow-backdrop"></div>

          {/* Subtle floating animation on the container itself */}
          <img
            src="/kawsar-mascot.png"
            alt="Kawsar Ahmad"
            className="hero-image"
          />

          {/* Animated SVG Border or Glow ring */}
          <div className="animated-border"></div>
        </motion.div>
      </div>
    </section>
  );
}
