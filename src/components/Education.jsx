import { getEducationGroups } from '../data/education';
import { IconExternalLink } from './Icons';

function EducationEntry({ entry }) {
  const title = entry.title.trim();
  const institution = entry.institution?.trim();
  const period = [entry.startDate?.trim(), entry.endDate?.trim()].filter(Boolean).join(' – ');
  const status = entry.status?.trim();
  const description = entry.description?.trim();
  const credentialUrl = entry.credentialUrl?.trim();

  return (
    <li className="education-entry">
      <header className="education-entry-header">
        <div>
          <h4 className="education-entry-title">{title}</h4>
          {institution && <p className="education-institution">{institution}</p>}
        </div>
        {(period || status) && (
          <div className="education-entry-meta">
            {period && <p className="education-period">{period}</p>}
            {status && <span className="stack-tag">{status}</span>}
          </div>
        )}
      </header>
      {description && <p>{description}</p>}
      {credentialUrl && (
        <a
          className="education-credential"
          href={credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver certificado de ${title} (abre em nova aba)`}
        >
          Ver certificado
          <IconExternalLink />
        </a>
      )}
    </li>
  );
}

export function Education({ groups = getEducationGroups() }) {
  if (!groups.length) return null;

  return (
    <section id="formacao" className="portfolio-section" aria-labelledby="education-heading" tabIndex={-1}>
      <h2 id="education-heading" className="section-label">FORMAÇÃO E CERTIFICAÇÕES</h2>
      {groups.map(({ id, title, entries }) => (
        <section key={id} className="education-group" aria-labelledby={`education-${id}`}>
          <h3 id={`education-${id}`} className="education-group-title">{title}</h3>
          <ul className="education-list" role="list">
            {entries.map((entry) => <EducationEntry key={entry.id} entry={entry} />)}
          </ul>
        </section>
      ))}
    </section>
  );
}
