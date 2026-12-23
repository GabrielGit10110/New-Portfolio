import './About.css';
import {portfolio} from '../data/portfolio.js'

export default function About() {
  const {
    name = 'Gabriel Silva',
    role = 'Software Engineer',
  } = portfolio.meta;
  const {
    headline = 'ABOUT ME',
    underline = 'GABRIEL SILVA - SOFTWARE ENGINEER',
    description = 'Lorem ipsum dolor',
    ctaPrimary = { label: 'VIEW PROJECTS', href: '#projects' },
    ctaSecondary = { label: 'CONTACT', href: 'mailto:gabriel.silva@email.com' },
    image = ''
  } = portfolio.about;

  const title = headline || `${name} — ${role}`;

  return (
    <section id="about" className="about">
      <div className="about__grid">
        <div className="about__media">
          <figure className="about__figure">
            <img className="about__image" src={image} ></img>
           <figcaption className="about__caption">FIG. 02 — IT'S ME!</figcaption>
          </figure>
        </div>
        <div className="about__content">
          <h1 className="about__title">{title.toUpperCase()}</h1>
          <p className="about__underline">{underline}</p>
          <p className="about__description">{description}</p>
          <div className="about__cta-group">
         </div>
        </div>
     </div>
    </section>
  );
}
