import { useState } from 'react';
import { DEFAULT_PROJECTS } from '../constants/projects';
import GitHubActivity from './GitHubActivity';

const CATEGORIES = ['All', ...new Set(DEFAULT_PROJECTS.map((project) => project.tag))];

function formatProjectDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function ProjectCard({ project, index }) {
  const technologies = project.technologies
    ? project.technologies.split(',').map((tech) => tech.trim()).filter(Boolean)
    : [];

  return (
    <article className="project-card">
      <div className="project-media">
        <img className="project-img" src={project.image} alt={project.name} loading="lazy" />
      </div>
      <div className="project-body">
        <div className="project-head">
          <span className="project-tag">{project.tag}</span>
          <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="project-name">{project.name}</h3>
        {project.date ? <div className="project-date">{formatProjectDate(project.date)}</div> : null}
        <p className="project-desc">{project.desc}</p>
        {technologies.length > 0 && (
          <div className="project-tech">
            {technologies.map((tech) => (
              <span key={tech} className="project-tech-tag">{tech}</span>
            ))}
          </div>
        )}
        {project.link && (
          <div className="project-link">
            <a href={project.link} target="_blank" rel="noreferrer">View Project →</a>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Work() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleProjects =
    activeCategory === 'All'
      ? DEFAULT_PROJECTS
      : DEFAULT_PROJECTS.filter((project) => project.tag === activeCategory);

  return (
    <section id="projects">
      <div className="work-header">
        <h2 className="section-title">Projects</h2>
        <div className="project-tabs" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? DEFAULT_PROJECTS.length
                : DEFAULT_PROJECTS.filter((project) => project.tag === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`project-tab ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category} <span className="project-tab-count">({count})</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
      <GitHubActivity />
    </section>
  );
}
