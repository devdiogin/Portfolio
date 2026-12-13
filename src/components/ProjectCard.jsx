import { IconExternalLink } from './Icons';

export function ProjectCard({ project }) {
  const {
    id, title, category, status, description, highlights = [], stack = [], repoUrl, deployUrl,
    featured,
  } = project;
  const titleId = `project-${id}-title`;
  const links = [
    { label: 'Produção', url: deployUrl },
    { label: 'Repositório', url: repoUrl },
  ].filter(({ url }) => url);

  return (
    <article
      className="project-card"
      data-featured={featured ? 'true' : undefined}
      aria-labelledby={titleId}
    >
      <div className="project-content">
        <div className="project-summary">
          <header className="project-header">
            <p className="project-category">{category}</p>
            <h4 id={titleId} className="project-title">{title}</h4>
            <p className="project-status">{status}</p>
          </header>
          <p className="project-description">{description}</p>
        </div>

        {highlights.length > 0 && (
          <div>
            <h5 className="project-details-title">Diferenciais</h5>
            <ul className="project-highlights">
              {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </div>
        )}
      </div>

      {(stack.length > 0 || links.length > 0) && (
        <footer className="project-footer">
          {stack.length > 0 && (
            <ul className="tag-row" role="list" aria-label="Tecnologias">
              {stack.map((tech) => <li key={tech} className="stack-tag">{tech}</li>)}
            </ul>
          )}
          {links.length > 0 && (
            <div className="project-links">
              {links.map(({ label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  aria-label={`${label} de ${title} (abre em nova aba)`}
                >
                  {label}
                  <IconExternalLink />
                </a>
              ))}
            </div>
          )}
        </footer>
      )}
    </article>
  );
}
