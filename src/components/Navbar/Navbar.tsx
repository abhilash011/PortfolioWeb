'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { href: '#home', label: 'Home', icon: '⌂' },
  { href: '#about', label: 'About', icon: '👤' },
  { href: '#skills', label: 'Skills', icon: '⚡' },
  { href: '#experience', label: 'Experience', icon: '💼' },
  { href: '#projects', label: 'Projects', icon: '🚀' },
  { href: '#contact', label: 'Contact', icon: '✉' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'dark';
    setTheme(saved);
    document.documentElement.setAttribute('data-theme', saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} id="header">
        <nav className={`${styles.nav} container`}>
          {/* Logo */}
          <a
            href="#home"
            className={styles.logo}
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          >
            <span className={styles.logoMark}>A</span>
            <span className={styles.logoText}>Abhilash<span>World</span></span>
          </a>

          {/* Desktop Nav */}
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              return (
                <li key={link.href} className={styles.navItem}>
                  <a
                    href={link.href}
                    className={`${styles.navLink} ${activeSection === id ? styles.active : ''}`}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  >
                    {link.label}
                    {activeSection === id && <span className={styles.activeDot} />}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className={styles.actions}>
            <button
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            <a href="/assets/pdf/abhi-Cv.pdf" download className="btn btn-primary" style={{fontSize:'0.85rem', padding:'10px 20px'}}>
              Download CV
            </a>

            {/* Hamburger */}
            <button
              className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileOpen : ''}`}>
        <ul className={styles.mobileList}>
          {NAV_LINKS.map((link) => {
            const id = link.href.replace('#', '');
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`${styles.mobileLink} ${activeSection === id ? styles.mobileActive : ''}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                >
                  <span className={styles.mobileLinkIcon}>{link.icon}</span>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}
    </>
  );
}
