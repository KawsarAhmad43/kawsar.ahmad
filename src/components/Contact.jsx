import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaLinkedin, FaGithub, FaGoogle, FaResearchgate, FaKaggle, FaCheckCircle, FaTimes } from 'react-icons/fa';
import './Contact.css';

const generalInfo = [
  {
    id: 'phone',
    icon: <FaPhoneAlt />,
    label: 'Phone',
    value: '+880 1877 437613',
    link: 'tel:+8801877437613'
  },
  {
    id: 'email',
    icon: <FaEnvelope />,
    label: 'Email',
    value: 'ahmad43.bu@gmail.com',
    link: 'mailto:ahmad43.bu@gmail.com'
  },
  {
    id: 'location',
    icon: <FaMapMarkerAlt />,
    label: 'Location',
    value: 'Dhaka, Bangladesh',
    link: 'https://maps.google.com/?q=Dhaka,Bangladesh'
  }
];

const socialProfiles = [
  {
    id: 'linkedin',
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    value: 'kawsar-ahmad-dev',
    link: 'https://www.linkedin.com/in/kawsar-ahmad-dev'
  },
  {
    id: 'github',
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'KawsarAhmad43',
    link: 'https://github.com/KawsarAhmad43'
  },
  {
    id: 'googledev',
    icon: <FaGoogle />,
    label: 'Google Developer',
    value: 'KawsarAhmad43',
    link: 'https://g.dev/KawsarAhmad43'
  },
  {
    id: 'researchgate',
    icon: <FaResearchgate />,
    label: 'ResearchGate',
    value: 'Md. Kawsar Ahmad',
    link: 'https://www.researchgate.net/profile/Md-Kawsar-Ahmad-2?ev=hdr_xprf'
  },
  {
    id: 'kaggle',
    icon: <FaKaggle />,
    label: 'Kaggle',
    value: 'kawsarahmad',
    link: 'https://www.kaggle.com/kawsarahmad'
  }
];

export default function Contact() {
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    if (window.__contact_auto_msg) {
      setFormData(prev => ({
        ...prev,
        subject: 'Hiring / Direct Message',
        message: window.__contact_auto_msg
      }));
      
      window.__contact_auto_msg = null; // Clear it to prevent multiple submissions
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formspree.io/f/moqbeyzz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setShowPopup(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        setTimeout(() => {
          setShowPopup(false);
        }, 4000); // Auto hide after 4 seconds
      } else {
        alert("Oops! There was a problem submitting your form.");
      }
    } catch (error) {
      alert("Oops! There was a network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-grid">
          {/* Left: General Info */}
          <div className="contact-info-cards">
            {generalInfo.map((info) => (
              <motion.a 
                href={info.link}
                target={info.id === 'location' ? "_blank" : "_self"}
                rel="noreferrer"
                key={info.id}
                className="contact-card glass-panel"
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="contact-icon">{info.icon}</div>
                <div className="contact-details">
                  <h4>{info.label}</h4>
                  <p>{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Middle: Contact Form */}
          <div className="contact-form-container glass-panel">
            <h3 className="form-title">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  placeholder="john@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required 
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required 
                  placeholder="Hello, I'd like to talk about..."
                ></textarea>
              </div>
              <button type="submit" className="btn-submit" disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <FaPaperPlane />
              </button>
            </form>
          </div>

          {/* Right: Social Profiles */}
          <div className="contact-info-cards">
            {socialProfiles.map((info) => (
              <motion.a 
                href={info.link}
                target="_blank"
                rel="noreferrer"
                key={info.id}
                className="contact-card glass-panel"
                whileHover={{ x: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="contact-icon">{info.icon}</div>
                <div className="contact-details">
                  <h4>{info.label}</h4>
                  <p>{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Success Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            className="contact-popup-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPopup(false)}
          >
            <motion.div 
              className="contact-popup-content glass-panel"
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="contact-popup-close" onClick={() => setShowPopup(false)}>
                <FaTimes />
              </button>
              <FaCheckCircle className="contact-popup-icon" />
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. Kawsar will get back to you shortly.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
