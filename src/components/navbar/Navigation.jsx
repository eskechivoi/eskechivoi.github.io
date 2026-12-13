import React from 'react';

const Navigation = () => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top shadow-sm px-3 py-2" style={{ backgroundColor: '#63ccec' }}>
      <div className="container-fluid justify-content-center">
        <ul className="navbar-nav flex-row gap-2 gap-lg-4 mb-0 align-items-center">
          <li className="nav-item">
            <a className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" href="#home">About</a>
          </li>
          <li className="nav-item">
            <a className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" href="#skills">Expertise</a>
          </li>
          <li className="nav-item">
            <a className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" href="#projects">Projects</a>
          </li>
          <li className="nav-item">
            <a className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" href="#articles">Articles</a>
          </li>
          <li className="nav-item">
            <a className="nav-link fw-bold px-3 py-2 rounded-pill nav-custom-link" href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
