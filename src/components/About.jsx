import { motion } from 'framer-motion';
import {
  FaLaptopCode,
  FaServer,
  FaCloud,
  FaPalette,
  FaCheckDouble,
  FaFileAlt,
  FaArrowRight,
  FaAward,
  FaMapMarkerAlt,
  FaGraduationCap
} from 'react-icons/fa';
import './About.css';

const stats = [
  { value: '5+', label: 'Years of Experience', detail: 'Production web systems' },
  { value: '25+', label: 'Shipped Projects', detail: 'End-to-end full-stack' },
  { value: '40%', label: 'Performance Boost', detail: 'Optimized Core Web Vitals' },
  { value: '99.9%', label: 'System Uptime', detail: 'Scalable microservices' },
];

const pillars = [
  {
    icon: <FaLaptopCode />,
    title: 'Frontend Architecture',
    desc: 'Crafting responsive, ultra-fast web apps using React 19, Next.js, TypeScript, and Three.js with deep attention to rendering performance and accessibility.'
  },
  {
    icon: <FaServer />,
    title: 'Scalable Backend & APIs',
    desc: 'Engineering resilient microservices and distributed REST/GraphQL APIs with Node.js, Python, Redis caching, and relational / NoSQL database modeling.'
  },
  {
    icon: <FaCloud />,
    title: 'DevOps & Cloud Delivery',
    desc: 'Streamlining CI/CD pipelines, Docker containerization, cloud deployments on AWS and Vercel with zero-downtime release strategies.'
  },
  {
    icon: <FaPalette />,
    title: 'UI/UX & Design Engineering',
    desc: 'Translating design tokens into fluid, interactive experiences with liquid glassmorphism, Framer Motion micro-interactions, and design systems.'
  }
];

const philosophies = [
  {
    title: "Code as Craftsmanship",
    desc: "Writing maintainable, self-documenting code with comprehensive test suites, modular patterns, and clean architecture."
  },
  {
    title: "User-First Engineering",
    desc: "Balancing complex algorithmic efficiency with intuitive human-centric UX that delights users and reduces cognitive load."
  },
  {
    title: "Applied AI & Innovation",
    desc: "Actively incorporating generative AI workflows and intelligent agent integrations to solve modern operational challenges."
  }
];

export default function About({ onNavigate }) {
  return (
    <section id="about" className="about-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="about-container"
      >
        {/* Header Badge & Title */}
        <div className="about-header-group">

          <h2 className="section-title">About Me</h2>
          <p className="about-subtitle">
            Senior Software Engineer bridging robust backend systems with cutting-edge, interactive frontend experiences.
          </p>
        </div>

        {/* Top Bio + Quick Details Card */}
        <div className="about-hero-grid">
          <div className="about-bio-panel glass-panel">
            <h3 className="bio-greeting">
              Hello! I'm <span className="highlight">Kawsar Ahmad</span>.
            </h3>
            <p className="bio-lead">
              A dedicated Software Engineer and Full-Stack Architect with over 5 years of industry experience turning intricate product requirements into elegant, high-impact digital solutions.
            </p>
            <p className="bio-body">
              My engineering journey is rooted in building reliable, fault-tolerant web applications. Having led frontend migrations to Next.js and optimized distributed APIs in Node.js and Python, I bring a holistic perspective to every project—from system architecture and database design to micro-animations and accessibility standards.
            </p>
            <p className="bio-body">
              Whether architecting real-time 3D web visualizations, optimizing Core Web Vitals, or integrating intelligent AI assistants, I strive for technical excellence and measurable user value.
            </p>
          </div>

          <div className="about-meta-panel glass-panel">
            <h4 className="meta-title">Quick Snapshot</h4>
            <div className="meta-list">
              <div className="meta-item">
                <FaMapMarkerAlt className="meta-icon" />
                <div>
                  <span className="meta-label">Location:</span>
                  <span className="meta-value">Dhaka, Bangladesh (Open to Remote)</span>
                </div>
              </div>
              <div className="meta-item">
                <FaGraduationCap className="meta-icon" />
                <div>
                  <span className="meta-label">Education:</span>
                  <span className="meta-value">B.Sc. in Computer Science & Engineering</span>
                </div>
              </div>
              <div className="meta-item">
                <FaAward className="meta-icon" />
                <div>
                  <span className="meta-label">Experience Level:</span>
                  <span className="meta-value">Senior / 5+ Years Professional</span>
                </div>
              </div>
              <div className="meta-item">
                <FaCheckDouble className="meta-icon" />
                <div>
                  <span className="meta-label">Availability:</span>
                  <span className="meta-value highlight-status">Open to New Opportunities</span>
                </div>
              </div>
            </div>

            {/* Direct CTA Buttons inside About */}
            <div className="about-cta-stack">
              <button
                className="btn btn-about-primary"
                onClick={() => onNavigate && onNavigate('cv')}
              >
                <FaFileAlt className="btn-icon" />
                <span>View My CV</span>
                <FaArrowRight className="btn-arrow" />
              </button>

              <button
                className="btn btn-about-ai"
                onClick={() => onNavigate && onNavigate('ai-chat')}
              >
                <img src="/Phini.jpg" alt="" className="about-phoenix-icon" />
                <span>Ask Phini</span>
              </button>
            </div>
          </div>
        </div>

        {/* Impact Numbers Grid */}
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="stat-card glass-panel"
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 350 }}
            >
              <div className="stat-number">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-detail">{stat.detail}</div>
            </motion.div>
          ))}
        </div>

        {/* Pillars / Core Specializations */}
        <div className="about-pillars-section">
          <h3 className="section-subheading">Core Areas of Expertise</h3>
          <div className="pillars-grid">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                className="pillar-card glass-panel"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="pillar-icon-wrapper">
                  {pillar.icon}
                </div>
                <h4 className="pillar-title">{pillar.title}</h4>
                <p className="pillar-desc">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Engineering Philosophies */}
        <div className="philosophy-section glass-panel">
          <h3 className="section-subheading" style={{ marginBottom: '1.5rem' }}>Engineering Principles & Values</h3>
          <div className="philosophy-grid">
            {philosophies.map((phil, idx) => (
              <div key={idx} className="philosophy-card">
                <div className="phil-number">0{idx + 1}</div>
                <h4 className="phil-title">{phil.title}</h4>
                <p className="phil-desc">{phil.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </motion.div>
    </section>
  );
}
