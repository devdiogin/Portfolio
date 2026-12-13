import { technologies } from '../data/technologies';

export function TechStack() {
  return (
    <section id="stack" className="portfolio-section" aria-labelledby="tech-stack-heading" tabIndex={-1}>
      <h2 id="tech-stack-heading" className="section-label">STACK</h2>
      <div className="tech-grid">
        {technologies.map(({ id, title, items, featured }) => (
          <div key={id} className="tech-category" data-featured={featured ? 'true' : undefined}>
            <h3 className="tech-category-title">{title}</h3>
            <ul className="tag-row" role="list">
              {items.map((item) => <li key={item} className="stack-tag">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
