import React, { useEffect, useRef } from 'react';
import Skill from './Skill';

const Skills = ({ skillsJson }) => {
    const observerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-visible');
                }
            });
        }, { threshold: 0.15 });

        const cards = document.querySelectorAll('.skill-scroll-card');
        cards.forEach(card => observer.observe(card));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="container py-4">
            <h2 className="text-center fw-bold mb-4" style={{ color: '#1a6064' }}>Areas of Expertise</h2>
            <hr className="hr-socials mb-5"/>
            <div className="row g-4 justify-content-center">
                {skillsJson.map((card, index) => (
                    <div className="col-lg-4 col-md-6 skill-scroll-card" key={index}>
                        <Skill 
                            header={card.header} 
                            dots={card.dots} 
                            links={card.links} 
                            collapsible={card.collapsible} 
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Skills;
