import React, { useEffect, useRef } from 'react';

const Introduction = () => {
    return(
        <div className="container py-5" style={{ marginTop: '40px' }}>
            <div className="row justify-content-center align-items-center">
                <div className="col-lg-4 text-center mb-4 mb-lg-0">
                    <img 
                        src="/images/foto_linkedin.jpg" 
                        alt="Fernando Rodríguez" 
                        className="rounded-circle shadow-lg profile-avatar img-fluid"
                        style={{ width: '240px', height: '240px', objectFit: 'cover', border: '4px solid #63ccec' }}
                    />
                </div>
                <div className="col-lg-7 text-center text-lg-start ps-lg-4">
                    <h1 className="display-5 fw-bold text-dark mb-2">Fernando Rodríguez</h1>
                    <p className="text-muted fs-5 mb-3">@eskechivoi | DevSecOps Engineer</p>
                    <p className="lead text-secondary mb-4">
                        Computer Science graduate from the University of Valladolid. Passionate about cybersecurity, cloud infrastructure, automation, and building innovative tech projects.
                    </p>
                    
                    {/* Socials & Contact Links */}
                    <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 mb-4">
                        <a href="https://www.linkedin.com/in/ferrodmar/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-2">
                            <ion-icon name="logo-linkedin" style={{fontSize: '1.2rem'}}></ion-icon> LinkedIn
                        </a>
                        <a href="https://github.com/eskechivoi" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-2">
                            <ion-icon name="logo-github" style={{fontSize: '1.2rem'}}></ion-icon> GitHub
                        </a>
                        <a href="https://app.hackthebox.com/profile/829472" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-2">
                            <ion-icon name="cube-outline" style={{fontSize: '1.2rem'}}></ion-icon> HackTheBox
                        </a>
                        <a href="mailto:ferrodrmar@gmail.com" className="btn btn-dark btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-2">
                            <ion-icon name="mail-outline" style={{fontSize: '1.2rem'}}></ion-icon> Email Me
                        </a>
                    </div>

                    {/* KPIs */}
                    <div className="row g-3 justify-content-center justify-content-lg-start">
                        <div className="col-auto">
                            <div className="p-3 border rounded-4 bg-light shadow-sm text-center text-lg-start" style={{minWidth: '180px'}}>
                                <div className="fs-3 fw-bold text-info">+3</div>
                                <div className="small text-muted fw-semibold">Years of Experience</div>
                            </div>
                        </div>
                        <div className="col-auto">
                            <a href="https://www.credly.com/badges/45db7e07-af75-4561-8ed4-12a4b5bb0d66/linked_in_profile?trk=public_profile_see-credential" target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                                <div className="p-3 border rounded-4 bg-light shadow-sm text-center text-lg-start h-100 kpi-card" style={{minWidth: '220px', transition: 'all 0.2s'}}>
                                    <div className="fs-6 fw-bold text-dark d-flex align-items-center gap-1 justify-content-center justify-content-lg-start">
                                        <ion-icon name="shield-checkmark-outline" class="text-success fs-5"></ion-icon> CKA Certified
                                    </div>
                                    <div className="small text-muted fw-semibold">Certified Kubernetes Admin</div>
                                </div>
                            </a>
                        </div>
                        <div className="col-auto">
                            <div className="p-3 border rounded-4 bg-light shadow-sm text-center text-lg-start h-100 kpi-card" style={{minWidth: '200px', transition: 'all 0.2s'}}>
                                <div className="fs-6 fw-bold text-dark d-flex align-items-center gap-1 justify-content-center justify-content-lg-start">
                                    <ion-icon name="book-outline" class="text-primary fs-5"></ion-icon> Cambridge C1
                                </div>
                                <div className="small text-muted fw-semibold">Advanced (C2 Level)</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Introduction;
