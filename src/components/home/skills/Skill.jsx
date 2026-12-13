import React, { useState } from 'react';

const Skill = ({ header, dots, links, collapsible }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card h-100 shadow-sm border-0 rounded-4 p-3 bg-white skill-card-modern text-start">
      <div className="card-body">
        <h4 className="card-title fw-bold mb-3" style={{ color: '#1a6064' }}>{header}</h4>
        <ul className="list-unstyled mb-0">
          {dots.map((dot, index) => {
            const link = links && links.find(link => link.dot === index + 1);
            const isCollapsibleDot = collapsible && collapsible.dot === index + 1;

            return (
              <li key={index} className="mb-2 text-secondary text-start">
                <div className="d-flex align-items-start gap-2">
                  <span className="text-info fw-bold">•</span>
                  <div className="text-start w-100">
                    {dot + " "}
                    {link && (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-decoration-none fw-semibold text-info">{link.text}</a>
                    )}
                    
                    {isCollapsibleDot && (
                      <div className="mt-2">
                        <button 
                          onClick={() => setIsOpen(!isOpen)}
                          className="btn btn-sm btn-outline-info rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1 text-dark fw-semibold shadow-sm"
                          style={{ fontSize: '0.85rem' }}
                        >
                          <ion-icon name={isOpen ? "chevron-up-outline" : "chevron-down-outline"}></ion-icon>
                          {collapsible.title}
                        </button>

                        {isOpen && (
                          <div className="mt-2 p-2 border rounded-3 bg-light d-flex flex-column gap-1">
                            {collapsible.items.map((item, itemIdx) => (
                              <a 
                                key={itemIdx} 
                                href={item.href} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-decoration-none small text-dark fw-semibold p-1 rounded hover-bg-subtle d-flex align-items-center gap-1"
                              >
                                <ion-icon name="logo-github" class="text-secondary"></ion-icon>
                                {item.text}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </li> 
            ); 
          })}
        </ul>
      </div>
    </div>
  );
};

export default Skill;
