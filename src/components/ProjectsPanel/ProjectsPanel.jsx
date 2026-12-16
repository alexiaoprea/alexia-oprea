import { useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '../../data/projects.js';
import ProjectMockup from './ProjectMockup.jsx';
import './ProjectsPanel.css';

function ProjectsPanel({ onOpenDemo }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);

  const visibleProjects = PROJECTS.filter(
    (project) =>
      activeFilter === 'all' || project.categories.includes(activeFilter)
  );

  function handleFilterChange(filterId) {
    setActiveFilter(filterId);

    const nextVisible = PROJECTS.filter(
      (project) => filterId === 'all' || project.categories.includes(filterId)
    );
    const activeStillVisible = nextVisible.some(
      (project) => project.id === activeProjectId
    );

    if (!activeStillVisible) {
      setActiveProjectId(nextVisible[0]?.id ?? null);
    }
  }

  function handleToggleProject(projectId) {
    setActiveProjectId((current) => (current === projectId ? null : projectId));
  }

  return (
    <div id="progetti" className="projects-panel">
      <div className="projects-header">
        <span className="projects-heading">
          PROGETTI SELEZIONATI ({String(PROJECTS.length).padStart(2, '0')})
        </span>

        <div
          className="projects-filters"
          role="tablist"
          aria-label="Filtra progetti"
        >
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              onClick={() => handleFilterChange(filter.id)}
              className={`filter-btn${
                activeFilter === filter.id ? ' active' : ''
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-list">
        {visibleProjects.map((project) => {
          const isActive = activeProjectId === project.id;

          return (
            <article
              key={project.id}
              className={`project-item${isActive ? ' active' : ''}`}
              onClick={() => handleToggleProject(project.id)}
            >
              <div className="project-item-inner">
                <div className="project-summary">
                  <div>
                    <div className="project-title-row">
                      <span className="project-index">{project.number} /</span>
                      <h2 className="project-title">{project.title}</h2>
                    </div>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>

                  <div className="project-meta">
                    <span className="project-year">{project.year}</span>
                    <span className="project-toggle" aria-hidden="true">
                      {isActive ? '−' : '+'}
                    </span>
                  </div>
                </div>

                <div className="project-drawer">
                  <div className="project-drawer-inner">
                    <div
                      className="project-details"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <ProjectMockup type={project.mockup} />

                      <div className="project-info">
                        <p className="project-desc">{project.description}</p>
                        <div className="project-footer">
                          <div className="project-tags">
                            {project.stack.map((tech) => (
                              <span key={tech} className="project-tag">
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="project-links">
                            <button
                              type="button"
                              className="project-demo-btn"
                              onClick={() => onOpenDemo(project)}
                            >
                              {project.demoLabel}
                            </button>
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-github-link"
                            >
                              GitHub ↗
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default ProjectsPanel;
