import { experiences } from '../data/experiences';

export function Experience() {
  return (
    <section id="experiencia" className="portfolio-section" aria-labelledby="experience-heading" tabIndex={-1}>
      <h2 id="experience-heading" className="section-label">EXPERIÊNCIA PROFISSIONAL</h2>
      <ol className="experience-timeline" role="list">
        {experiences.map(({ id, role, company, period, responsibilities }) => (
          <li key={id} className="experience-entry">
            <div className="experience-header">
              <div>
                <h3 className="experience-role">{role}</h3>
                <p className="experience-company">{company}</p>
              </div>
              <p className="experience-period">{period ?? 'Período a preencher'}</p>
            </div>
            <ul className="experience-responsibilities">
              {responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
