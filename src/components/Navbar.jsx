import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Roles', href: '#roles' },
    { name: 'About me', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
  ];

  return (
    <header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
    >
      <div className="navbar__container">
        <a href="#home" className="navbar__logo">
          <span className="navbar__logo-dot"></span>
          SF<span className="navbar__logo-highlight">.</span>
        </a>

        <nav className="navbar__menu">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="navbar__link">
              {link.name}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="navbar__toggle"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="navbar__mobile-menu">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="navbar__mobile-link"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#hire-me"
            onClick={() => setMobileMenuOpen(false)}
            className="navbar__mobile-hire"
          >
            Hire me
          </a>
        </div>
      )}
    </header>
  );
}