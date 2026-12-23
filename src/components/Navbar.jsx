import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'ABOUT' },
    { href: '#skills', label: 'SKILLS' },
    { href: '#projects', label: 'PROJECTS' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        <a href="/" className="navbar__logo" aria-label="Gabriel Silva — Home">
          GABRIEL SILVA
        </a>

        {isOpen && (
          <div className="navbar__backdrop" onClick={closeMenu} aria-hidden="true" />
        )}

        <nav className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`} id='navbar-links' role="menubar">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__link"
              onClick={closeMenu}
              role="menuitem"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="navbar__cta"
            onClick={closeMenu}
            role="menuitem"
          >
            CONTACT
          </a>
        </nav>

        <button
          className="navbar__toggle"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="navbar-links"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="navbar__bar" aria-hidden="true"></span>
          <span className="navbar__bar" aria-hidden="true"></span>
          <span className="navbar__bar" aria-hidden="true"></span>
        </button>
      </div>

   </header>
  );
}
