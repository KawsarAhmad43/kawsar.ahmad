import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaBriefcase, FaCalendarAlt, FaCheckCircle, FaProjectDiagram } from 'react-icons/fa';
import './Experience.css';

export const experiences = [
  {
    id: 'falcon',
    role: "Associate Manager & AI/ML Lead",
    company: "Falcon Communication Ltd.",
    date: "Nov 2026 - Present",
    isActive: true,
    desc: "Leading AI/ML engineering initiatives, applied machine learning pipelines, and cross-functional technical delivery.",
    logo: "F",
    keyPoints: [
      "Leading the AI/ML engineering team to design and deploy production machine learning systems.",
      "Architecting scalable LLM, NLP, and predictive analytics workflows for enterprise operations.",
      "Managing cross-functional product delivery, sprint planning, and technical architecture.",
      "Establishing MLOps standards, model evaluation pipelines, and cloud deployment best practices."
    ],
    projects: [
      "Enterprise AI & Automation Platform",
      "Applied ML Analytics Pipeline"
    ]
  },
  {
    id: 'mediusware',
    role: "Senior Software Engineer",
    company: "Mediusware",
    date: "2024 - Nov 2026",
    desc: "Leading the development of highly scalable microservices and dynamic frontend architectures.",
    logo: "M", // Placeholder for company logo/initial
    keyPoints: [
      "Architected and deployed scalable microservices serving high traffic.",
      "Spearheaded migration to Next.js and TypeScript, reducing client bundle size.",
      "Optimized GraphQL and REST APIs with Redis caching to slash latency.",
      "Mentored junior engineers and enforced strict CI/CD pipelines."
    ],
    projects: [
      "Enterprise E-Commerce Platform Rewrite",
      "Internal AI Analytics Dashboard"
    ]
  },
  {
    id: 'nogor',
    role: "Software Engineer",
    company: "Nogor Solutions Ltd.",
    date: "2022 - 2024",
    desc: "Built and optimized React applications, improving performance metrics by 40%.",
    logo: "N",
    keyPoints: [
      "Developed interactive dashboards using React and Redux.",
      "Implemented complex data visualizations with D3.js and Recharts.",
      "Collaborated with UI/UX designers to implement pixel-perfect components.",
      "Integrated secure payment gateways and external third-party APIs."
    ],
    projects: [
      "Fintech Admin Portal",
      "Educational LMS Platform"
    ]
  },
  {
    id: 'onix',
    role: "Junior Software Engineer",
    company: "Onix Computers system",
    date: "2021 - 2022",
    desc: "Developed full-stack web applications and managed database schemas.",
    logo: "O",
    keyPoints: [
      "Built responsive frontend interfaces using React and Tailwind CSS.",
      "Created RESTful backend services using Node.js and Express.",
      "Maintained PostgreSQL databases and wrote complex SQL queries.",
      "Participated in Agile sprints and daily stand-ups."
    ],
    projects: [
      "Inventory Management System",
      "Customer Support Ticketing App"
    ]
  }
];

export default function Experience() {
  const [selectedExp, setSelectedExp] = useState(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedExp) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedExp]);

  return (
    <section id="experience" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Professional Experience</h2>
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id || index} 
              className={`experience-card glass-panel ${exp.isActive ? 'experience-card-active' : ''}`}
              whileHover={{ y: -5, scale: 1.01 }}
              onClick={() => setSelectedExp(exp)}
            >
              <div className="exp-card-header">
                <div className="exp-logo-placeholder">{exp.logo}</div>
                <div className="exp-header-text">
                  <h3 className="exp-role">{exp.role}</h3>
                  <h4 className="exp-company"><FaBriefcase className="inline-icon" /> {exp.company}</h4>
                </div>
                <div className="exp-date-group">
                  {exp.isActive && (
                    <span className="exp-active-badge">
                      <span className="exp-active-dot" aria-hidden="true"></span>
                      Active
                    </span>
                  )}
                  <div className="exp-date"><FaCalendarAlt className="inline-icon" /> {exp.date}</div>
                </div>
              </div>
              <p className="exp-desc-short">{exp.desc}</p>
              <button className="btn-view-details">View Details</button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Experience Details Modal */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div 
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExp(null)}
          >
            <motion.div 
              className="modal-content glass-panel"
              initial={{ y: 100, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedExp(null)}>
                <FaTimes />
              </button>
              
              <div className="modal-header">
                <div className="modal-logo">{selectedExp.logo}</div>
                <div>
                  <h2 className="modal-title">{selectedExp.role}</h2>
                  <h3 className="modal-subtitle">{selectedExp.company} • {selectedExp.date}</h3>
                </div>
              </div>

              <div className="modal-body">
                <div className="modal-section">
                  <h4><FaCheckCircle className="inline-icon text-primary" /> Key Achievements & Responsibilities</h4>
                  <ul className="modal-list">
                    {selectedExp.keyPoints.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section">
                  <h4><FaProjectDiagram className="inline-icon text-secondary" /> Key Projects</h4>
                  <div className="modal-projects">
                    {selectedExp.projects.map((proj, idx) => (
                      <span key={idx} className="modal-project-tag">{proj}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
