import { ProjectCard } from './ProjectCard';
import { projects } from '../data/projects';

const projectGroups = [
  { id: 'featured-projects', title: 'Em destaque', featured: true },
  { id: 'additional-projects', title: 'Complementares', featured: false },
];

export function ProjectGrid() {
  return (
    <section id="projetos" className="portfolio-section" aria-labelledby="projects-heading" tabIndex={-1}>
      <h2 id="projects-heading" className="section-label">PROJETOS</h2>
      {projectGroups.map(({ id, title, featured }) => {
        const groupProjects = projects.filter((project) => Boolean(project.featured) === featured);
        if (!groupProjects.length) return null;

        return (
          <section key={id} className="project-group" aria-labelledby={id}>
            <h3 id={id} className="project-group-title">{title}</h3>
            <div className="project-grid">
              {groupProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
