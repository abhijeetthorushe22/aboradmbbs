import React, { useState } from "react";
import Header from "./components/Header";
import ApplyButton from "./components/ApplyButton";
import ApplicationForm from "./components/ApplicationForm";
import ContactForm from "./components/ContactForm";
import HomePage from "./pages/HomePage";
import UniversitiesPage from "./pages/UniversitiesPage";
import "./App.css";

function App() {
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [selectedUniversity, setSelectedUniversity] = useState(null);

  const handleApplyClick = (university = null) => {
    setSelectedUniversity(university);
    setShowApplicationForm(true);
  };

  const handleContactClick = () => {
    setShowContactForm(true);
  };

  // Handle smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="App">
      <Header
        onContactClick={handleContactClick}
        scrollToSection={scrollToSection}
      />
      <main style={{ scrollBehavior: "smooth" }}>
        {/* Home Section */}
        <section id="home" className="page-section">
          <HomePage onApplyClick={handleApplyClick} />
        </section>

        {/* Medical Schools Section */}
        <section id="medical-schools" className="page-section">
          <UniversitiesPage onApplyClick={handleApplyClick} />
        </section>

        {/* Contact Section */}
        <section id="contact" className="page-section">
          <div className="content-wrapper">
            <h2 className="contact-main-title">Contact Us</h2>
            <div className="contact-footer-container">
              <div className="contact-footer-section">
                <h2 className="contact-footer-title">Get in touch</h2>

                <div className="contact-footer-item">
                  <h3 className="contact-footer-subtitle">Email</h3>
                  <a
                    href="mailto:thorusheashish@gmail.com"
                    className="contact-footer-link"
                  >
                    thorusheashish@gmail.com
                  </a>
                </div>

                <div className="contact-footer-item">
                  <h3 className="contact-footer-subtitle">Phone</h3>
                  <a href="tel:+919945444522" className="contact-footer-link">
                    +91 9945444522 (WhatsApp)
                  </a>
                  <a href="tel:+918867601245" className="contact-footer-link">
                    +91 8867601245
                  </a>
                </div>

                <div className="contact-footer-item">
                  <h3 className="contact-footer-subtitle">Social Media</h3>
                  <div className="social-icons-row">
                    <a
                      href="https://www.youtube.com/@Imash2k"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      aria-label="YouTube"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.instagram.com/realmbbsabroad/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      aria-label="Instagram"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/abhijeet-thorushe-b8812b221/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      aria-label="LinkedIn"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.063 2.063 0 1.139-.925 2.065-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-footer-section">
                <h2 className="contact-footer-title">Where we are</h2>

                <div className="contact-footer-item">
                  <h3 className="contact-footer-subtitle">Address</h3>
                  <div className="contact-footer-text">
                    <div>Jawaharlal Nehru Medical College</div>
                    <div>Belgaum, Karnataka</div>
                    <div>India</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <ApplyButton onClick={() => handleApplyClick()} />

      {/* Back to Top Button */}
      <button
        className="back-to-top-btn"
        onClick={() => scrollToSection("home")}
        aria-label="Back to top"
      >
        ↑
      </button>

      {/* Modals */}
      {showApplicationForm && (
        <ApplicationForm
          onClose={() => setShowApplicationForm(false)}
          selectedUniversity={selectedUniversity}
        />
      )}

      {showContactForm && (
        <ContactForm onClose={() => setShowContactForm(false)} />
      )}
    </div>
  );
}

export default App;
