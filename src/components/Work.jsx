const projects = [
  {
    id: 1,
    title: "Interactive Analytics Dashboard",
    description:
      "Feature-rich admin panel with financial graphs, client statistics, and customizable data widgets.",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "E-Commerce Hub",
    description:
      "Modern shopping experience with dynamic filters, user reviews, shopping cart, and mock checkout.",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Real-time Chat App",
    description:
      "Instant messaging platform with customizable user statuses, chat bubbles, and sidebar navigation.",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "Weather Forecast Engine",
    description:
      "Weather utility showing current conditions, wind/humidity indexes, and a 5-day forecast chart.",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "Kanban Task Board",
    description:
      "Clean task management board grouping tasks into Todo, In Progress, and Done columns.",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 6,
    title: "Culinary Recipe Finder",
    description:
      "Food recipe index for searching by category, viewing ingredient checklists, and prep durations.",
    liveUrl: "#",
    githubUrl: "#",
  },
];

const ProjectCard = ({ title, description, liveUrl, githubUrl }) => (
  <div className="project-card">
    <h3 className="project-title">{title}</h3>
    <p className="project-description">{description}</p>
    <div className="project-links">
      <a
        href={liveUrl}
        className="btn btn-sm btn-primary"
        target="_blank"
        rel="noreferrer"
      >
        Live Demo
      </a>
      <a
        href={githubUrl}
        className="btn btn-sm btn-outline"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>
    </div>
  </div>
);

const Work = () => (
  <section id="work" className="work-section">
    <div className="section-container">
      <div className="section-header">
        <span className="section-subtitle">My Creative Works</span>
        <h2 className="section-title">Featured Projects</h2>
        <div className="section-underline"></div>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  </section>
);

export default Work;
