import React from "react";

const Header = ({ onContactClick, scrollToSection }) => {
  return (
    <header className="header">
      <div className="header-content">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection?.("home");
          }}
        >
          <div className="logo-icon">🏥</div>
          <div className="logo-text">
            <div className="logo-main">MEDICAL CONSULTANCY</div>
            <div className="logo-sub">WWW.realmbbsabroad.COM</div>
          </div>
        </a>

        <nav className="nav">
          <ul className="nav-links">
            <li>
              <a
                href="#home"
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection?.("home");
                }}
              >
                HOME
                <span className="nav-arrow">▼</span>
              </a>
            </li>
            <li>
              <a
                href="#medical-schools"
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection?.("medical-schools");
                }}
              >
                MEDICAL SCHOOLS
                <span className="nav-arrow">▼</span>
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection?.("contact");
                }}
              >
                CONTACTS
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
