import { motion } from 'framer-motion';
import { FaAward, FaExternalLinkAlt, FaBuilding } from 'react-icons/fa';
import './Achievements.css';

export const achievements = [
  {
    id: 1,
    title: 'Machine Learning Certification Program',
    org: 'IIT (DU), EDGE, BCC',
    date: 'Certified',
    link: '#',
  },
  {
    id: 2,
    title: 'Certified AI/ML Professional Specialization',
    org: 'Stanford University Online, Coursera',
    date: 'Certified',
    link: '#',
  },
  {
    id: 3,
    title: 'AWS Practitioner Challenge Certification',
    org: 'Amazon, Udacity',
    date: 'Certified',
    link: '#',
  },
  {
    id: 4,
    title: 'AWS Cloud Solutions Architect',
    org: 'Coursera',
    date: 'Certified',
    link: '#',
  },
  {
    id: 5,
    title: 'Data Analysis with Databricks',
    org: 'Databricks Academy',
    date: 'Certified',
    link: '#',
  },
  {
    id: 6,
    title: 'Introduction to Generative AI',
    org: 'Google LLC',
    date: 'Certified',
    link: '#',
  },
  {
    id: 7,
    title: 'Responsible AI: Applying AI Principles with Google Cloud',
    org: 'Google LLC',
    date: 'Certified',
    link: '#',
  },
  {
    id: 8,
    title: 'Introduction to Image Generation and Attention Mechanism',
    org: 'Google LLC',
    date: 'Certified',
    link: '#',
  },
  {
    id: 9,
    title: 'Software Architecture & System Design',
    org: 'ScholarHat',
    date: 'Certified',
    link: '#',
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Certifications & Achievements</h2>
        
        <div className="achievements-grid">
          {achievements.map((item, index) => (
            <motion.div 
              key={item.id}
              className="achievement-card glass-panel"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transitionDelay={index * 0.1}
            >
              <div className="ach-icon-wrapper">
                <FaAward />
              </div>
              
              <div className="ach-content">
                <h3 className="ach-title">{item.title}</h3>
                <div className="ach-org">
                  <FaBuilding className="inline-icon" /> {item.org}
                </div>
                <div className="ach-date">{item.date}</div>
              </div>
              
              <a href={item.link} className="ach-link-btn" target="_blank" rel="noreferrer">
                <span>View Credential</span>
                <FaExternalLinkAlt />
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
