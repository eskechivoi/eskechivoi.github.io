import React from "react";

const ContactForm = () => {
    return(
        <div className="contact-form w-100">
            <form method="post" action="https://formspree.io/f/mqkobaro" className="w-100" style={{ maxWidth: '650px' }}>
                <div className="row g-3 mb-3">
                    <div className="col-md-6">
                        <label className="form-label fw-semibold text-dark small">Your name</label>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Your Name" 
                            className="form-control rounded-pill px-4 py-2 border-0 shadow-sm"
                            style={{ backgroundColor: '#ffffff', fontSize: '0.95rem' }}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-semibold text-dark small">Your email</label>
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="youremail@mail.com" 
                            className="form-control rounded-pill px-4 py-2 border-0 shadow-sm"
                            style={{ backgroundColor: '#ffffff', fontSize: '0.95rem' }}
                            required
                        />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label fw-semibold text-dark small" id="msg-label">Message</label>
                    <textarea 
                        name="Message" 
                        id="email-msg" 
                        placeholder="Write your message here..."
                        className="form-control rounded-4 p-3 border-0 shadow-sm"
                        style={{ backgroundColor: '#ffffff', height: '140px', fontSize: '0.95rem', resize: 'none' }}
                        required
                    ></textarea>
                </div>
                <div className="text-end">
                    <button 
                        type="submit" 
                        className="btn btn-dark rounded-pill px-5 py-2 fw-bold shadow-sm d-inline-flex align-items-center gap-2"
                        style={{ backgroundColor: '#1a6064', border: 'none' }}
                    >
                        <ion-icon name="send-outline" style={{fontSize: '1.1rem'}}></ion-icon> Send Message
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
