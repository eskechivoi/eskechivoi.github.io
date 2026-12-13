import React, { useState } from 'react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav className="navbar navbar-expand-lg fixed-top shadow-sm px-3 py-2" style={{ backgroundColor: '#63ccec' }}>
      <div className="container-fluid justify-content-between align-items-center">
        {/* Brand / Title for Mobile */}
        <a className="navbar-brand fw-bold text-decoration-none d-lg-none" href="#home" style={{ color: '#1a6064', fontFamily: 'Josefin Sans, sans-serif' }}>
          Portfolio
        </a>

        {/* Hamburger Toggler Button */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          style={{ color: '#1a6064' }}
        >
          <span className="navbar-toggler-icon" style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='%231a6064' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e")`
          }}></span>
        </button>

        {/* Collapsible Navbar Menu */}
        <div className={`collapse navbar-collapse justify-content-center ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav gap-2 gap-lg-4 mb-0 align-items-center py-2 py-lg-0">
            <li className="nav-item">
              <a 
                className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" 
                href="#home"
                onClick={handleLinkClick}
              >
                About
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" 
                href="#skills"
                onClick={handleLinkClick}
              >
                Expertise
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" 
                href="#projects"
                onClick={handleLinkClick}
              >
                Projects
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" 
                href="#articles"
                onClick={handleLinkClick}
              >
                Articles
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" 
                href="#contact"
                onClick={handleLinkClick}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
