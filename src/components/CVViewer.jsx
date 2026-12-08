import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaDownload, FaFilePdf } from 'react-icons/fa';
import './CVViewer.css';

export default function CVViewer() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  // Use the search term in the PDF URL fragment if provided
  const pdfUrl = activeSearch
    ? `/resume.pdf#search=${encodeURIComponent(activeSearch)}`
    : '/resume.pdf';

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveSearch(searchTerm);
  };

  return (
    <section id="cv" className="cv-viewer-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="cv-container glass-panel"
      >
        <div className="cv-toolbar">
          <div className="cv-toolbar-title">
            <FaFilePdf className="pdf-icon" />
            <h2> Resume of Kawsar Ahmad</h2>
          </div>

          <div className="cv-toolbar-actions">


            <a
              href="/resume.pdf"
              download="Kawsar_Ahmad_Resume.pdf"
              className="cv-download-btn"
            >
              <FaDownload />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="pdf-iframe-container">
          <iframe
            src={pdfUrl}
            title="Kawsar Ahmad Resume PDF"
            className="pdf-iframe"
          />
        </div>
      </motion.div>
    </section>
  );
}
