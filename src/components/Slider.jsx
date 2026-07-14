const Slider = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-rightside">
          <img src={"/developer-avatar.svg"} alt="" />
        </div>
        <div className="hero-content">
          <span className="welcome-tag">Welcome to my portfolio</span>
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Riya Ashara</span>
          </h1>
          <h2 className="hero-subtitle">Full Stack Developer</h2>
          <p className="hero-description">
            I build responsive, pixel-perfect, and highly interactive web applications.
            Focused on clean code, modern design systems, and seamless user experiences using React and modern web technologies.
          </p>
          <div className="hero-buttons">
            <a href="#work" className="btn btn-primary">View Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;
