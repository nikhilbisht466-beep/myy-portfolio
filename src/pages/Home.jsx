import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-left">
            <h1>Hi, I'm <span className="highlight">Nikhil Singh Bisht</span></h1>
            <p className="hero-subtitle">Computer Science Student | Web Developer | Programming Enthusiast</p>
            <p className="hero-description">
              I'm a passionate 3rd year Computer Science student with a strong foundation in web development 
              and programming. I love building applications and exploring new technologies.
            </p>
            <div className="hero-buttons">
              <a href="#about" className="btn btn-primary">Learn More</a>
              <a href="/projects" className="btn btn-secondary">View Projects</a>
            </div>
          </div>
          <div className="hero-right">
            <div className="profile-photo">
              <img 
                src="/WhatsApp Image 2025-08-27 at 02.52.59_dfb8ed66.jpg"
                alt="Nikhil Singh Bisht - CS Student" 
                className="photo"
              />
              <div className="photo-border"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about section">
        <div className="container">
          <div className="section-header">
            <h2>About Me</h2>
            <div className="section-line"></div>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p className="about-intro">
                I'm a 3rd year Computer Science student passionate about software development and web technologies.
                I enjoy solving complex problems and creating user-friendly applications.
              </p>
              <p>
                Currently pursuing my Bachelor's degree in Computer Science, I'm actively learning and building 
                projects to strengthen my skills. I have hands-on experience with both frontend and backend development,
                and I'm always excited to learn new programming languages and frameworks.
              </p>
              <div className="experience-highlights">
                <div className="highlight-item">
                  <span className="highlight-number">3rd</span>
                  <span className="highlight-text">Year Student</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-number">10+</span>
                  <span className="highlight-text">Projects Built</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-number">6</span>
                  <span className="highlight-text">Languages Known</span>
                </div>
              </div>
            </div>
            <div className="skills">
              <h3>Technical Skills</h3>
              <div className="skill-categories">
                <div className="skill-category">
                  <h4>Web Development</h4>
                  <div className="skill-tags">
                    <span className="skill-tag">HTML</span>
                    <span className="skill-tag">CSS</span>
                    <span className="skill-tag">React</span>
                    <span className="skill-tag">Node.js</span>
                  </div>
                </div>
                <div className="skill-category">
                  <h4>Programming Languages</h4>
                  <div className="skill-tags">
                    <span className="skill-tag">C++</span>
                    <span className="skill-tag">Java</span>
                    <span className="skill-tag">Python</span>
                    <span className="skill-tag">JavaScript</span>
                  </div>
                </div>
                <div className="skill-category">
                  <h4>Tools & Technologies</h4>
                  <div className="skill-tags">
                    <span className="skill-tag">Git</span>
                    <span className="skill-tag">VS Code</span>
                    <span className="skill-tag">Postman</span>
                    <span className="skill-tag">MongoDB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
