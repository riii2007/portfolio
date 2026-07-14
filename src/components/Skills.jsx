const skills = [
  "HTML5", "CSS3", "JavaScript", "React", "React Router",
  "Vite", "Bootstrap", "Tailwind CSS", "Node.js", "Express.js",
  "MongoDB", "MySQL", "Git", "GitHub", "Figma",
];

const Skills = () => (
  <section id="skills" className="skills-section">
    <div className="section-container">
      <div className="section-header">
        <span className="section-subtitle">What I Work With</span>
        <h2 className="section-title">My Skills</h2>
        <div className="section-underline"></div>
        <p className="skills-subtitle">
          Technologies and tools I use to build modern web applications.
        </p>
      </div>
    </div>

    <div className="skills-slider-wrapper">
      <div className="skills-track">
        {[...skills, ...skills].map((skill, i) => (
          <div key={i} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
