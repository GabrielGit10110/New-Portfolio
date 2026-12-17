import { portfolio } from '../data/portfolio';
import heroImage from '../assets/hero.png';
import './Hero.css';

export default function Hero() {
  const { hero } = portfolio;

  return (
    <section id="hero" className="hero">
      <div className="hero__grid">
        <div className="hero__content">
          <p className="hero__overline">{hero.overline}</p>
          <h1 className="hero__title">{hero.title}</h1>
          <p className="hero__description">{hero.description}</p>
          <div className="hero__cta-group">
            <a href={hero.ctaPrimary.href} className="hero__btn hero__btn--primary">
              {hero.ctaPrimary.label}
            </a>
            <a href={hero.ctaSecondary.href} className="hero__btn hero__btn--secondary">
              {hero.ctaSecondary.label}
            </a>
          </div>
        </div>
        <div className="hero__media">
          <figure className="hero__figure">
            <img
              src={heroImage}
              alt={hero.imageAlt}
              className="hero__image"
            />
            <figcaption className="hero__caption">FIG. 01 — BUILD & DEPLOY</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
