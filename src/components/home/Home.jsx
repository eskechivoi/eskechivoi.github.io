import React from "react";
import Articles from "./articles/Articles";
import Skills from "./skills/Skills";
import Introduction from "./Introduction";

import skillsData from '../../data/skills.json'
import articleData from '../../data/articles.json'
import projectData from '../../data/projects.json'
import Projects from "./projects/Projects";

const Home = () => {
    return (
        <div>
            <section id="home">
                <Introduction />
            </section>
            <section id="skills" className="py-5" style={{backgroundColor: '#f8f9fa'}}>
                <Skills skillsJson={skillsData}/>
            </section>
            <section id="projects" className="py-5">
                <Projects projectsJson={projectData}/>
            </section>
            <section id="articles" className="py-5" style={{backgroundColor: '#f8f9fa'}}>
                <Articles articles={articleData}/>
            </section>
        </div>
    );
};

export default Home;
