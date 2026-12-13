export function About() {
  return (
    <section id="sobre" className="portfolio-section" aria-labelledby="about-heading" tabIndex={-1}>
      <h2 id="about-heading" className="section-label">SOBRE MIM</h2>
      <div className="about-body">
        <p>
          Desenvolvedor <span className="about-highlight">Backend Java</span> com experiência
          no desenvolvimento de sistemas corporativos integrados ao{' '}
          <span className="about-highlight">ERP Sankhya</span> e na construção de aplicações
          próprias publicadas em produção.
        </p>
        <p>
          Atuo no desenvolvimento de <span className="about-highlight">APIs REST</span>,{' '}
          <span className="about-highlight">integração entre sistemas</span>,{' '}
          <span className="about-highlight">automação de processos</span> e{' '}
          <span className="about-highlight">pipelines de CI/CD</span>, com foco em qualidade,
          segurança e manutenibilidade.
        </p>
        <p>
          Minha experiência complementar em{' '}
          <span className="about-highlight">infraestrutura e DevOps</span> proporciona uma
          visão abrangente do ciclo de vida das aplicações. Busco aprofundar meus
          conhecimentos em <span className="about-highlight">engenharia de software</span>,{' '}
          <span className="about-highlight">arquitetura de sistemas</span> e{' '}
          <span className="about-highlight">microsserviços</span>, mantendo{' '}
          <span className="about-highlight">Java</span> como minha principal stack.
        </p>
      </div>
    </section>
  );
}
