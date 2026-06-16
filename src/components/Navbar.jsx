import React, { useState } from 'react';
import styles from './Navbar.module.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Hours', href: '#hours' },
    { label: 'Contact', href: '#appointment' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#top" className={styles.logo}>
          <span className={styles.logoMark} aria-hidden="true" />
          <span className={styles.logoText}>
            Dr. Ayesha Khan
            <span className={styles.logoSub}>Family Health Clinic</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#appointment" className={styles.cta}>
          Book appointment
        </a>

        <button
          className={styles.menuButton}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className={styles.menuLine} />
          <span className={styles.menuLine} />
          <span className={styles.menuLine} />
        </button>
      </div>

      {isOpen && (
        <nav className={styles.mobileNav} aria-label="Mobile navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#appointment"
            className={styles.mobileCta}
            onClick={() => setIsOpen(false)}
          >
            Book appointment
          </a>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
