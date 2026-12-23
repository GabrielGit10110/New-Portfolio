import './Skills.css';
import {ASCII_AUTOMATION} from './asciiArt.js';
import {ASCII_DEVELOPMENT} from './asciiArt.js';
import {ASCII_METHODOLOGIES} from './asciiArt.js'; 
import {portfolio} from '../data/portfolio.js'

export default function Skills() {
  const {
    name = 'Gabriel Silva',
    role = 'Software Engineer',
  } = portfolio.meta;

  return (
    <section id="skills" className="skills">
      <div className="skills__container">
        <header className="skills__header">
          <h2 className="skills__title">SKILLS</h2>
          <h1 className="skills__underline">
            Three fronts I work across every day: automation,
            development, and the fundamentals that keep both honest.
          </h1>
        </header>
      </div>

      <div className="skills__grid">
        <div className="skills__media">
          <figure className="skills__figure">
            <pre class="ascii__art" aria-label="Arquitetura backend em Java e Kotlin">
              {ASCII_AUTOMATION}
            </pre>
            <figcaption className="skills__caption">FIG. 03 — AUTOMATION & LOW-CODE</figcaption>
          </figure>

          <figure className="skills__figure">
            <pre class="ascii__art" aria-label="Arquitetura backend em Java e Kotlin">
              {ASCII_DEVELOPMENT}
            </pre>
            <figcaption className="skills__caption">FIG. 04 — DEVELOPMENT</figcaption>
          </figure>

          <figure className="skills__figure">
            <pre class="ascii__art" aria-label="Arquitetura backend em Java e Kotlin">
              {ASCII_METHODOLOGIES}
            </pre>
            <figcaption className="skills__caption">FIG. 05 — METHODOLOGIES</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
