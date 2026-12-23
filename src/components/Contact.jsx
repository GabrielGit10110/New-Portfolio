import { portfolio } from '../data/portfolio';
import { LinkedIn } from 'brandkitjs';

import { SiGithub, SiGmail } from '@icons-pack/react-simple-icons';
import './Contact.css';

function Contact() {
  const ICON_SIZE = 72;

  return (
    <section id="contact" className="contact__section">
      <div className="contact__container">
        <header className="contact__header">
          <h2 className="contact__title">CONTACT ME</h2>
          <p className="contact__subtitle"></p>
        </header>

        <div className="contact__grid">
          <a className="contact__icon" href="https://github.com/GabrielGit10110" target="_blank">
            <SiGithub size={ICON_SIZE}></SiGithub>
          </a>
          <a className="contact__icon" href="https://www.linkedin.com/in/gabriel-oliveira-680716356/" target="_blank">
            <LinkedIn size={ICON_SIZE}/>
          </a>
          <a className="contact__icon" href="mailto:gabrieldeoliveiralimasilva@gmail.com" target="_blank">
            <SiGmail size={ICON_SIZE}></SiGmail>
          </a>

        </div>
    </div>
    </section>
  );
}

export default Contact;
