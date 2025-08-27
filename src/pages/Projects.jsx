import { useState } from 'react';
import './Projects.css';

function Projects() {
  const projects = [
    // Add your projects here
    // Example format:
    // {
    //   id: 1,
    //   title: "Your Project Title",
    //   description: "Description of your project",
    //   technologies: ["React", "Node.js", "MongoDB"],
    //   image: "https://via.placeholder.com/400x300/667eea/ffffff?text=Project+1",
    //   liveUrl: "#",
    //   githubUrl: "#",
    //   category: "Web Development",
    //   featured: false
    // }
  ];

  const categories = ["All", "Web Development", "Full-Stack", "Desktop App", "Python", "C++"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="projects">
      <div className="container">
        <div className="section-header">
          <h1 className="page-title">My Projects</h1>
          <div className="section-line"></div>
          <p className="page-subtitle">
            Here are some of the projects I've built during my studies. Each project demonstrates different programming concepts and technologies I've learned.
          </p>
        </div>
        
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        
        {projects.length === 0 ? (
          <div className="no-projects">
            <div className="no-projects-icon">📁</div>
            <h3>No Projects Yet</h3>
            <p>I'm currently working on some exciting projects. Check back soon to see what I've been building!</p>
            <div className="project-tips">
              <h4>Project Ideas I'm Working On:</h4>
              <ul>
                <li>Student Management System (Java)</li>
                <li>Data Structures Visualizer (Python)</li>
                <li>Weather App (React)</li>
                <li>Calculator (C++)</li>
                <li>E-Learning Platform (Full-Stack)</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <div key={project.id} className={`project-card ${project.featured ? 'featured' : ''}`}>
                {project.featured && (
                  <div className="featured-badge">Featured</div>
                )}
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <div className="project-links-overlay">
                      <a href={project.liveUrl} className="btn btn-small">Live Demo</a>
                      <a href={project.githubUrl} className="btn btn-small btn-outline">GitHub</a>
                    </div>
                  </div>
                </div>
                <div className="project-content">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.liveUrl} className="btn btn-small">Live Demo</a>
                    <a href={project.githubUrl} className="btn btn-small btn-outline">GitHub</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Projects;
