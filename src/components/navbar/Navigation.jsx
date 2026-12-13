import React, { useState } from 'react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav className="navbar navbar-expand-lg fixed-top shadow-sm px-3 py-3" style={{ backgroundColor: '#63ccec' }}>
      <div className="container-fluid justify-content-between align-items-center">
        {/* Brand / Title for Mobile */}
        <a className="navbar-brand fw-bold text-decoration-none d-lg-none" href="#home" style={{ color: '#1a6064', fontFamily: 'Josefin Sans, sans-serif' }}>
          Portfolio
        </a>

        {/* Clean Animated Hamburger Button */}
        <button
          className={`navbar-toggler border-0 shadow-none custom-toggler ${isOpen ? 'open' : ''}`}
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Collapsible Navbar Menu */}
        <div className={`collapse navbar-collapse justify-content-center ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav mb-0 align-items-center py-0 mobile-dropdown-menu">
            <li className="nav-item">
              <a className="nav-link fw-bold px-3 py-3 py-lg-2 rounded-pill nav-custom-link text-center text-lg-start" href="#home" onClick={handleLinkClick}>About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold px-3 py-3 py-lg-2 rounded-pill nav-custom-link text-center text-lg-start" href="#skills" onClick={handleLinkClick}>Expertise</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold px-3 py-3 py-lg-2 rounded-pill nav-custom-link text-center text-lg-start" href="#projects" onClick={handleLinkClick}>Projects</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold px-3 py-3 py-lg-2 rounded-pill nav-custom-link text-center text-lg-start" href="#articles" onClick={handleLinkClick}>Articles</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold px-3 py-3 py-lg-2 rounded-pill nav-custom-link text-center text-lg-start" href="#contact" onClick={handleLinkClick}>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
