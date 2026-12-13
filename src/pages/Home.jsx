import { Header } from '../components/Header';
import { About } from '../components/About';
import { Experience } from '../components/Experience';
import { ProjectGrid } from '../components/ProjectGrid';
import { TechStack } from '../components/TechStack';
import { Education } from '../components/Education';
import { Contact } from '../components/Contact';
import { getEducationGroups } from '../data/education';

export function Home() {
  const educationGroups = getEducationGroups();
  const sections = [
    { id: 'sobre', label: 'Sobre mim' },
    { id: 'experiencia', label: 'Experiência' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'stack', label: 'Stack' },
    ...(educationGroups.length ? [{ id: 'formacao', label: 'Formação' }] : []),
    { id: 'contato', label: 'Contato' },
  ];

  return (
    <div className="page-wrapper">
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header />
      <nav className="section-nav" aria-label="Seções do portfólio">
        <ul className="section-nav-list" role="list">
          {sections.map(({ id, label }) => (
            <li key={id}><a href={`#${id}`}>{label}</a></li>
          ))}
        </ul>
      </nav>
      <main id="conteudo" className="main-content" tabIndex={-1}>
        <About />
        <Experience />
        <ProjectGrid />
        <TechStack />
        <Education groups={educationGroups} />
        <Contact />
      </main>
      <footer className="site-footer">
        © {new Date().getFullYear()} Diogenes Cassimiro
      </footer>
    </div>
  );
}
