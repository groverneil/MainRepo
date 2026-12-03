import profile from '../data/profile';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from './Icons';

function Hero() {
  const { name, tagline, status, location, headshot, links } = profile;

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-hello">Hi, I'm</p>
          <h1 className="hero-name">{name}</h1>
          <p className="hero-tagline">
            {tagline.map((t, i) => (
              <span key={t}>
                {i > 0 && <span className="dot" aria-hidden="true">·</span>}
                {t}
              </span>
            ))}
          </p>
          <p className="hero-status">{status}</p>
          <p className="hero-location">
            <PinIcon /> {location}
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={links.resume} target="_blank" rel="noopener noreferrer">
              <FileIcon size={18} /> Résumé
            </a>
            <a className="btn btn-ghost" href={links.email}>
              <MailIcon size={18} /> Email me
            </a>
            <span className="hero-icons">
            <a className="icon-btn icon-btn-lg" href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a className="icon-btn icon-btn-lg" href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            </span>
          </div>
        </div>
        <div className="hero-photo">
          <img src={headshot} alt={`Portrait of ${name}`} width="360" height="360" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
