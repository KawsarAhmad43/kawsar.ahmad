import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowUp,
  FaUser,
  FaFileAlt,
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaTrashAlt,
  FaLayerGroup,
  FaCopy,
  FaCheck,
  FaExternalLinkAlt,
  FaAward
} from 'react-icons/fa';
import './AIChat.css';
import { generatePortfolioResponse } from '../utils/portfolioAssistant';

const starterCards = [
  {
    title: 'Featured Projects',
    desc: 'Hotelinking (AWS), Carvu, Nexivent GraphRAG & more',
    icon: <FaLayerGroup />,
    query: 'Show me projects with AWS or FastAPI'
  },
  {
    title: 'Technical Stack',
    desc: 'LLMs, TensorRT-LLM, Laravel, FastAPI, Vue & React',
    icon: <FaCode />,
    query: 'What are your core technical skills and technologies?'
  },
  {
    title: 'Work Experience',
    desc: 'Falcon Communication Ltd., Mediusware & Nogor Solutions',
    icon: <FaBriefcase />,
    query: 'Where is Kawsar currently working and what is his total experience?'
  },
  {
    title: 'Certifications & CV',
    desc: '9 certifications, education & interactive resume',
    icon: <FaFileAlt />,
    query: 'Show all certifications'
  }
];

const quickPrompts = [
  { label: 'Skills', icon: <FaCode />, query: 'What are your core technical skills and technologies?' },
  { label: 'Experience', icon: <FaBriefcase />, query: 'What is Kawsar’s total experience and current job?' },
  { label: 'Projects', icon: <FaLayerGroup />, query: 'Show me featured projects' },
  { label: 'Certifications', icon: <FaAward />, query: 'Show all certifications' },
  { label: 'Contact', icon: <FaEnvelope />, query: 'How can I contact Kawsar?' },
];

export default function AIChat({ onNavigate }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const hasMessages = messages.length > 0;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const formatTime = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  const handleSend = (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const answer = generatePortfolioResponse(query);
      const aiMsg = {
        id: `ai-${Date.now()}`,
        role: 'ai',
        text: answer.text,
        timestamp: new Date(),
        widgetData: answer.widgetData || null,
        navAction: answer.navAction || null
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);

      if (answer.action && answer.action.type === 'auto-submit-contact' && onNavigate) {
        setTimeout(() => {
          window.__contact_auto_msg = answer.action.payload;
          onNavigate('contact');
        }, 1200);
      }
    }, 500);
  };

  const handleClearChat = () => {
    setMessages([]);
    setInput('');
    inputRef.current?.focus();
  };

  return (
    <section id="ai-chat" className="ai-chat-section">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="chat-shell"
      >
        {/* Clean Standard Chat Header */}
        <header className="chat-header">
          <div className="chat-header-identity">
            <div className="chat-header-avatar">
              <img src="/Phini.jpg" alt="Phini" />
              <span className="chat-status-dot" aria-hidden="true"></span>
            </div>
            <div className="chat-header-meta">
              <h1 className="chat-header-title">Phini</h1>
              <p className="chat-header-subtitle">Projects, skills &amp; experience</p>
            </div>
          </div>

          <div className="chat-header-actions">
            <button
              type="button"
              className="chat-clear-btn"
              onClick={handleClearChat}
              title="Clear conversation"
              aria-label="Clear conversation"
            >
              <FaTrashAlt />
              <span>New Chat</span>
            </button>
          </div>
        </header>

        {/* Scrollable Message Area */}
        <div className="chat-messages">
          {!hasMessages && (
            <div className="chat-welcome">
              <div className="chat-welcome-icon">
                <img src="/Hi.gif" alt="Phini waving hi" />
              </div>
              <h2 className="chat-welcome-title">How can I help you explore Kawsar&apos;s work?</h2>
              <p className="chat-welcome-desc">
                Ask about skills, projects, work experience, or jump directly to his CV and contact page.
              </p>

              <div className="chat-starter-grid">
                {starterCards.map((card, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="chat-starter-card"
                    onClick={() => handleSend(card.query)}
                  >
                    <span className="starter-card-icon">{card.icon}</span>
                    <div className="starter-card-text">
                      <span className="starter-card-title">{card.title}</span>
                      <span className="starter-card-desc">{card.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                className={`chat-message ${msg.role}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="chat-avatar">
                  {msg.role === 'ai' ? (
                    <img src="/Phini.jpg" alt="Phini" className="chat-avatar-img" />
                  ) : (
                    <FaUser />
                  )}
                </div>

                <div className="chat-message-body">
                  <div className="chat-message-meta">
                    <span className="chat-sender-name">
                      {msg.role === 'ai' ? 'Phini' : 'You'}
                    </span>
                    <span className="chat-timestamp">{formatTime(msg.timestamp)}</span>
                  </div>

                  <div className="chat-bubble">
                    <p className="chat-text">{msg.text}</p>

                    {msg.widgetData && msg.widgetData.type === 'gif' && (
                      <div className="chat-widget-gif">
                        <img
                          src={msg.widgetData.url}
                          alt={msg.widgetData.alt}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/Phini.jpg';
                          }}
                        />
                      </div>
                    )}

                    {msg.widgetData && msg.widgetData.type === 'projects' && (
                      <div className="chat-widget-projects">
                        {msg.widgetData.data.map((proj) => (
                          <div key={proj.id} className="chat-widget-card">
                            <img
                              src={proj.image}
                              alt={proj.title}
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = '/Phini.jpg';
                              }}
                            />
                            <div className="chat-widget-card-content">
                              <div className="widget-card-top">
                                <h4>{proj.title}</h4>
                                {proj.category && <span className="widget-badge">{proj.category}</span>}
                              </div>
                              <p>{proj.description.substring(0, 96)}...</p>
                              <div className="widget-card-footer">
                                <div className="widget-tags">
                                  {proj.tags.slice(0, 3).map((tag, i) => (
                                    <span key={i} className="widget-tag">{tag}</span>
                                  ))}
                                </div>
                                {proj.link && proj.link !== '#' && (
                                  <a
                                    href={proj.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="widget-btn"
                                  >
                                    Live <FaExternalLinkAlt />
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.widgetData && msg.widgetData.type === 'experience' && (
                      <div className="chat-widget-experience">
                        <div className="widget-exp-header">
                          <strong>{msg.widgetData.data.role} — {msg.widgetData.data.company}</strong>
                          <span>{msg.widgetData.data.date}</span>
                        </div>
                        <ul>
                          {msg.widgetData.data.keyPoints.map((kp, i) => (
                            <li key={i}>{kp}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {msg.widgetData && msg.widgetData.type === 'certifications' && (
                      <div className="chat-widget-certs">
                        {msg.widgetData.data.map((cert) => (
                          <div key={cert.id} className="chat-cert-item">
                            <FaAward className="chat-cert-icon" />
                            <div className="chat-cert-info">
                              <span className="chat-cert-title">{cert.title}</span>
                              <span className="chat-cert-org">{cert.org}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.widgetData && msg.widgetData.type === 'skills' && (
                      <div className="chat-widget-skills">
                        {msg.widgetData.data.map((group, idx) => (
                          <div key={idx} className="chat-skill-group">
                            <span className="chat-skill-cat">{group.category}</span>
                            <div className="chat-skill-pills">
                              {group.skills.slice(0, 6).map((s, i) => (
                                <span key={i} className="widget-tag">{s}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.navAction && onNavigate && (
                      <button
                        type="button"
                        className="chat-nav-pill"
                        onClick={() => onNavigate(msg.navAction.target)}
                      >
                        <span>{msg.navAction.label}</span>
                        <FaExternalLinkAlt />
                      </button>
                    )}
                  </div>

                  {msg.role === 'ai' && (
                    <div className="chat-message-actions">
                      <button
                        type="button"
                        className="chat-action-btn"
                        onClick={() => handleCopy(msg.id, msg.text)}
                        aria-label="Copy response"
                      >
                        {copiedId === msg.id ? <FaCheck /> : <FaCopy />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <div className="chat-message ai">
              <div className="chat-avatar">
                <img src="/Phini.jpg" alt="Phini" className="chat-avatar-img" />
              </div>
              <div className="chat-message-body">
                <div className="chat-message-meta">
                  <span className="chat-sender-name">Phini</span>
                </div>
                <div className="chat-bubble typing-bubble">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Standard Composer Footer */}
        <div className="chat-composer-area">
          {hasMessages && (
            <div className="chat-quick-prompts">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="quick-prompt-chip"
                  onClick={() => handleSend(p.query)}
                >
                  <span className="prompt-chip-icon">{p.icon}</span>
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
          )}

          <form
            className="chat-input-box"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask a question about Kawsar's work..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="chat-input"
              autoFocus
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              <FaArrowUp />
            </button>
          </form>

          <p className="chat-footer-note">Press Enter to send</p>
        </div>
      </motion.div>
    </section>
  );
}
