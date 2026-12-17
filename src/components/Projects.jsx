import { portfolio } from '../data/portfolio';
import './Projects.css';

function Projects() {
  const projectsData = Array.isArray(portfolio.projects) ? portfolio.projects : [];
  
  if (projectsData.length === 0) {
    return (
      <section id="projects" className="projects-section">
        <div className="projects-container">
          <header className="projects-header">
            <h2 className="projects-title">PROJECTS</h2>
            <p className="projects-subtitle">NO PROJECTS REGISTERED</p>
          </header>
          <div className="projects-empty">
            <p>Add projects in <code>src/data/portfolio.js</code></p>
          </div>
        </div>
      </section>
    );
  }

  // Collect all unique techs, prioritize main stacks, limit to 6
  const allTechs = [
    ...new Set(projectsData.flatMap(p => p.tech || []))
  ];
  
  // Priority order for main stacks
  const priorityTechs = ['JAVA', 'KOTLIN', 'SPRING', 'SQL', 'JAVAFX', 'REACT', 'TYPESCRIPT', 'PYTHON', 'GRADLE', 'TCP', 'CONCURRENCY', 'DATABASE DESIGN', 'RELATIONAL MODEL', 'CRUD', 'DESKTOP', 'CLI', 'SCRIPTING', 'VITE', 'CSS', 'DESIGN SYSTEM', 'SOCKETS'];
  
  const sortedTechs = allTechs.sort((a, b) => {
    const aIndex = priorityTechs.findIndex(t => t.toLowerCase() === a.toLowerCase());
    const bIndex = priorityTechs.findIndex(t => t.toLowerCase() === b.toLowerCase());
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
    if (aIndex !== -1) return -1;
    if (bIndex !== -1) return 1;
    return a.localeCompare(b);
  });
  
  const displayTechs = sortedTechs.slice(0, 6).join(' • ').toUpperCase();

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <header className="projects-header">
          <h2 className="projects-title">PROJECTS</h2>
          <p className="projects-subtitle">{displayTechs}</p>
        </header>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <article key={project.id || project.title} className="project-card">
              <div className="project-image-wrapper">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const placeholder = e.target.nextElementSibling;
                      if (placeholder) {
                        placeholder.style.display = 'flex';
                      }
                    }}
                  />
                ) : (
                  <div className="project-image-placeholder">
                    <span>NO IMAGE</span>
                  </div>
                )}
                {!project.image && (
                  <div className="project-image-placeholder" style={{ display: 'flex' }}>
                    <span>NO IMAGE</span>
                  </div>
                )}
              </div>

              <div className="project-content">
                <p className="project-tech">
                  {(project.tech || []).join(' / ').toUpperCase()}
                </p>

                <h3 className="project-title">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    {project.title.toUpperCase()}
                  </a>
                </h3>

                <p className="project-description">
                  {project.description}
                </p>

                <footer className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    VIEW CODE →
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      DEMO →
                    </a>
                  )}
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
