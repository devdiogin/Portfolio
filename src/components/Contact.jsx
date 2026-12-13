import { Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { IconGitHub, IconLinkedIn } from './Icons';

export function Contact() {
  const email = profile.email?.trim().replace(/^mailto:/i, '');
  const resumePath = profile.resumePath?.trim().replace(/^\/+/, '').replace(/^public\/+/, '');
  const links = [
    { label: 'LinkedIn', href: profile.linkedinUrl?.trim(), Icon: IconLinkedIn, external: true },
    { label: 'GitHub', href: profile.githubUrl?.trim(), Icon: IconGitHub, external: true },
    { label: 'E-mail', href: email ? `mailto:${email}` : null, Icon: Mail },
    {
      label: 'Baixar currículo (PDF)',
      href: resumePath ? `${import.meta.env.BASE_URL}${resumePath}` : null,
      Icon: Download,
      download: true,
    },
  ].filter(({ href }) => href);

  return (
    <section id="contato" className="portfolio-section" aria-labelledby="contact-heading" tabIndex={-1}>
      <h2 id="contact-heading" className="section-label">CONTATO</h2>
      <p className="contact-description">
        Aberto a oportunidades de desenvolvimento Backend Java, colaboração em projetos e novos
        desafios profissionais.
      </p>
      {links.length > 0 && (
        <ul className="contact-links" role="list">
          {links.map(({ label, href, Icon, external, download }) => (
            <li key={label}>
              <a
                className={download ? 'contact-link contact-download' : 'contact-link'}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={external ? `${label} (abre em nova aba)` : undefined}
                download={download}
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
