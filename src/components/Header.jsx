import { IconGitHub, IconLinkedIn } from './Icons';
import { useTypewriter } from '../hooks/useTypewriter';
import { profile } from '../data/profile';

const socialLinks = [
  {
    label: 'GitHub',
    href: profile.githubUrl?.trim(),
    Icon: IconGitHub,
  },
  {
    label: 'LinkedIn',
    href: profile.linkedinUrl?.trim(),
    Icon: IconLinkedIn,
  },
].filter(({ href }) => href);

export function Header() {
  const { displayed: roleText, done: roleDone } = useTypewriter(profile.title, 22, 400);

  return (
    <header className="site-header">
      <h1 className="site-name">{profile.name}</h1>

      <p className="site-role">
        {!roleDone && (
          <span className="site-role-animation" aria-hidden="true">
            {roleText}
            <span className="typewriter-cursor" />
          </span>
        )}
        <span className="site-role-text">{profile.title}</span>
      </p>

      {socialLinks.length > 0 && (
        <div className="icon-row">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="icon-link"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
