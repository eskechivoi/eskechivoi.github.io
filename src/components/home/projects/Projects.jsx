import React from 'react';

const Projects = ({ projectsJson }) => {
    return (
        <div className="container py-5">
            <h2 className="text-center fw-bold mb-3" style={{ color: '#1a6064' }}>Projects</h2>
            <hr className="hr-socials mb-5"/>
            
            {projectsJson.map((project, index) => (
                <div key={index} className="mb-5">
                    <h3 className="text-center fw-bold mb-4" style={{ color: '#1a6064' }}>{project.subtitle || "Kubernetes & CTFd Integration Infrastructure"}</h3>
                    <div className="row g-4 align-items-center justify-content-center">
                        <div className="col-lg-6">
                            <div className="card shadow-lg border-0 rounded-4 p-4 bg-white">
                                <span className="badge bg-info text-dark align-self-start mb-3 px-3 py-2 rounded-pill fw-bold">
                                    {project.category}
                                </span>
                                <h4 className="fw-bold mb-3 text-dark">{project.name}</h4>
                                <p className="text-secondary mb-4" style={{ lineHeight: '1.7' }}>{project.description}</p>
                                
                                <div className="d-flex flex-wrap gap-3">
                                    {project.link && (
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-dark rounded-pill px-4 py-2 d-flex align-items-center gap-2">
                                            <ion-icon name="logo-github" style={{fontSize: '1.2rem'}}></ion-icon> View on GitHub
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                        {project.embedUrl && (
                            <div className="col-lg-6 text-center">
                                <div className="ratio ratio-16x9 shadow-lg rounded-4 overflow-hidden border">
                                    <iframe 
                                        src={project.embedUrl} 
                                        title="LinkedIn Project Presentation" 
                                        frameBorder="0" 
                                        allowFullScreen=""
                                    ></iframe>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Projects;
