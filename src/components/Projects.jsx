import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaCheck, FaLayerGroup } from 'react-icons/fa';
import './Projects.css';

export const allProjects = [
  {
    id: 1,
    title: 'Hotelinking (App, API & AWS Integration)',
    category: 'Fullstack',
    description:
      'Global hotel management hub centralizing guest data, digitizing front-desk operations, and scaling cloud integrations via AWS services (Staff Augmentation).',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000',
    tags: ['AWS', 'Laravel', 'Vue.js', 'MySQL', 'Docker', 'REST API'],
    link: 'https://www.hotelinking.com/en/',
    github: '#',
    keyPoints: [
      'Managed and optimized AWS infrastructure for the Integration System, ensuring high availability, scalability, and fault tolerance.',
      'Acted as Integration Specialist (Staff Augmentation), implementing multi-property hotel integrations and resolving real-time production issues.',
      'Developed and maintained App and API features in PHP/Laravel with unit and feature testing for safe, reliable releases.',
      'Built scalable solutions across both cloud and local environments with Vue.js, Blade Templates, TailwindCSS, and MySQL.'
    ]
  },
  {
    id: 2,
    title: 'Carvu — Car Insurance Forgery & Damage AI',
    category: 'AI ML',
    description:
      'AI-powered automated Canadian car insurance forgery and physical damage assessment platform using YOLOv8/v11, VLMs, and historical claim analytics.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000',
    tags: ['Python 3.11', 'FastAPI', 'YOLOv8/v11', 'PyTorch', 'OpenCV', 'AWS S3'],
    link: '#',
    github: '#',
    keyPoints: [
      'Developed a computer vision pipeline using YOLOv8 and OpenCV to detect, localize, and segment vehicle damage and staged accident indicators.',
      'Architected a data analytics engine over Canadian government claim archives to correlate fraud against historical loss patterns.',
      'Built a multi-modal explainable AI workflow using VLMs to generate structured fraud reports with bounding-box evidence.',
      'Optimized OpenCV batching, PyTorch TensorRT inference, and Redis caching for near-instant claim scoring.'
    ]
  },
  {
    id: 3,
    title: 'Nexivent GraphRAG',
    category: 'AI ML',
    description:
      'Enterprise multi-tenant Knowledge Graph and Agentic RAG platform combining Neo4j, PostgreSQL CDC, LangGraph, and IBM Docling.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
    tags: ['Python 3.12', 'FastAPI', 'LangGraph', 'Neo4j', 'PostgreSQL', 'AWS S3'],
    link: '#',
    github: '#',
    keyPoints: [
      'Created a multi-agent LangGraph system with Cypher tools to ground agent outputs using Neo4j Knowledge Graph data.',
      'Built an event-driven CDC pipeline using PostgreSQL, Celery, and Redis to project data into Neo4j with sub-second latency.',
      'Architected a Hybrid GraphRAG pipeline with Neo4j, vector search, and Redis semantic caching to reduce LLM costs.',
      'Enforced zero-trust multi-tenant isolation using JWT-scoped queries, IBM Docling ingestion, and S3 webhooks.'
    ]
  },
  {
    id: 4,
    title: 'Housebrand AI',
    category: 'Fullstack',
    description:
      'Furniture marketplace connecting designers, manufacturers, and clients with RBAC dashboards, marketing campaigns, and event management.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'Vue.js', 'TailwindCSS', 'MySQL', 'Docker'],
    link: 'https://housebrands.com/',
    github: '#',
    keyPoints: [
      'Developed project management modules with dynamic role-based access control dashboards, task tracking, proposals, and invoices.',
      'Built Designer portfolio, Inspiration gallery, and centralized Event management with calendar views.',
      'Created an email marketing module supporting campaign scheduling, audience segmentation, and performance tracking.',
      'Optimized MySQL schemas, migrations, and Laravel queue workers inside Dockerized environments.'
    ]
  },
  {
    id: 5,
    title: 'Linktiva — AI Chrome Extension',
    category: 'Fullstack',
    description:
      'AI-powered Chrome extension automating digital marketing backlinking with OpenAI, Stripe team subscriptions, and Google Workspace APIs.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'React', 'OpenAI API', 'Stripe', 'Google APIs', 'Docker'],
    link: 'https://linktiva.com/',
    github: '#',
    keyPoints: [
      'Built Laravel backend APIs for Prompt Management, Plan & History Generation, Template modules, RBAC, and Admin Dashboard.',
      'Designed a platform-wide Automation module using Laravel job queues and OpenAI API for contextual anchor text generation.',
      'Implemented Stripe solo and team subscriptions (1, 5, 10 seats) with 7-day free trial, license control, and usage analytics.',
      'Integrated Google APIs to fetch, search, and update Google Sheets and Docs directly from the extension.'
    ]
  },
  {
    id: 6,
    title: 'FirstStep AI — Edge Compute System',
    category: 'Edge AI',
    description:
      'Autonomous agentic edge RAG system serving 100+ concurrent requests on NVIDIA Jetson Orin/Xavier using TensorRT-LLM and INT4-AWQ.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000',
    tags: ['TensorRT-LLM', 'Llama 3.2', 'Jetson Orin', 'ChromaDB', 'FAISS', 'CUDA'],
    link: 'https://gitlab.com/firststep_dev/firststep_ai_assistant',
    github: 'https://gitlab.com/firststep_dev/firststep_ai_assistant',
    keyPoints: [
      'Built a localized agentic edge AI engine on NVIDIA Jetson Orin NX / Xavier NX serving 100+ concurrent requests.',
      'Accelerated Llama 3.2 inference with NVIDIA TensorRT-LLM and INT4-AWQ quantization, achieving 40–45 tokens/second.',
      'Implemented continuous in-flight batching, Paged KV Caching, and sequential VRAM model-swapping with CUDA barriers.',
      'Built a dual-stage hybrid RAG pipeline with ChromaDB, FAISS, and BGE Cross-Encoder reranking.'
    ]
  },
  {
    id: 7,
    title: 'InfoGrabber AI Engine',
    category: 'AI ML',
    description:
      'Autonomous multi-agent web scraping and schema-driven extraction engine powered by LangGraph, Playwright, and local Gemma models.',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=1000',
    tags: ['FastAPI', 'LangGraph', 'Playwright', 'Crawl4AI', 'llama.cpp', 'Redis'],
    link: '#',
    github: '#',
    keyPoints: [
      'Architected a LangGraph multi-agent engine converting DOM structures and natural-language prompts into Pydantic schemas.',
      'Built a local inference pipeline using quantized Gemma models with CSS/XPath fallbacks, eliminating third-party API costs.',
      'Engineered a self-healing parser with DOM fingerprint matching and a 7-layer anti-bot Playwright scraping engine.',
      'Implemented semantic deduplication (all-MiniLM-L6-v2) and automated error recovery before production ingestion.'
    ]
  },
  {
    id: 8,
    title: 'OurStoryz AI Brain',
    category: 'AI ML',
    description:
      'Event management AI core brain built with Hexagonal Architecture (Ports & Adapters), zero-trust RBAC, and schema-driven UI action cards.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000',
    tags: ['Python 3.11', 'FastAPI', 'FastMCP', 'OpenRouter', 'PostgreSQL', 'Redis'],
    link: '#',
    github: '#',
    keyPoints: [
      'Designed the AI Brain backend using Hexagonal Architecture across 9 domain ports with runtime CMS/local DB switching.',
      'Built an asynchronous FastAPI intent router and multi-turn conversation manager with tier-based role-context pruning.',
      'Implemented an output verification layer checking generated claims against verified event data to prevent hallucinations.',
      'Structured all AI outputs into declarative JSON schemas so frontends render native action cards instead of raw text.'
    ]
  },
  {
    id: 9,
    title: 'Surrat AI Brain',
    category: 'AI ML',
    description:
      'Serverless AI-powered conversational Northern Sámi language learning platform using Whisper, AWS Lambda, S3, and Hugging Face.',
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=1000',
    tags: ['FastAPI', 'Whisper', 'AWS Lambda', 'AWS S3', 'DynamoDB', 'PyTorch'],
    link: '#',
    github: '#',
    keyPoints: [
      'Architected a low-cost serverless AI audio pipeline using FastAPI and OpenAI Whisper for Northern Sámi conversation.',
      'Constructed serverless Hugging Face and AWS infrastructure, reducing real-time speech inference costs by 80%.',
      'Optimized event-driven audio workflows using Whisper on AWS Lambda and S3 for low-latency speech processing.',
      'Deployed fine-tuned speech recognition models on Hugging Face Inference Endpoints for low-resource Sámi dialects.'
    ]
  },
  {
    id: 10,
    title: 'Bangladesh Navy Ration & Clothing System',
    category: 'Fullstack',
    description:
      'Large-scale distributed management system for Bangladesh Navy ration distribution and clothing inventory (Staff Augmentation & Coding).',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Docker', 'Linux', 'CI/CD'],
    link: '#',
    github: '#',
    keyPoints: [
      'Contributed via staff augmentation and hands-on coding to build and maintain Laravel backend APIs and Vue.js interfaces.',
      'Implemented confidential inventory management, ration allocation, and reporting workflows with strict data consistency.',
      'Delivered workflow automation, error handling, and unit-tested modules for mission-critical daily operations.'
    ]
  },
  {
    id: 11,
    title: 'FBCCI Board Panel Management System',
    category: 'Fullstack',
    description:
      'Comprehensive national-level organizational web application for the Federation of Bangladesh Chambers of Commerce & Industry (FBCCI).',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'Vue.js', 'Blade', 'MySQL', 'Docker', 'CentOS'],
    link: '#',
    github: '#',
    keyPoints: [
      'Implemented panel management, user roles, and administrative workflow modules for national chamber operations.',
      'Developed RESTful Laravel APIs and integrated responsive Vue.js & Blade frontend components.',
      'Worked with distributed MySQL schemas, Docker, and CentOS deployments in an Agile CI/CD workflow.'
    ]
  },
  {
    id: 12,
    title: 'Cantonment English School & College System',
    category: 'Fullstack',
    description:
      'Full-stack school management system covering student records, academics, attendance, fees, and administrative workflows.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'REST API', 'TailwindCSS'],
    link: '#',
    github: '#',
    keyPoints: [
      'Built full-stack academic, student enrollment, and administrative management modules in Laravel and Vue.js.',
      'Designed relational MySQL schemas for attendance, grading, and fee management reporting.',
      'Delivered role-based portals for administrators, teachers, and staff.'
    ]
  },
  {
    id: 13,
    title: 'Feni University Management System',
    category: 'Fullstack',
    description:
      'End-to-end university management platform handling admissions, course registration, faculty workflows, and examination records.',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'PHP', 'REST API'],
    link: '#',
    github: '#',
    keyPoints: [
      'Engineered modular university administration features including admissions, semester registration, and result processing.',
      'Built secure backend APIs and interactive frontend dashboards for faculty and administrative staff.',
      'Optimized MySQL queries for high-volume student and academic transcript records.'
    ]
  },
  {
    id: 14,
    title: 'BEPZA Online Portal',
    category: 'Fullstack',
    description:
      'Enterprise online portal for Bangladesh Export Processing Zones Authority (BEPZA) digitizing investor and zone workflows.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'REST API', 'Linux'],
    link: '#',
    github: '#',
    keyPoints: [
      'Developed full-stack portal modules supporting investor services, approvals, and zone administration.',
      'Implemented role-based access control, document workflows, and backend API integrations.',
      'Ensured reliable production performance and data integrity across MySQL databases.'
    ]
  },
  {
    id: 15,
    title: 'Masud Group Web Application',
    category: 'Fullstack',
    description:
      'Custom corporate web application for Masud Group streamlining business operations, reporting, and internal management.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Blade', 'Docker'],
    link: '#',
    github: '#',
    keyPoints: [
      'Built tailored full-stack web modules and REST APIs for enterprise resource and operations tracking.',
      'Developed responsive UI components and administrative reporting dashboards.',
      'Maintained clean, modular code with optimized database migrations.'
    ]
  },
  {
    id: 16,
    title: 'Astra',
    category: 'Fullstack',
    description:
      'Full-stack web platform engineered with scalable backend services, modern frontend architecture, and cloud deployment.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000',
    tags: ['Laravel', 'AWS', 'Vue.js', 'MySQL', 'Docker'],
    link: '#',
    github: '#',
    keyPoints: [
      'Architected and delivered full-stack application modules with secure API endpoints and responsive interfaces.',
      'Leveraged cloud infrastructure and automated workflows for reliable production scaling.',
      'Collaborated across frontend, backend, and database optimization.'
    ]
  },
  {
    id: 17,
    title: 'Comeback King — LLM Gateway & Core',
    category: 'AI ML',
    description:
      'High-concurrency FastAPI LLM gateway with OpenRouter dynamic routing, Redis rate limiting, and Stripe multi-tenant billing.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1000',
    tags: ['FastAPI', 'OpenRouter', 'PostgreSQL', 'Redis', 'Stripe', 'Docker'],
    link: '#',
    github: '#',
    keyPoints: [
      'Architected a high-concurrency FastAPI gateway using OpenRouter for dynamic LLM routing and failover management.',
      'Built an asynchronous SQLAlchemy 2.0 + asyncpg database layer for non-blocking multi-tenant operations.',
      'Applied Redis caching and rate limiting alongside PyJWT/Authlib RBAC and Stripe subscription workflows.'
    ]
  },
  {
    id: 18,
    title: 'MW-Intellix — Enterprise Local AI Suite',
    category: 'AI ML',
    description:
      'Air-gapped local AI suite fine-tuning Qwen2-1.5B with Unsloth QLoRA, reaching 196 tokens/s via Llama.cpp/Ollama and Next.js.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
    tags: ['Qwen2', 'Unsloth', 'QLoRA', 'Llama.cpp', 'FastAPI', 'Next.js'],
    link: '#',
    github: '#',
    keyPoints: [
      'Fine-tuned Qwen2-1.5B using Unsloth QLoRA for structured B2B persona alignment and 8-bit quantization (196 tok/s).',
      'Built a binary-level GGUF header pipeline ensuring native compatibility across Llama.cpp and Ollama runtimes.',
      'Architected an air-gapped FastAPI proxy gateway with IP whitelisting and REST/gRPC contracts for Next.js.'
    ]
  },
  {
    id: 19,
    title: 'SME AI Website Generator',
    category: 'AI ML',
    description:
      'Autonomous code generation pipeline routing between local Llama 3/Mistral and cloud GPT-4o/Claude models to compile sandboxed sites.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1000',
    tags: ['FastAPI', 'LangChain', 'OpenRouter', 'Next.js', 'React', 'PostgreSQL'],
    link: '#',
    github: '#',
    keyPoints: [
      'Architected a multi-model backend using LangChain and OpenRouter to route tasks across local and cloud LLMs.',
      'Built a RAG template ingestion pipeline translating business logic into TypeScript, HTML, and responsive CSS.',
      'Created stateless sandboxed compilation and a FastAPI admin layer for real-time prompt and temperature tuning.'
    ]
  },
  {
    id: 20,
    title: 'Geno — AI Code Bug Detector Agent (Edge)',
    category: 'Edge AI',
    description:
      'Edge-optimized AI code bug detection agent utilizing TensorRT-LLM, Llama.cpp, and multi-threaded inference batching on Jetson Orin.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000',
    tags: ['TensorRT-LLM', 'Llama.cpp', 'LangGraph', 'Jetson Orin', 'FastAPI'],
    link: 'https://gitlab.com/firststep_dev/firststep_ai_assistant',
    github: 'https://gitlab.com/firststep_dev/firststep_ai_assistant',
    keyPoints: [
      'Deployed fine-tuned code analysis LLMs on NVIDIA Jetson Orin AGX & Xavier for low-latency local bug detection.',
      'Accelerated inference using TensorRT-LLM and Llama.cpp with multi-threaded batching for concurrent requests.',
      'Orchestrated retrieval and static-analysis chains using LangChain and LangGraph.'
    ]
  }
];

const categories = ['All', 'Fullstack', 'AI ML', 'Edge AI'];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProject]);

  const filteredProjects = activeTab === 'All' 
    ? allProjects 
    : allProjects.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Featured Projects</h2>
        
        {/* Category Tabs */}
        <div className="projects-tabs">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`project-tab-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="projects-grid">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div 
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="project-card glass-panel"
                whileHover={{ y: -8 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-img-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-thumbnail"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/Phini.jpg';
                    }}
                  />
                  <div className="project-overlay">
                    <span>View Details</span>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  
                  <div className="project-tags">
                    {project.tags.slice(0,3).map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                    {project.tags.length > 3 && <span className="tag">+{project.tags.length - 3}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="proj-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              className="proj-modal-content glass-panel"
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="proj-modal-close" onClick={() => setSelectedProject(null)}>
                <FaTimes />
              </button>
              
              <div className="proj-modal-banner">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/Phini.jpg';
                  }}
                />
                <div className="proj-modal-banner-overlay"></div>
              </div>

              <div className="proj-modal-body">
                <h2 className="proj-modal-title">{selectedProject.title}</h2>
                <p className="proj-modal-desc-full">{selectedProject.description}</p>
                
                <div className="proj-modal-tech">
                  <h4><FaLayerGroup className="inline-icon" /> Tech Stack</h4>
                  <div className="project-tags">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="tag proj-modal-tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="proj-modal-highlights">
                  <h4>Key Achievements & Features</h4>
                  <ul className="proj-modal-list">
                    {selectedProject.keyPoints.map((point, idx) => (
                      <li key={idx}><FaCheck className="proj-list-icon" /> {point}</li>
                    ))}
                  </ul>
                </div>

                <div className="proj-modal-actions">
                  {selectedProject.github !== '#' && (
                    <a href={selectedProject.github} target="_blank" rel="noreferrer" className="btn btn-github">
                      <FaGithub /> View Source
                    </a>
                  )}
                  {selectedProject.link !== '#' && (
                    <a href={selectedProject.link} target="_blank" rel="noreferrer" className="btn btn-live">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
