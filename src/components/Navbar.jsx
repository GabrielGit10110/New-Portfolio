import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { href: '#about', label: 'Sobre' },
  { href: '#skills', label: 'Habilidades' },
  { href: '#projects', label: 'Projetos' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  // Fecha menu mobile ao clicar em link
  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  // Detecta scroll para sombra/borda opcional (mantém flat, só reforça borda)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // IntersectionObserver para link ativo (single accent rule)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-80px 0px -66%', threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Navegação principal">
      <div className="navbar-inner">
        {/* Logo / Nome */}
        <a href="#hero" className="navbar-brand" aria-label="Início - Gabriel Silva">
          Gabriel Silva
        </a>

        {/* Desktop nav */}
        <nav className="navbar-nav desktop-nav" aria-label="Seções do portfólio">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`navbar-link ${activeSection === href.replace('#', '') ? 'active' : ''}`}
              onClick={handleLinkClick}
            >
              {label}
            </a>
          ))}
          <a href="#contact" className="navbar-cta" onClick={handleLinkClick}>
            Contato
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="navbar-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="hamburger" aria-hidden="true">
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </span>
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        id="mobile-menu"
        className={`navbar-mobile ${mobileOpen ? 'open' : ''}`}
        role="navigation"
        aria-label="Menu mobile"
        hidden={!mobileOpen}
      >
        <nav className="mobile-nav">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`mobile-link ${activeSection === href.replace('#', '') ? 'active' : ''}`}
              onClick={handleLinkClick}
            >
              {label}
            </a>
          ))}
          <a href="#contact" className="mobile-cta" onClick={handleLinkClick}>
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
}
