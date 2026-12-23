import { portfolio } from '../data/portfolio';
import { ASCII_HERO } from './asciiArt';
import './Hero.css';

export default function Hero() {
  const {
    name = 'Gabriel Silva',
    role = 'Software Engineer'
  } = portfolio.meta;
  const {
    bio = '',
    headline = '',
    overline = 'SOFTWARE ENGINEER / JAVA & KOTLIN',
    ctaPrimary = { label: 'VIEW PROJECTS', href: '#projects' },
    ctaSecondary = { label: 'CONTACT', href: 'mailto:gabrieldeoliveiralimasilva@email.com' },
    imageAlt = 'Gabriel Silva — Software Engineer'
  } = portfolio.hero;

  const title = headline || `${name} — ${role}`;

  return (
    <section id="hero" className="hero">
      <div className="hero__grid">
        <div className="hero__content">
          <p className="hero__overline">{overline}</p>
          <h1 className="hero__title">{title.toUpperCase()}</h1>
          <p className="hero__description">{bio}</p>
          <div className="hero__cta-group">
            <a href={ctaPrimary.href} className="hero__btn hero__btn--primary">
              {ctaPrimary.label}
            </a>
            <a href={ctaSecondary.href} className="hero__btn hero__btn--secondary">
              {ctaSecondary.label}
            </a>
          </div>
        </div>
        <div className="hero__media">
          <figure className="hero__figure">
            <pre class="ascii-art" aria-label="Arquitetura backend em Java e Kotlin">
              {ASCII_HERO}
            </pre>
            <figcaption className="hero__caption">FIG. 01 — BUILD & DEPLOY</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
